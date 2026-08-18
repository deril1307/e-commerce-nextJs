import { updateAddress, getAddress } from "@/app/actions/address";
import { getSession } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";

export default async function EditAddressPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  
  if (!session) {
    redirect("/login");
  }

  const { id } = await params;
  const addressId = parseInt(id);
  const alamat = await getAddress(addressId);

  if (!alamat) {
    notFound();
  }

  const updateAddressWithId = updateAddress.bind(null, addressId);

  return (
    <div className="max-w-2xl mx-auto py-6 sm:py-8 px-4">
      <Link href="/profile" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#1877F2] mb-6 px-3 py-1.5 rounded-xl hover:bg-blue-50 transition-colors w-fit">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali ke Profil
      </Link>

      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1877F2] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Ubah Alamat Pengiriman</h1>
            <p className="text-xs text-slate-500">Perbarui data alamat untuk kelancaran proses pengiriman barang.</p>
          </div>
        </div>

        <form action={updateAddressWithId} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label htmlFor="provinsi" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Provinsi <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="provinsi" 
                name="provinsi" 
                defaultValue={alamat.provinsi} 
                required 
                className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all" 
              />
            </div>
            <div>
              <label htmlFor="kota_kabupaten" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Kota / Kabupaten <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="kota_kabupaten" 
                name="kota_kabupaten" 
                defaultValue={alamat.kota_kabupaten} 
                required 
                className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all" 
              />
            </div>
            <div>
              <label htmlFor="kecamatan" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Kecamatan <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="kecamatan" 
                name="kecamatan" 
                defaultValue={alamat.kecamatan} 
                required 
                className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all" 
              />
            </div>
            <div>
              <label htmlFor="kode_pos" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Kode Pos <span className="text-red-500">*</span>
              </label>
              <input 
                type="text" 
                id="kode_pos" 
                name="kode_pos" 
                defaultValue={alamat.kode_pos} 
                required 
                className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all" 
              />
            </div>
          </div>

          <div>
            <label htmlFor="alamat_lengkap" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Alamat Lengkap <span className="text-red-500">*</span>
            </label>
            <textarea 
              id="alamat_lengkap" 
              name="alamat_lengkap" 
              defaultValue={alamat.alamat_lengkap} 
              required 
              rows={3} 
              placeholder="Nama jalan, gedung, nomor rumah, RT/RW" 
              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 resize-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="detail_lainnya" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Detail Lainnya / Catatan Patokan <span className="text-slate-400 font-normal lowercase">(opsional)</span>
            </label>
            <input 
              type="text" 
              id="detail_lainnya" 
              name="detail_lainnya" 
              defaultValue={alamat.detail_lainnya || ''} 
              placeholder="Patokan, warna rumah, depan masjid, dll." 
              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all" 
            />
          </div>

          <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 flex items-center gap-3 cursor-pointer">
            <input 
              type="checkbox" 
              id="alamat_utama" 
              name="alamat_utama" 
              defaultChecked={alamat.alamat_utama} 
              className="w-4 h-4 text-[#1877F2] border-slate-300 rounded focus:ring-[#1877F2] cursor-pointer" 
            />
            <label htmlFor="alamat_utama" className="text-sm font-semibold text-slate-700 cursor-pointer select-none">
              Atur sebagai alamat utama pengiriman
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-5 border-t border-slate-100">
            <Link 
              href="/profile" 
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2.5 px-5 rounded-xl text-sm transition-all"
            >
              Batal
            </Link>
            <ConfirmButton 
              confirmMessage="Simpan perubahan alamat ini?" 
              className="bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-xl text-sm transition-all shadow-xs"
            >
              Simpan Perubahan
            </ConfirmButton>
          </div>
        </form>
      </div>
    </div>
  );
}
