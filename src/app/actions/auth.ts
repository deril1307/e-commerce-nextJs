"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { encrypt, getSession } from "@/lib/auth";

const prisma = new PrismaClient();

// ============================================================================
// 1. REGISTER (Pendaftaran Akun Baru & Alamat Awal)
// ============================================================================
export async function register(prevState: any, formData: FormData) {
  // Ambil dan bersihkan input dari form
  const username = (formData.get("username") as string)?.trim();
  const password = formData.get("password") as string;
  const fullName = (formData.get("fullName") as string)?.trim();
  const whatsapp = (formData.get("whatsapp") as string)?.trim();
  const province = formData.get("province") as string;
  const city = formData.get("city") as string;
  const district = formData.get("district") as string;
  const postalCode = (formData.get("postalCode") as string)?.trim();
  const fullAddress = (formData.get("fullAddress") as string)?.trim();
  const otherDetails = (formData.get("otherDetails") as string)?.trim() || null;
  const isPrimary = formData.get("isPrimary") === "on";

  // Validasi input wajib
  if (!username || !password || !fullName || !whatsapp || !province || !city || !district || !postalCode || !fullAddress) {
    return { error: "Semua field bertanda bintang (*) wajib diisi!" };
  }

  // Cek apakah username sudah dipakai
  const existingUser = await prisma.pengguna.findUnique({ where: { nama_pengguna: username } });
  if (existingUser) {
    return { error: "Username sudah terdaftar, silakan pilih username lain." };
  }

  try {
    // Enkripsi kata sandi menggunakan bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    // Simpan akun pengguna beserta data alamat utama ke database
    await prisma.pengguna.create({
      data: {
        nama_pengguna: username,
        nama_lengkap: fullName,
        no_whatsapp: whatsapp,
        kata_sandi: hashedPassword,
        daftar_alamat: {
          create: {
            provinsi: province,
            kota_kabupaten: city,
            kecamatan: district,
            kode_pos: postalCode,
            alamat_lengkap: fullAddress,
            detail_lainnya: otherDetails,
            alamat_utama: isPrimary || true,
          },
        },
      },
    });

    return { success: true, message: "Pendaftaran berhasil! Mengalihkan ke login..." };
  } catch (error) {
    console.error("Error pendaftaran:", error);
    return { error: "Terjadi kesalahan saat membuat akun. Silakan coba lagi." };
  }
}

// ============================================================================
// 2. LOGIN (Autentikasi Pengguna & Buat Sesi)
// ============================================================================
export async function login(prevState: any, formData: FormData) {
  const username = (formData.get("username") as string)?.trim();
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username dan password wajib diisi!" };
  }

  // Cari data pengguna berdasarkan username
  const user = await prisma.pengguna.findUnique({ where: { nama_pengguna: username } });
  if (!user) {
    return { error: "Username atau password salah!" };
  }

  // Verifikasi hash password
  const isMatch = await bcrypt.compare(password, user.kata_sandi);
  if (!isMatch) {
    return { error: "Username atau password salah!" };
  }

  // Buat JWT token untuk sesi login
  const sessionToken = await encrypt({
    userId: user.id,
    username: user.nama_pengguna,
    fullName: user.nama_lengkap,
  });

  // Simpan token ke cookie browser yang aman (HttpOnly)
  const cookieStore = await cookies();
  cookieStore.set("session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // Berlaku selama 1 hari (24 jam)
    path: "/",
  });

  return { success: true, message: "Login berhasil" };
}

// ============================================================================
// 3. LOGOUT (Hapus Sesi Pengguna)
// ============================================================================
export async function logout(prevState?: any, formData?: FormData) {
  const cookieStore = await cookies();
  cookieStore.delete("session");
  return { success: true, message: "Berhasil keluar dari akun." };
}

// ============================================================================
// 4. GET USER PROFILE (Ambil Data Profil Pengguna yang Sedang Login)
// ============================================================================
export async function getUserProfile() {
  const session = await getSession();
  if (!session?.userId) return null;

  try {
    return await prisma.pengguna.findUnique({
      where: { id: session.userId as number },
      include: {
        daftar_alamat: true,
        daftar_produk: { orderBy: { dibuat_pada: "desc" } },
      },
    });
  } catch (error) {
    console.error("Error mengambil profil:", error);
    return null;
  }
}

// ============================================================================
// 5. UPDATE PROFILE (Perbarui Nama Lengkap & Kontak WhatsApp)
// ============================================================================
export async function updateProfile(formData: FormData) {
  const session = await getSession();
  if (!session?.userId) throw new Error("Unauthorized");

  const fullName = (formData.get("fullName") as string)?.trim();
  const whatsapp = (formData.get("whatsapp") as string)?.trim();

  if (!fullName || !whatsapp) {
    throw new Error("Nama lengkap dan WhatsApp tidak boleh kosong!");
  }

  try {
    await prisma.pengguna.update({
      where: { id: session.userId as number },
      data: { nama_lengkap: fullName, no_whatsapp: whatsapp },
    });
  } catch (error) {
    console.error("Error memperbarui profil:", error);
    throw new Error("Gagal memperbarui profil.");
  }

  revalidatePath("/profile");
  redirect("/profile");
}
