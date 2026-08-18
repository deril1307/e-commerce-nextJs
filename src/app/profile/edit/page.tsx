import { getUserProfile, updateProfile } from "@/app/actions/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

import ConfirmButton from "@/components/ConfirmButton";

export default async function EditProfilePage() {
  const profile = await getUserProfile();
  
  if (!profile) {
    redirect("/login");
  }

  return (
    <div className="max-w-xl mx-auto py-6 sm:py-8 px-4 space-y-6">
      <Link href="/profile" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#1877F2] px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors w-fit">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali ke Profil
      </Link>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1877F2] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Ubah Data Profil</h1>
            <p className="text-xs text-slate-500">Perbarui nama lengkap dan nomor WhatsApp akun Anda.</p>
          </div>
        </div>
        
        <form action={updateProfile} className="space-y-5">
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              defaultValue={profile.nama_lengkap}
              required
              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all"
            />
          </div>
          <div>
            <label htmlFor="whatsapp" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Nomor WhatsApp <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="whatsapp"
              name="whatsapp"
              defaultValue={profile.no_whatsapp}
              required
              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all"
            />
          </div>
          <div className="flex items-center justify-end gap-3 pt-5 border-t border-slate-100">
            <Link href="/profile" className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-5 rounded-xl text-sm transition-all">
              Batal
            </Link>
            <ConfirmButton confirmMessage="Simpan perubahan profil Anda?" className="bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all shadow-xs">
              Simpan Perubahan
            </ConfirmButton>
          </div>
        </form>
      </div>
    </div>
  );
}
