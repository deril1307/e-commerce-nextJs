import Link from "next/link";
import { deleteProduct } from "@/app/actions/product";
import ConfirmButton from "@/components/ConfirmButton";

interface Product {
  id: number;
  nama_barang: string;
  harga: number | string | any;
  kategori: string;
  kondisi: string;
  url_gambar: string | null;
  kecamatan: string;
  kota_kabupaten: string;
  pengguna?: {
    nama_lengkap: string;
  };
}

export default function ProductCard({ product, isEditable = false }: { product: Product, isEditable?: boolean }) {
  let displayImage = product.url_gambar;
  if (product.url_gambar) {
    try {
      const parsed = JSON.parse(product.url_gambar);
      if (Array.isArray(parsed) && parsed.length > 0) {
        displayImage = parsed[0];
      }
    } catch {
      // It's a plain string, keep it
    }
  }

  const isNew = product.kondisi.toLowerCase().includes("baru");

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
      {/* Product Image Box */}
      <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden flex items-center justify-center">
        {displayImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img 
            src={displayImage} 
            alt={product.nama_barang} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-slate-300 gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 sm:h-16 sm:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-[10px] font-medium text-slate-400">Tidak ada foto</span>
          </div>
        )}

        {/* Condition Badge */}
        <div className="absolute top-2.5 left-2.5 z-10">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] sm:text-xs font-bold shadow-2xs backdrop-blur-md ${
            isNew 
              ? "bg-emerald-500/90 text-white" 
              : "bg-amber-500/90 text-white"
          }`}>
            {product.kondisi}
          </span>
        </div>

        {/* Category Pill */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          <span className="inline-flex items-center bg-slate-900/75 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-md">
            {product.kategori}
          </span>
        </div>
      </div>
      
      {/* Product Content Details */}
      <div className="p-3.5 sm:p-5 flex flex-col flex-1">
        <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-1.5 line-clamp-2 leading-snug group-hover:text-[#1877F2] transition-colors break-words">
          {product.nama_barang}
        </h3>

        <p className="text-base sm:text-lg font-black text-slate-900 mb-3">
          Rp {Number(product.harga).toLocaleString('id-ID')}
        </p>
        
        <div className="mt-auto space-y-2.5 pt-2 border-t border-slate-100">
          {/* Location */}
          <div className="flex items-center text-[11px] sm:text-xs text-slate-500 font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{product.kecamatan}, {product.kota_kabupaten}</span>
          </div>

          {/* Seller */}
          {product.pengguna && (
            <div className="flex items-center text-[11px] sm:text-xs text-slate-500 font-medium">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 mr-1 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="truncate">{product.pengguna.nama_lengkap}</span>
            </div>
          )}
          
          {/* Action Buttons */}
          {isEditable ? (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link 
                href={`/product/${product.id}/edit`} 
                className="block w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-center font-semibold py-1.5 sm:py-2 rounded-xl transition-all text-xs"
              >
                Edit
              </Link>
              <form action={deleteProduct.bind(null, product.id)} className="block w-full">
                <ConfirmButton 
                  confirmMessage="Yakin ingin menghapus produk ini?" 
                  className="w-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 text-center font-semibold py-1.5 sm:py-2 rounded-xl transition-all text-xs"
                >
                  Hapus
                </ConfirmButton>
              </form>
              <Link 
                href={`/product/${product.id}`} 
                className="col-span-2 block w-full bg-[#1877F2] hover:bg-blue-700 text-white text-center font-semibold py-2 rounded-xl transition-all text-xs shadow-2xs"
              >
                Lihat Detail
              </Link>
            </div>
          ) : (
            <Link 
              href={`/product/${product.id}`} 
              className="mt-2 block w-full bg-[#1877F2] hover:bg-blue-700 text-white text-center font-semibold py-2 rounded-xl transition-all text-xs sm:text-sm shadow-2xs"
            >
              Lihat Detail
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
