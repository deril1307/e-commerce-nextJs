import { getUserProfile } from "@/app/actions/auth";
import { deleteAddress, setPrimaryAddress } from "@/app/actions/address";
import ConfirmButton from "@/components/ConfirmButton";
import Link from "next/link";
import { redirect } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import LogoutButton from "@/components/LogoutButton";

export default async function ProfilePage() {
  const profile = await getUserProfile();
  
  if (!profile) {
    redirect("/login");
  }

  // Get initials for avatar (e.g., "Deril Wijdan" -> "DW")
  const initials = profile.nama_lengkap
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word: string) => word[0].toUpperCase())
    .join("");

  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
  }).format(new Date(profile.dibuat_pada));

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-4 sm:p-6 mb-24 md:mb-12">
      {/* ================= PROFILE HEADER ================= */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        {/* Subtle decorative top bar gradient */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#1877F2] via-indigo-500 to-sky-400" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-2">
          {/* Avatar and basic info */}
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative group">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#1877F2] to-indigo-600 text-white flex items-center justify-center font-extrabold text-xl sm:text-2xl shadow-md ring-4 ring-blue-50 flex-shrink-0 tracking-wider">
                {initials || "U"}
              </div>
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-4 h-4 rounded-full border-2 border-white" title="Aktif" />
            </div>

            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight break-words">
                  {profile.nama_lengkap}
                </h1>
                <span className="bg-blue-50 text-[#1877F2] border border-blue-100 text-xs font-semibold px-2.5 py-0.5 rounded-full break-all">
                  @{profile.nama_pengguna}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-500">
                <span className="flex items-center gap-1.5 font-medium text-slate-600 break-all">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 4V3z" />
                  </svg>
                  {profile.no_whatsapp}
                </span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-1 text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Bergabung {formattedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Action button & Stats */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100">
            <Link 
              href="/profile/edit" 
              className="inline-flex items-center gap-2 bg-slate-50 hover:bg-[#1877F2] text-slate-700 hover:text-white border border-slate-200 hover:border-[#1877F2] font-semibold py-2 px-4 rounded-xl text-xs sm:text-sm transition-all shadow-2xs hover:shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Profil
            </Link>

            {/* Quick counters */}
            <div className="flex items-center gap-3 text-xs">
              <span className="bg-slate-100/80 px-2.5 py-1 rounded-lg text-slate-600 font-medium">
                <strong className="text-slate-900 font-bold">{profile.daftar_produk.length}</strong> Produk
              </span>
              <span className="bg-slate-100/80 px-2.5 py-1 rounded-lg text-slate-600 font-medium">
                <strong className="text-slate-900 font-bold">{profile.daftar_alamat.length}</strong> Alamat
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= PESANAN SAYA ================= */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1877F2] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h2 className="font-bold text-slate-800 text-base sm:text-lg">Pesanan Saya</h2>
          </div>
          <span className="text-xs font-semibold text-slate-400">Status Transaksi</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 text-center">
          <div className="flex flex-col items-center gap-2 p-2.5 rounded-2xl hover:bg-blue-50/50 cursor-pointer group transition-all">
            <div className="w-12 h-12 bg-blue-50 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white transition-all transform group-hover:scale-105 flex items-center justify-center rounded-2xl shadow-2xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-slate-700 group-hover:text-[#1877F2] transition-colors">Belum Bayar</span>
          </div>

          <div className="flex flex-col items-center gap-2 p-2.5 rounded-2xl hover:bg-blue-50/50 cursor-pointer group transition-all">
            <div className="w-12 h-12 bg-blue-50 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white transition-all transform group-hover:scale-105 flex items-center justify-center rounded-2xl shadow-2xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-slate-700 group-hover:text-[#1877F2] transition-colors">Dikemas</span>
          </div>

          <div className="flex flex-col items-center gap-2 p-2.5 rounded-2xl hover:bg-blue-50/50 cursor-pointer group transition-all">
            <div className="w-12 h-12 bg-blue-50 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white transition-all transform group-hover:scale-105 flex items-center justify-center rounded-2xl shadow-2xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-slate-700 group-hover:text-[#1877F2] transition-colors">Dikirim</span>
          </div>

          <div className="flex flex-col items-center gap-2 p-2.5 rounded-2xl hover:bg-blue-50/50 cursor-pointer group transition-all">
            <div className="w-12 h-12 bg-blue-50 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white transition-all transform group-hover:scale-105 flex items-center justify-center rounded-2xl shadow-2xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-slate-700 group-hover:text-[#1877F2] transition-colors">Beri Penilaian</span>
          </div>

          <div className="flex flex-col items-center gap-2 p-2.5 rounded-2xl hover:bg-blue-50/50 cursor-pointer group transition-all">
            <div className="w-12 h-12 bg-blue-50 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white transition-all transform group-hover:scale-105 flex items-center justify-center rounded-2xl shadow-2xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-slate-700 group-hover:text-[#1877F2] transition-colors">Dibatalkan</span>
          </div>

          <div className="flex flex-col items-center gap-2 p-2.5 rounded-2xl hover:bg-blue-50/50 cursor-pointer group transition-all">
            <div className="w-12 h-12 bg-blue-50 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white transition-all transform group-hover:scale-105 flex items-center justify-center rounded-2xl shadow-2xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-slate-700 group-hover:text-[#1877F2] transition-colors">Digital/Jasa</span>
          </div>
        </div>
      </div>

      {/* ================= ALAMAT SAYA ================= */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1877F2] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h2 className="font-bold text-slate-800 text-base sm:text-lg flex items-center gap-2">
                Alamat Pengiriman
                <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                  {profile.daftar_alamat.length} Tersimpan
                </span>
              </h2>
            </div>
          </div>

          <Link 
            href="/profile/address/new" 
            className="inline-flex items-center justify-center gap-1.5 bg-[#1877F2] hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-xs hover:shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Tambah Alamat Baru
          </Link>
        </div>
        
        {profile.daftar_alamat.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {profile.daftar_alamat.map((alamat: any) => (
              <div 
                key={alamat.id} 
                className={`rounded-2xl p-5 border transition-all duration-200 ${
                  alamat.alamat_utama 
                    ? 'border-[#1877F2]/40 bg-gradient-to-br from-blue-50/40 via-white to-blue-50/10 shadow-xs' 
                    : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-2xs'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  {/* Left Column: Address info */}
                  <div className="space-y-2.5 flex-1 min-w-0">
                    {/* Header: Name, Phone, and Badges */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-bold text-slate-900 text-base break-words">
                        {profile.nama_lengkap}
                      </span>
                      <span className="text-xs font-medium text-slate-400">•</span>
                      <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg flex items-center gap-1 break-all">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {profile.no_whatsapp}
                      </span>

                      {alamat.alamat_utama && (
                        <span className="inline-flex items-center gap-1 bg-[#1877F2] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Alamat Utama
                        </span>
                      )}
                    </div>

                    {/* Street Address */}
                    <div className="flex items-start gap-2 pt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#1877F2] flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      <p className="font-semibold text-slate-800 text-sm sm:text-base leading-snug break-words">
                        {alamat.alamat_lengkap}
                      </p>
                    </div>

                    {/* Region / City / Postal Code */}
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 pl-6">
                      <span className="break-words">
                        Kec. {alamat.kecamatan}, {alamat.kota_kabupaten}, {alamat.provinsi}
                      </span>
                      <span className="font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-xs">
                        Kode Pos: {alamat.kode_pos}
                      </span>
                    </div>

                    {/* Optional Note / Landmark */}
                    {alamat.detail_lainnya && (
                      <div className="pl-6 pt-1">
                        <div className="inline-flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50/80 border border-amber-200/60 px-3 py-1.5 rounded-xl font-medium">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-amber-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                          </svg>
                          <span><strong className="font-semibold">Catatan:</strong> {alamat.detail_lainnya}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Actions Toolbar */}
                  <div className="flex items-center md:flex-col md:items-end justify-end gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Link 
                        href={`/profile/address/${alamat.id}/edit`} 
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#1877F2] bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 px-3 py-1.5 rounded-xl transition-all"
                        title="Edit Alamat"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                        Ubah
                      </Link>

                      <form action={deleteAddress.bind(null, alamat.id)}>
                        <ConfirmButton 
                          confirmMessage="Apakah Anda yakin ingin menghapus alamat ini?" 
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50/60 hover:bg-red-100/80 border border-red-200/60 px-3 py-1.5 rounded-xl transition-all"
                          title="Hapus Alamat"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Hapus
                        </ConfirmButton>
                      </form>
                    </div>

                    {!alamat.alamat_utama && (
                      <form action={setPrimaryAddress.bind(null, alamat.id)} className="w-full md:w-auto">
                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-1 text-xs font-semibold text-[#1877F2] hover:text-white bg-blue-50/70 hover:bg-[#1877F2] border border-blue-200 hover:border-[#1877F2] px-3 py-1.5 rounded-xl transition-all cursor-pointer"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          Atur Jadi Utama
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 px-4 bg-slate-50/60 rounded-2xl border border-dashed border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#1877F2] flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm">Belum Ada Alamat Pengiriman</p>
              <p className="text-slate-500 text-xs mt-0.5">Tambahkan alamat agar Anda dapat berbelanja dan menerima pesanan dengan mudah.</p>
            </div>
            <Link 
              href="/profile/address/new" 
              className="inline-flex items-center gap-1.5 bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-xl text-xs transition-all shadow-xs"
            >
              + Tambah Alamat Sekarang
            </Link>
          </div>
        )}
      </div>

      {/* ================= BARANG DAGANGAN ================= */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1877F2] flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <h2 className="font-bold text-slate-800 text-base sm:text-lg flex items-center gap-2">
              Katalog Dagangan Anda
              <span className="text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                {profile.daftar_produk.length} Produk
              </span>
            </h2>
          </div>

          <Link 
            href="/sell" 
            className="inline-flex items-center gap-1.5 bg-slate-50 hover:bg-[#1877F2] text-slate-700 hover:text-white border border-slate-200 hover:border-[#1877F2] text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-all shadow-2xs"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            + Jual Barang
          </Link>
        </div>

        {profile.daftar_produk.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {profile.daftar_produk.map((produk: any) => (
              <ProductCard 
                key={produk.id} 
                isEditable={true} 
                product={{...produk, pengguna: { nama_lengkap: profile.nama_lengkap }}} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-10 px-4 bg-slate-50/60 rounded-2xl border border-dashed border-slate-200 space-y-3">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#1877F2] flex items-center justify-center mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm">Belum Ada Barang Dagangan</p>
              <p className="text-slate-500 text-xs mt-0.5">Mulai tawarkan barang gadget atau elektronik Anda kepada pembeli di seluruh platform.</p>
            </div>
            <Link 
              href="/sell" 
              className="inline-block bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-xl text-xs transition-all shadow-xs"
            >
              Mulai Berjualan Sekarang
            </Link>
          </div>
        )}
      </div>

      {/* ================= AKUN & LOGOUT ================= */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-0.5 text-center sm:text-left">
          <h3 className="font-bold text-slate-800 text-sm sm:text-base">Pengaturan Akun</h3>
          <p className="text-xs text-slate-500">Keluar dari sesi akun Anda di perangkat ini secara aman.</p>
        </div>
        <div className="w-full sm:w-auto">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
