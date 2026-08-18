import { getProduct, deleteProduct } from "@/app/actions/product";
import { addToCart } from "@/app/actions/cart";
import ConfirmButton from "@/components/ConfirmButton";
import Link from "next/link";
import { timeSince } from "@/lib/time";
import { getSession } from "@/lib/auth";
import ImageGallery from "@/components/ImageGallery";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const productId = parseInt(resolvedParams.id, 10);
  
  if (isNaN(productId)) {
    notFound();
  }

  const product = await getProduct(productId);
  const session = await getSession();

  if (!product) {
    notFound();
  }

  return (
    <div className="py-2">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-sm text-indigo-600 hover:underline flex items-center mb-6 font-medium w-fit">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Beranda
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image Section */}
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
              
              return (
                <div className="w-full h-full relative border-r border-slate-100">
                  <ImageGallery images={images} productName={product.nama_barang} kondisi={product.kondisi} />
                </div>
              );
            })()}

            {/* Details Section */}
            <div className="p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-2">{product.kategori}</div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">{product.nama_barang}</h1>
                <div className="text-3xl font-bold text-slate-900 mb-6 bg-slate-50 inline-block px-4 py-2 rounded-xl border border-slate-100">
                  Rp {Number(product.harga).toLocaleString('id-ID')}
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Penjual</p>
                      <p className="font-bold text-slate-900">{product.pengguna?.nama_lengkap || "Pengguna"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-medium">Lokasi Pengiriman</p>
                      <p className="font-bold text-slate-900">{product.kecamatan}, {product.kota_kabupaten}</p>
                      <p className="text-sm text-slate-600">{product.provinsi} - {product.kode_pos}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6 mb-8">
                  <h3 className="font-bold text-slate-800 mb-3">Spesifikasi Detail</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-500 block">Berat</span>
                      <span className="font-medium text-slate-900">{product.berat} gram</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Dimensi (P x L x T)</span>
                      <span className="font-medium text-slate-900">{product.panjang}x{product.lebar}x{product.tinggi} cm</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Diposting pada</span>
                      <span className="font-medium text-slate-900">{new Date(product.dibuat_pada).toLocaleDateString('id-ID')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                {!session ? (
                  <Link 
                    href="/login" 
                    className="w-full bg-[#1877F2] hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-md text-center"
                  >
                    Login untuk Transaksi & Chat
                  </Link>
                ) : session.userId === product.pengguna_id ? (
                  <div className="flex gap-3 w-full">
                    <Link 
                      href={`/product/${product.id}/edit`} 
                      className="flex-1 bg-amber-100 hover:bg-amber-200 text-amber-700 font-bold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit
                    </Link>
                    <form action={deleteProduct.bind(null, product.id)} className="flex-1">
                      <ConfirmButton 
                        confirmMessage={`Yakin ingin menghapus produk ${product.nama_barang}?`}
                        className="w-full h-full bg-red-100 hover:bg-red-200 text-red-700 font-bold py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Hapus
                      </ConfirmButton>
                    </form>
                  </div>
                ) : (
                  <>
                    <form action={addToCart.bind(null, product.id)} className="flex-1">
                      <button type="submit" className="w-full h-full bg-white border-2 border-[#1877F2] text-[#1877F2] hover:bg-blue-50 font-bold py-3.5 px-6 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        Keranjang
                      </button>
                    </form>
                    
                    <Link 
                      href={`/chat/${product.pengguna_id}`}
                      className="flex-1 bg-white border-2 border-slate-200 text-slate-700 hover:bg-slate-50 font-bold py-3.5 px-6 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Chat
                    </Link>

                    <a 
                      href={`https://wa.me/${product.no_whatsapp}?text=Halo, saya tertarik untuk membeli produk ${product.nama_barang} seharga Rp ${product.harga}.`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex-1 bg-[#1877F2] hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2"
                    >
                      Beli
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
