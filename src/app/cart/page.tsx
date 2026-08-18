import { getCart, removeCartItem } from "@/app/actions/cart";
import { getSession } from "@/lib/auth";
import ConfirmButton from "@/components/ConfirmButton";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function CartPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const keranjang = await getCart();
  const items = keranjang?.item_keranjang || [];

  const totalHarga = items.reduce((total: number, item: any) => {
    return total + (Number(item.produk.harga) * item.jumlah);
  }, 0);

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h1 className="text-3xl font-extrabold text-slate-800 mb-8 flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#1877F2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        Keranjang Belanja
      </h1>

      {items.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <div className="w-24 h-24 bg-slate-100 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden">
                  {item.produk.url_gambar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.produk.url_gambar} alt={item.produk.nama_barang} className="w-full h-full object-cover" />
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                </div>

                <div className="flex-1 flex flex-col justify-between h-full w-full">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1 line-clamp-1">{item.produk.nama_barang}</h3>
                    <p className="text-sm text-slate-500 mb-2">Penyedia: <span className="font-medium text-slate-700">{item.produk.pengguna?.nama_lengkap}</span></p>
                    <p className="font-black text-indigo-600">Rp {Number(item.produk.harga).toLocaleString('id-ID')}</p>
                  </div>
                </div>

                <div className="flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-4 w-full sm:w-auto mt-4 sm:mt-0 border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100">
                  <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                    <span className="text-sm font-medium text-slate-600">Jml:</span>
                    <span className="font-bold text-slate-800">{item.jumlah}</span>
                  </div>

                  <form action={removeCartItem.bind(null, item.id)}>
                    <ConfirmButton confirmMessage="Hapus barang ini dari keranjang?" title="Hapus" className="text-slate-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </ConfirmButton>
                  </form>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold text-slate-800 mb-4 pb-4 border-b border-slate-100">Ringkasan Belanja</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>Total Harga ({items.length} Barang)</span>
                  <span>Rp {totalHarga.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-slate-600 font-medium">
                  <span>Biaya Layanan</span>
                  <span className="text-green-600">Gratis</span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800 text-lg">Total Tagihan</span>
                  <span className="font-black text-2xl text-[#1877F2]">Rp {totalHarga.toLocaleString('id-ID')}</span>
                </div>
              </div>

              <button className="w-full bg-[#1877F2] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2">
                Checkout Sekarang
              </button>

              <Link href="/" className="block text-center mt-4 text-sm text-[#1877F2] font-medium hover:underline">
                Lanjut Belanja
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-200 shadow-sm max-w-2xl mx-auto">
          <div className="w-24 h-24 bg-blue-50 text-[#1877F2] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Keranjang belanja Anda kosong</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">Sepertinya Anda belum menambahkan produk apa pun ke keranjang. Mari mulai mencari gadget impian Anda!</p>
          <Link href="/" className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-sm">
            Mulai Belanja
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      )}
    </div>
  );
}
