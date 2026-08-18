"use client";

import { register } from "@/app/actions/auth";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import SuccessModal from "@/components/SuccessModal";

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(register, null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if ((state as any)?.success) {
      setShowSuccess(true);
      const timer = setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <div className="max-w-2xl mx-auto mt-12 mb-12">
      <SuccessModal isOpen={showSuccess} message={(state as any)?.message || "Pendaftaran berhasil!"} />
      
      <div className="bg-card border border-border rounded-xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-foreground text-center">Buat Akun Baru</h2>
        
        {state?.error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 text-sm font-medium">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-6">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Informasi Akun</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">Username</label>
                <input type="text" id="username" name="username" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="johndoe" />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Password</label>
                <input type="password" id="password" name="password" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="••••••••" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Data Diri & Kontak</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-1">Nama Lengkap</label>
                <input type="text" id="fullName" name="fullName" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-300 mb-1">Nomor WhatsApp</label>
                <input type="text" id="whatsapp" name="whatsapp" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="081234567890" />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Alamat Pengiriman</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="province" className="block text-sm font-medium text-gray-300 mb-1">Provinsi</label>
                <input type="text" id="province" name="province" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Jawa Barat" />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-300 mb-1">Kabupaten/Kota</label>
                <input type="text" id="city" name="city" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Bandung" />
              </div>
              <div>
                <label htmlFor="district" className="block text-sm font-medium text-gray-300 mb-1">Kecamatan</label>
                <input type="text" id="district" name="district" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Coblong" />
              </div>
              <div>
                <label htmlFor="postalCode" className="block text-sm font-medium text-gray-300 mb-1">Kode Pos</label>
                <input type="text" id="postalCode" name="postalCode" required className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="40132" />
              </div>
            </div>
            <div>
              <label htmlFor="fullAddress" className="block text-sm font-medium text-gray-300 mb-1">Alamat Lengkap (Nama Jalan, Gedung, Nomor Rumah)</label>
              <textarea id="fullAddress" name="fullAddress" required rows={3} className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Jl. Ir. H. Juanda No. 100, RT 01 RW 02"></textarea>
            </div>
            <div>
              <label htmlFor="otherDetails" className="block text-sm font-medium text-gray-300 mb-1">Detail Lainnya (opsional)</label>
              <input type="text" id="otherDetails" name="otherDetails" className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Patokan: Sebelah minimarket" />
            </div>
            <div className="flex items-center">
              <input type="checkbox" id="isPrimary" name="isPrimary" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
              <label htmlFor="isPrimary" className="ml-2 block text-sm text-gray-300">
                Atur sebagai alamat utama
              </label>
            </div>
          </div>

          <button type="submit" className="w-full bg-primary hover:bg-indigo-600 text-white font-medium py-3 px-4 rounded-lg transition-colors shadow-lg shadow-primary/20 mt-6 text-lg">
            Daftar Sekarang
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-400">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-primary hover:underline font-medium">
            Masuk di sini
          </Link>
        </div>
      </div>
    </div>
  );
}
