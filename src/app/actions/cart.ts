"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

const prisma = new PrismaClient();

// ================= CART ACTIONS =================

export async function addToCart(productId: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    // Cari keranjang pengguna atau buat baru
    let keranjang = await prisma.keranjang.findUnique({
      where: { pengguna_id: session.userId as number }
    });

    if (!keranjang) {
      keranjang = await prisma.keranjang.create({
        data: { pengguna_id: session.userId as number }
      });
    }

    // Cek apakah produk sudah ada di keranjang
    const existingItem = await prisma.itemKeranjang.findFirst({
      where: {
        keranjang_id: keranjang.id,
        produk_id: productId
      }
    });

    if (existingItem) {
      // Jika sudah ada, tambah jumlahnya
      await prisma.itemKeranjang.update({
        where: { id: existingItem.id },
        data: { jumlah: existingItem.jumlah + 1 }
      });
    } else {
      // Jika belum, tambahkan item baru
      await prisma.itemKeranjang.create({
        data: {
          keranjang_id: keranjang.id,
          produk_id: productId,
          jumlah: 1
        }
      });
    }

    revalidatePath("/cart");
    // Redirect so user sees it was added
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw new Error("Gagal menambahkan ke keranjang");
  }

  redirect("/cart");
}

export async function getCart() {
  const session = await getSession();
  if (!session) return null;

  try {
    const keranjang = await prisma.keranjang.findUnique({
      where: { pengguna_id: session.userId as number },
      include: {
        item_keranjang: {
          include: {
            produk: {
              include: {
                pengguna: {
                  select: { nama_lengkap: true }
                }
              }
            }
          },
          orderBy: { ditambahkan_pada: 'desc' }
        }
      }
    });
    
    return keranjang;
  } catch (error) {
    console.error("Error fetching cart:", error);
    return null;
  }
}

export async function removeCartItem(itemId: number) {
  const session = await getSession();
  if (!session) throw new Error("Unauthorized");

  try {
    await prisma.itemKeranjang.delete({
      where: { id: itemId }
    });
    revalidatePath("/cart");
  } catch (error) {
    console.error("Error removing cart item:", error);
    throw new Error("Gagal menghapus item dari keranjang");
  }
}
