"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

// ================= ADDRESS ACTIONS =================

export async function addAddress(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const alamat_lengkap = formData.get("alamat_lengkap") as string;
  const provinsi = formData.get("provinsi") as string;
  const kota_kabupaten = formData.get("kota_kabupaten") as string;
  const kecamatan = formData.get("kecamatan") as string;
  const kode_pos = formData.get("kode_pos") as string;
  const detail_lainnya = formData.get("detail_lainnya") as string;
  const alamat_utama = formData.get("alamat_utama") === "on";

  if (!alamat_lengkap || !provinsi || !kota_kabupaten || !kecamatan || !kode_pos) {
    throw new Error("Semua field wajib harus diisi");
  }

  try {
    if (alamat_utama) {
      await prisma.alamat.updateMany({
        where: { pengguna_id: session.userId as number },
        data: { alamat_utama: false }
      });
    }

    await prisma.alamat.create({
      data: {
        pengguna_id: session.userId as number,
        alamat_lengkap,
        provinsi,
        kota_kabupaten,
        kecamatan,
        kode_pos,
        detail_lainnya,
        alamat_utama
      }
    });
  } catch (error) {
    console.error("Error adding address:", error);
    throw new Error("Gagal menambahkan alamat");
  }

  revalidatePath("/profile");
  redirect("/profile");
}

export async function deleteAddress(addressId: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    await prisma.alamat.delete({
      where: { id: addressId, pengguna_id: session.userId as number }
    });
    revalidatePath("/profile");
  } catch (error) {
    console.error("Error deleting address:", error);
    throw new Error("Gagal menghapus alamat");
  }
}

export async function setPrimaryAddress(addressId: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    await prisma.alamat.updateMany({
      where: { pengguna_id: session.userId as number },
      data: { alamat_utama: false }
    });

    await prisma.alamat.update({
      where: { id: addressId, pengguna_id: session.userId as number },
      data: { alamat_utama: true }
    });

    revalidatePath("/profile");
  } catch (error) {
    console.error("Error setting primary address:", error);
    throw new Error("Gagal mengubah alamat utama");
  }
}

export async function getAddress(addressId: number) {
  const session = await getSession();
  if (!session) return null;

  try {
    const alamat = await prisma.alamat.findUnique({
      where: { id: addressId, pengguna_id: session.userId as number }
    });
    return alamat;
  } catch (error) {
    console.error("Error fetching address:", error);
    return null;
  }
}

export async function updateAddress(addressId: number, formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const alamat_lengkap = formData.get("alamat_lengkap") as string;
  const provinsi = formData.get("provinsi") as string;
  const kota_kabupaten = formData.get("kota_kabupaten") as string;
  const kecamatan = formData.get("kecamatan") as string;
  const kode_pos = formData.get("kode_pos") as string;
  const detail_lainnya = formData.get("detail_lainnya") as string;
  const alamat_utama = formData.get("alamat_utama") === "on";

  if (!alamat_lengkap || !provinsi || !kota_kabupaten || !kecamatan || !kode_pos) {
    throw new Error("Semua field wajib harus diisi");
  }

  try {
    if (alamat_utama) {
      await prisma.alamat.updateMany({
        where: { pengguna_id: session.userId as number },
        data: { alamat_utama: false }
      });
    }

    await prisma.alamat.update({
      where: { id: addressId, pengguna_id: session.userId as number },
      data: {
        alamat_lengkap,
        provinsi,
        kota_kabupaten,
        kecamatan,
        kode_pos,
        detail_lainnya,
        alamat_utama
      }
    });
  } catch (error) {
    console.error("Error updating address:", error);
    throw new Error("Gagal memperbarui alamat");
  }

  revalidatePath("/profile");
  redirect("/profile");
}
