"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function SortSelect({ 
  defaultValue = "newest", 
  className 
}: { 
  defaultValue?: string; 
  className?: string; 
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", e.target.value);
    router.push(`/?${params.toString()}`);
  };

  return (
    <select
      defaultValue={defaultValue}
      onChange={handleChange}
      className={
        className ||
        "bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/40 cursor-pointer transition-all"
      }
    >
      <option value="newest">Terbaru</option>
      <option value="price_asc">Harga Terendah</option>
      <option value="price_desc">Harga Tertinggi</option>
    </select>
  );
}
