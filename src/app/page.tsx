import { getProducts } from "@/app/actions/product";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import ProductCard from "@/components/ProductCard";
import SortSelect from "@/components/SortSelect";

const CATEGORIES = [
  { id: "", name: "Semua Gadget", icon: "✨" },
  { id: "Android", name: "Android", icon: "🤖" },
  { id: "iPhone", name: "iPhone / iOS", icon: "🍎" },
  { id: "Tablet", name: "Tablet & iPad", icon: "📱" },
  { id: "Laptop", name: "Laptop & PC", icon: "💻" },
  { id: "Smartwatch", name: "Smartwatch", icon: "⌚" },
  { id: "Aksesoris", name: "Aksesoris", icon: "🎧" },
  { id: "Lainnya", name: "Lainnya", icon: "📦" },
];

const POPULAR_SEARCHES = ["iPhone 15", "Samsung Galaxy", "iPad Pro", "MacBook", "Xiaomi", "TWS"];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams;
  const search = typeof resolvedParams.search === 'string' ? resolvedParams.search : undefined;
  const category = typeof resolvedParams.category === 'string' ? resolvedParams.category : undefined;
  const sort = typeof resolvedParams.sort === 'string' ? resolvedParams.sort : undefined;
  
  const products = await getProducts(search, category, sort);
  const session = await getSession();

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 mb-24 md:mb-12">
      {/* ================= HERO BANNER SECTION ================= */}
      <div className="bg-gradient-to-br from-[#1877F2] via-blue-600 to-indigo-700 rounded-3xl p-6 sm:p-10 md:p-12 text-white shadow-md relative overflow-hidden">
        {/* Background decorative glows */}
        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4 sm:space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Platform Jual Beli Gadget Terpercaya #1
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Temukan Gadget Impianmu dengan Harga Terbaik
          </h1>
          
          <p className="text-blue-100 text-xs sm:text-base max-w-xl mx-auto leading-relaxed">
            Beli dan jual smartphone, tablet, laptop, dan aksesori baru maupun bekas dengan aman dan mudah.
          </p>
          
          {/* Main Search Bar */}
          <form action="/" method="GET" className="max-w-xl mx-auto relative flex items-center bg-white rounded-2xl sm:rounded-full p-1.5 shadow-lg border border-white/40">
            <div className="pl-3.5 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              name="search"
              defaultValue={search}
              placeholder="Cari iPhone 15, Samsung S24, Tablet..." 
              className="w-full py-2.5 sm:py-3 px-3 text-slate-800 bg-transparent text-sm focus:outline-none placeholder:text-slate-400"
            />
            {category && <input type="hidden" name="category" value={category} />}
            {sort && <input type="hidden" name="sort" value={sort} />}
            <button 
              type="submit" 
              className="flex-shrink-0 bg-[#1877F2] hover:bg-blue-700 text-white font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl sm:rounded-full transition-all text-xs sm:text-sm shadow-xs cursor-pointer"
            >
              Cari
            </button>
          </form>

          {/* Quick Popular Searches */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs pt-1 text-blue-100">
            <span className="font-semibold text-white/90">Pencarian Populer:</span>
            {POPULAR_SEARCHES.map((term) => (
              <Link
                key={term}
                href={`/?search=${encodeURIComponent(term)}`}
                className="bg-white/15 hover:bg-white/25 text-white px-2.5 py-0.5 rounded-full transition-colors backdrop-blur-xs"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ================= CATEGORIES HORIZONTAL BAR ================= */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-800 text-base sm:text-lg flex items-center gap-2">
            <span>Kategori Gadget</span>
          </h2>
          {category && (
            <Link 
              href={`/?${new URLSearchParams({ ...(search ? { search } : {}), ...(sort ? { sort } : {}) }).toString()}`}
              className="text-xs font-semibold text-[#1877F2] hover:underline"
            >
              Reset Kategori
            </Link>
          )}
        </div>

        {/* Scrollable Category Carousel */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = (!category && cat.id === "") || category === cat.id;
            const queryParams: any = { ...(search ? { search } : {}), ...(sort ? { sort } : {}) };
            if (cat.id) queryParams.category = cat.id;

            return (
              <Link
                key={cat.name}
                href={`/?${new URLSearchParams(queryParams).toString()}`}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                  isActive
                    ? "bg-[#1877F2] text-white shadow-xs scale-[1.02]"
                    : "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/80 hover:border-slate-300"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ================= MAIN CONTENT: SIDEBAR + PRODUCT GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8 items-start">
        {/* Sidebar Filters (Desktop & Tablet) */}
        <div className="hidden lg:block lg:col-span-1 space-y-6 bg-white p-6 rounded-3xl shadow-xs border border-slate-200/80 sticky top-24">
          <div>
            <h3 className="font-bold mb-3 text-slate-800 uppercase tracking-wider text-xs flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#1877F2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Pilih Kategori
            </h3>
            <div className="space-y-1">
              {CATEGORIES.map((cat) => {
                const isActive = (!category && cat.id === "") || category === cat.id;
                const queryParams: any = { ...(search ? { search } : {}), ...(sort ? { sort } : {}) };
                if (cat.id) queryParams.category = cat.id;

                return (
                  <Link
                    key={cat.name}
                    href={`/?${new URLSearchParams(queryParams).toString()}`}
                    className={`flex items-center justify-between px-3.5 py-2 rounded-xl transition-all text-xs font-semibold ${
                      isActive
                        ? "bg-blue-50 text-[#1877F2]"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      <span>{cat.name}</span>
                    </span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1877F2]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
          
          {/* Sorting Box */}
          <div className="pt-5 border-t border-slate-100">
            <h3 className="font-bold mb-3 text-slate-800 uppercase tracking-wider text-xs flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#1877F2]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Urutan Produk
            </h3>
            <SortSelect 
              defaultValue={sort || "newest"} 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 transition-all cursor-pointer"
            />
          </div>

          {/* Quick CTA to sell */}
          <div className="pt-5 border-t border-slate-100 bg-gradient-to-br from-blue-50 to-indigo-50/50 p-4 rounded-2xl text-center space-y-2">
            <p className="font-bold text-slate-800 text-xs">Punya Gadget Nganggur?</p>
            <p className="text-[11px] text-slate-500">Jual sekarang dan dapatkan pembeli dalam hitungan jam!</p>
            <Link 
              href="/sell" 
              className="inline-block bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-1.5 px-4 rounded-xl text-xs transition-all shadow-xs"
            >
              + Jual Barang
            </Link>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-5">
          {/* Header row: title, counter, and mobile sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="space-y-0.5">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                {search 
                  ? `Hasil Pencarian "${search}"` 
                  : category 
                    ? `Kategori: ${category}` 
                    : 'Rekomendasi Gadget Terbaru'}
              </h2>
              <p className="text-xs text-slate-500">
                Menampilkan <strong className="text-slate-800 font-bold">{products.length}</strong> produk tersedia
              </p>
            </div>

            {/* Mobile / Tablet Sorting Component */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium hidden sm:inline">Urutkan:</span>
              <SortSelect defaultValue={sort || "newest"} />
            </div>
          </div>

          {/* Grid Products */}
          {products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 bg-white rounded-3xl border border-dashed border-slate-200 shadow-xs space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-blue-50 text-[#1877F2] flex items-center justify-center mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-slate-800">Tidak Ada Produk yang Ditemukan</h3>
                <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto">
                  {search ? `Tidak ada barang yang cocok dengan kata kunci "${search}".` : "Belum ada produk pada kategori ini."} Coba kata kunci lain atau reset filter.
                </p>
              </div>
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-xl text-xs transition-all shadow-xs"
              >
                Reset Filter Pencarian
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
