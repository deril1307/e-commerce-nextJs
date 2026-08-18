"use server";

import { getSession } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

export async function getConversations() {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      throw new Error("Unauthorized");
    }
    const userId = session.userId as number;

    // Fetch all messages where user is either sender or receiver
    const messages = await prisma.pesan.findMany({
      where: {
        OR: [
          { pengirim_id: userId },
          { penerima_id: userId }
        ]
      },
      include: {
        pengirim: true,
        penerima: true
      },
      orderBy: {
        dibuat_pada: 'desc'
      }
    });

    const conversationsMap = new Map();

    for (const msg of messages) {
      let otherUserId: number;
      let otherUser: any;

      if (msg.pengirim_id === userId) {
        otherUserId = msg.penerima_id;
        otherUser = msg.penerima;
      } else {
        otherUserId = msg.pengirim_id;
        otherUser = msg.pengirim;
      }

      if (!conversationsMap.has(otherUserId)) {
        conversationsMap.set(otherUserId, {
          user: otherUser,
          lastMessage: msg,
          unreadCount: 0
        });
      }

      if (msg.penerima_id === userId && !msg.sudah_dibaca) {
        conversationsMap.get(otherUserId).unreadCount += 1;
      }
    }

    return Array.from(conversationsMap.values());
  } catch (error) {
    console.error("Failed to get conversations:", error);
    return [];
  }
}

export async function getMessages(otherUserId: number) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      throw new Error("Unauthorized");
    }
    const userId = session.userId as number;

    const messages = await prisma.pesan.findMany({
      where: {
        OR: [
          { pengirim_id: userId, penerima_id: otherUserId },
          { pengirim_id: otherUserId, penerima_id: userId }
        ]
      },
      include: {
        pengirim: true,
        penerima: true
      },
      orderBy: {
        dibuat_pada: 'asc'
      }
    });

    return messages;
  } catch (error) {
    console.error("Failed to get messages:", error);
    return [];
  }
}

export async function sendMessage(formData: FormData) {
  try {
    const session = await getSession();
    if (!session || !session.userId) {
      throw new Error("Unauthorized");
    }
    const userId = session.userId as number;

    const penerima_id = parseInt(formData.get("penerima_id") as string);
    const isi_pesan = formData.get("isi_pesan") as string;

    if (!penerima_id || !isi_pesan?.trim()) return;

    await prisma.pesan.create({
      data: {
        pengirim_id: userId,
        penerima_id: penerima_id,
        isi_pesan: isi_pesan.trim(),
        sudah_dibaca: false
      }
    });

    revalidatePath(`/chat/${penerima_id}`);
    revalidatePath("/chat");
  } catch (error) {
    console.error("Failed to send message:", error);
  }
}
