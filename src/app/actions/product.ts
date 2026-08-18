"use server";

import { PrismaClient, Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import fs from "fs/promises";
import path from "path";

const prisma = new PrismaClient();

async function saveImages(files: File[]): Promise<string[]> {
  const paths: string[] = [];
  const uploadsDir = path.join(process.cwd(), "public/uploads");
  
  try {
    await fs.access(uploadsDir);
  } catch {
    await fs.mkdir(uploadsDir, { recursive: true });
  }

  for (const file of files) {
    if (file.size === 0) continue;
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileName = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
    const filePath = path.join(uploadsDir, fileName);
    await fs.writeFile(filePath, buffer);
    paths.push(`/uploads/${fileName}`);
  }
  return paths;
}

// ================= PRODUCT ACTIONS =================

export async function getProducts(search?: string, category?: string, sort?: string) {
  try {
    let orderBy: any = { dibuat_pada: "desc" };
    if (sort === "price_asc") orderBy = { harga: "asc" };
    if (sort === "price_desc") orderBy = { harga: "desc" };
    if (sort === "newest") orderBy = { dibuat_pada: "desc" };

    let whereClause: any = {};
    if (category) {
      whereClause.kategori = category;
    }
    if (search) {
      whereClause.nama_barang = { contains: search };
    }

    return await prisma.produk.findMany({
      where: whereClause,
      orderBy,
      include: {
        pengguna: {
          select: { nama_lengkap: true }
        }
      }
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export async function getProduct(id: number) {
  try {
    return await prisma.produk.findUnique({
      where: { id },
      include: {
        pengguna: true
      }
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function publishProduct(formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const kategori = formData.get("category") as string;
  const nama_barang = formData.get("name") as string;
  const kondisi = formData.get("condition") as string;
  const harga = formData.get("price") as string;
  const berat = formData.get("weight") as string;
  const panjang = formData.get("length") as string;
  const lebar = formData.get("width") as string;
  const tinggi = formData.get("height") as string;
  const no_whatsapp = formData.get("whatsapp") as string;
  
  const provinsi = formData.get("province") as string;
  const kota_kabupaten = formData.get("city") as string;
  const kecamatan = formData.get("district") as string;
  const kode_pos = formData.get("postalCode") as string;
  const alamat_lengkap = formData.get("fullAddress") as string;

  const imageFiles = formData.getAll("images") as File[];
  let finalImageUrl = null;
  
  if (imageFiles && imageFiles.length > 0) {
    const savedPaths = await saveImages(imageFiles);
    if (savedPaths.length > 0) {
      finalImageUrl = JSON.stringify(savedPaths);
    }
  }

  if (!nama_barang || !harga || !kategori || !kondisi || !no_whatsapp || !provinsi || !kota_kabupaten || !kecamatan || !kode_pos || !alamat_lengkap) {
    throw new Error("Harap isi semua field yang wajib");
  }

  try {
    await prisma.produk.create({
      data: {
        pengguna_id: session.userId as number,
        kategori,
        nama_barang,
        kondisi,
        harga: parseFloat(harga),
        berat: parseFloat(berat || "0"),
        panjang: parseFloat(panjang || "0"),
        lebar: parseFloat(lebar || "0"),
        tinggi: parseFloat(tinggi || "0"),
        no_whatsapp,
        url_gambar: finalImageUrl,
        provinsi,
        kota_kabupaten,
        kecamatan,
        kode_pos,
        alamat_lengkap,
      },
    });
  } catch (error) {
    console.error("Error creating product:", error);
    throw new Error("Failed to create product");
  }

  revalidatePath("/");
  redirect("/");
}

export async function updateProduct(productId: number, formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  const nama_barang = formData.get("name") as string;
  const harga = formData.get("price") as string;
  const kategori = formData.get("category") as string;
  const kondisi = formData.get("condition") as string;
  const berat = formData.get("weight") as string;
  const panjang = formData.get("length") as string;
  const lebar = formData.get("width") as string;
  const tinggi = formData.get("height") as string;
  
  const provinsi = formData.get("province") as string;
  const kota_kabupaten = formData.get("city") as string;
  const kecamatan = formData.get("district") as string;
  const kode_pos = formData.get("postalCode") as string;
  const alamat_lengkap = formData.get("fullAddress") as string;
  
  const no_whatsapp = formData.get("whatsapp") as string;

  let updateData: any = {
    nama_barang,
    harga: new Prisma.Decimal(harga),
    kategori,
    kondisi,
    berat: parseFloat(berat),
    panjang: parseFloat(panjang),
    lebar: parseFloat(lebar),
    tinggi: parseFloat(tinggi),
    provinsi,
    kota_kabupaten,
    kecamatan,
    kode_pos,
    alamat_lengkap,
    no_whatsapp,
  };

  let finalImages: string[] = [];

  const existingImagesRaw = formData.get("existingImages") as string;
  if (existingImagesRaw) {
    try {
      finalImages = JSON.parse(existingImagesRaw);
    } catch { }
  }

  const imageFiles = formData.getAll("images") as File[];
  if (imageFiles && imageFiles.length > 0) {
    const savedPaths = await saveImages(imageFiles);
    finalImages = [...finalImages, ...savedPaths];
  }

  if (existingImagesRaw !== null) {
    updateData.url_gambar = finalImages.length > 0 ? JSON.stringify(finalImages) : null;
  }

  try {
    const existing = await prisma.produk.findUnique({
      where: { id: productId, pengguna_id: session.userId as number }
    });

    if (!existing) {
      throw new Error("Produk tidak ditemukan atau Anda tidak memiliki akses");
    }

    await prisma.produk.update({
      where: { id: productId },
      data: updateData
    });

    revalidatePath("/");
    revalidatePath("/profile");
  } catch (error) {
    console.error("Error updating product:", error);
    throw new Error("Gagal memperbarui produk");
  }

  redirect("/profile");
}

export async function deleteProduct(productId: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    await prisma.produk.delete({
      where: { id: productId, pengguna_id: session.userId as number }
    });
    
    revalidatePath("/");
    revalidatePath("/profile");
  } catch (error) {
    console.error("Error deleting product:", error);
    throw new Error("Gagal menghapus produk");
  }
}
