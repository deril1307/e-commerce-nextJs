"use server";

import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

// ================= NOTIFICATIONS =================

export async function getNotifications() {
  const session = await getSession();
  if (!session) return [];

  const userId = session.userId as number;
  return await prisma.notifikasi.findMany({
    where: { pengguna_id: userId },
    orderBy: { dibuat_pada: "desc" },
    take: 20, // max 20 notifications
  });
}

export async function markNotificationAsRead(id: number) {
  const session = await getSession();
  if (!session) return;

  await prisma.notifikasi.update({
    where: { id },
    data: { sudah_dibaca: true },
  });
  revalidatePath("/");
}

export async function markAllNotificationsAsRead() {
  const session = await getSession();
  if (!session) return;

  await prisma.notifikasi.updateMany({
    where: { pengguna_id: session.userId as number, sudah_dibaca: false },
    data: { sudah_dibaca: true },
  });
  revalidatePath("/");
}

export async function deleteNotification(id: number) {
  const session = await getSession();
  if (!session) return;

  await prisma.notifikasi.deleteMany({
    where: { id, pengguna_id: session.userId as number },
  });
  revalidatePath("/");
}

export async function deleteAllNotifications() {
  const session = await getSession();
  if (!session) return;

  await prisma.notifikasi.deleteMany({
    where: { pengguna_id: session.userId as number },
  });
  revalidatePath("/");
}

// ================= CHAT INDICATORS =================

export async function getUnreadChatsCount() {
  const session = await getSession();
  if (!session) return 0;

  const count = await prisma.pesan.count({
    where: {
      penerima_id: session.userId as number,
      sudah_dibaca: false,
    },
  });
  return count;
}

export async function markChatAsRead(senderId: number) {
  const session = await getSession();
  if (!session) return;

  await prisma.pesan.updateMany({
    where: {
      penerima_id: session.userId as number,
      pengirim_id: senderId,
      sudah_dibaca: false,
    },
    data: { sudah_dibaca: true },
  });
  
  revalidatePath("/chat");
  revalidatePath(`/chat/${senderId}`);
}
