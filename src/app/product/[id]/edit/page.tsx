import { updateProduct, getProduct } from "@/app/actions/product";
import { getSession } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import MultiImageUpload from "@/components/MultiImageUpload";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { id } = await params;
  const productId = parseInt(id);
  const product = await getProduct(productId);

  if (!product || product.pengguna_id !== session.userId) {
    notFound();
  }

  const updateProductWithId = updateProduct.bind(null, productId);

  return (
    <div className="max-w-3xl mx-auto mt-8 mb-12 px-4">
      <Link href="/profile" className="text-sm text-[#1877F2] hover:underline flex items-center mb-6 font-medium w-fit">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Kembali ke Profil
      </Link>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <h2 className="text-3xl font-bold mb-8 text-slate-900 text-center">Edit Produk</h2>
        
        <form action={updateProductWithId} className="space-y-8">
          {/* Detail Produk */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-2">Detail Produk</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1">Kategori <span className="text-red-500">*</span></label>
                <select id="category" name="category" defaultValue={product.kategori} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all">
                  <option value="">Pilih Kategori</option>
                  <option value="Android">Android</option>
                  <option value="iPhone">iPhone / iOS</option>
                  <option value="Tablet">Tablet & iPad</option>
                  <option value="Laptop">Laptop & PC</option>
                  <option value="Smartwatch">Smartwatch</option>
                  <option value="Aksesoris">Aksesoris</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="condition" className="block text-sm font-medium text-slate-700 mb-1">Kondisi <span className="text-red-500">*</span></label>
                <select id="condition" name="condition" defaultValue={product.kondisi} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all">
                  <option value="">Pilih Kondisi</option>
                  <option value="Baru">Baru</option>
                  <option value="Bekas - Seperti Baru">Bekas - Seperti Baru</option>
                  <option value="Bekas - Baik">Bekas - Baik</option>
                  <option value="Bekas - Cukup">Bekas - Cukup</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nama Barang <span className="text-red-500">*</span></label>
              <input type="text" id="name" name="name" defaultValue={product.nama_barang} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="Misal: iPhone 13 Pro Max 256GB" />
            </div>

            <div>
              <label htmlFor="price" className="block text-sm font-medium text-slate-700 mb-1">Harga (Rp) <span className="text-red-500">*</span></label>
              <input type="number" id="price" name="price" defaultValue={Number(product.harga)} required min="0" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="15000000" />
            </div>
            
            {(() => {
              let images: string[] = [];
              if (product.url_gambar) {
                try {
                  const parsed = JSON.parse(product.url_gambar);
                  if (Array.isArray(parsed)) {
                    images = parsed;
                  } else {
                    images = [product.url_gambar];
                  }
                } catch {
                  images = [product.url_gambar];
                }
              }
              return <MultiImageUpload label="Unggah Gambar Baru (Kosongkan jika tidak ada yang baru)" existingImages={images} />
            })()}
          </div>

          {/* Dimensi & Berat */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-2">Dimensi & Berat Produk</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label htmlFor="weight" className="block text-sm font-medium text-slate-700 mb-1">Berat (gram)</label>
                <input type="number" id="weight" name="weight" defaultValue={product.berat} step="0.1" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="500" />
              </div>
              <div>
                <label htmlFor="length" className="block text-sm font-medium text-slate-700 mb-1">Panjang (cm)</label>
                <input type="number" id="length" name="length" defaultValue={product.panjang} step="0.1" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="20" />
              </div>
              <div>
                <label htmlFor="width" className="block text-sm font-medium text-slate-700 mb-1">Lebar (cm)</label>
                <input type="number" id="width" name="width" defaultValue={product.lebar} step="0.1" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="10" />
              </div>
              <div>
                <label htmlFor="height" className="block text-sm font-medium text-slate-700 mb-1">Tinggi (cm)</label>
                <input type="number" id="height" name="height" defaultValue={product.tinggi} step="0.1" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="5" />
              </div>
            </div>
          </div>

          {/* Data Kontak & Lokasi */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-800 border-b border-slate-100 pb-2">Data Kontak & Lokasi (Wajib)</h3>
            
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-slate-700 mb-1">Nomor WhatsApp <span className="text-red-500">*</span></label>
              <input type="text" id="whatsapp" name="whatsapp" defaultValue={product.no_whatsapp} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="081234567890" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="province" className="block text-sm font-medium text-slate-700 mb-1">Provinsi <span className="text-red-500">*</span></label>
                <input type="text" id="province" name="province" defaultValue={product.provinsi} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="Jawa Barat" />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-slate-700 mb-1">Kabupaten/Kota <span className="text-red-500">*</span></label>
                <input type="text" id="city" name="city" defaultValue={product.kota_kabupaten} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="Bandung" />
              </div>
              <div>
                <label htmlFor="district" className="block text-sm font-medium text-slate-700 mb-1">Kecamatan <span className="text-red-500">*</span></label>
                <input type="text" id="district" name="district" defaultValue={product.kecamatan} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="Coblong" />
              </div>
              <div>
                <label htmlFor="postalCode" className="block text-sm font-medium text-slate-700 mb-1">Kode Pos <span className="text-red-500">*</span></label>
                <input type="text" id="postalCode" name="postalCode" defaultValue={product.kode_pos} required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="40132" />
              </div>
            </div>
            <div>
              <label htmlFor="fullAddress" className="block text-sm font-medium text-slate-700 mb-1">Alamat Lengkap <span className="text-red-500">*</span></label>
              <textarea id="fullAddress" name="fullAddress" defaultValue={product.alamat_lengkap} required rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 focus:border-[#1877F2] transition-all" placeholder="Jl. Ir. H. Juanda No. 100, RT 01 RW 02"></textarea>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 pt-4">
            <Link href="/profile" className="w-full md:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 px-8 rounded-xl transition-all text-center">
              Batal
            </Link>
            <ConfirmButton confirmMessage="Simpan perubahan produk ini?" className="w-full md:w-auto bg-[#1877F2] hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl transition-all shadow-sm">
              Simpan Perubahan
            </ConfirmButton>
          </div>
        </form>
      </div>
    </div>
  );
}
