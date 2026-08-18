"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

// ================= FORUM ACTIONS =================

export async function getQuestions() {
  try {
    return await prisma.pertanyaan.findMany({
      orderBy: { dibuat_pada: "desc" },
      include: {
        pengguna: { select: { nama_lengkap: true, nama_pengguna: true } },
        likes: true,
        _count: { select: { jawaban: true, likes: true } }
      }
    });
  } catch (error) {
    console.error("Error fetching questions:", error);
    return [];
  }
}

export async function getQuestion(id: number) {
  try {
    return await prisma.pertanyaan.findUnique({
      where: { id },
      include: {
        pengguna: { select: { nama_lengkap: true, nama_pengguna: true } },
        likes: true,
        _count: { select: { likes: true } },
        jawaban: {
          include: {
            pengguna: { select: { nama_lengkap: true, nama_pengguna: true } }
          },
          orderBy: { dibuat_pada: "asc" }
        }
      }
    });
  } catch (error) {
    console.error("Error fetching question:", error);
    return null;
  }
}

export async function postQuestion(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const isi_pertanyaan = formData.get("content") as string;
  if (!isi_pertanyaan) throw new Error("Question content is required");

  try {
    await prisma.pertanyaan.create({
      data: {
        pengguna_id: session.userId as number,
        isi_pertanyaan
      }
    });
  } catch (error) {
    console.error("Error posting question:", error);
    throw new Error("Failed to post question");
  }
  
  revalidatePath("/forum");
  redirect("/forum");
}

export async function updateQuestion(id: number, formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const isi_pertanyaan = formData.get("content") as string;
  if (!isi_pertanyaan) throw new Error("Question content is required");

  const question = await prisma.pertanyaan.findUnique({ where: { id } });
  if (!question || question.pengguna_id !== session.userId) {
    throw new Error("Unauthorized or not found");
  }

  try {
    await prisma.pertanyaan.update({
      where: { id },
      data: { isi_pertanyaan }
    });
  } catch (error) {
    console.error("Error updating question:", error);
    throw new Error("Failed to update question");
  }
  
  revalidatePath("/forum");
  redirect("/forum");
}

export async function deleteQuestion(id: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const question = await prisma.pertanyaan.findUnique({ where: { id } });
  if (!question || question.pengguna_id !== session.userId) {
    throw new Error("Unauthorized or not found");
  }

  try {
    await prisma.pertanyaan.delete({ where: { id } });
  } catch (error) {
    console.error("Error deleting question:", error);
    throw new Error("Failed to delete question");
  }
  
  revalidatePath("/forum");
}

export async function postAnswer(pertanyaan_id: number, formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const isi_jawaban = formData.get("content") as string;
  if (!isi_jawaban) throw new Error("Answer content is required");

  try {
    await prisma.jawaban.create({
      data: {
        pengguna_id: session.userId as number,
        pertanyaan_id,
        isi_jawaban
      }
    });

    // Fetch the question to get the owner
    const question = await prisma.pertanyaan.findUnique({
      where: { id: pertanyaan_id },
      select: { pengguna_id: true }
    });

    // Create a notification if the answer is from someone else
    if (question && question.pengguna_id !== session.userId) {
      await prisma.notifikasi.create({
        data: {
          pengguna_id: question.pengguna_id,
          isi: `${session.fullName || session.username} menjawab pertanyaan forum Anda.`,
          tautan: `/forum/${pertanyaan_id}`,
        }
      });
    }
  } catch (error) {
    console.error("Error posting answer:", error);
    throw new Error("Failed to post answer");
  }
  
  revalidatePath(`/forum/${pertanyaan_id}`);
}

export async function deleteAnswer(id: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const answer = await prisma.jawaban.findUnique({ where: { id } });
  if (!answer || answer.pengguna_id !== session.userId) {
    throw new Error("Unauthorized or not found");
  }

  try {
    await prisma.jawaban.delete({ where: { id } });
  } catch (error) {
    console.error("Error deleting answer:", error);
    throw new Error("Failed to delete answer");
  }
  
  revalidatePath(`/forum/${answer.pertanyaan_id}`);
}

export async function toggleLike(pertanyaan_id: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const userId = session.userId as number;

  const existingLike = await prisma.likePertanyaan.findUnique({
    where: {
      pengguna_id_pertanyaan_id: {
        pengguna_id: userId,
        pertanyaan_id,
      },
    },
  });

  if (existingLike) {
    await prisma.likePertanyaan.delete({
      where: { id: existingLike.id },
    });
  } else {
    await prisma.likePertanyaan.create({
      data: {
        pengguna_id: userId,
        pertanyaan_id,
      },
    });
  }

  revalidatePath("/forum");
  revalidatePath(`/forum/${pertanyaan_id}`);
}
