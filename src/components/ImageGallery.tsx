"use client";

import { useRef } from "react";

export default function ImageGallery({ images, productName, kondisi }: { images: string[], productName: string, kondisi: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -scrollRef.current.clientWidth, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollRef.current.clientWidth, behavior: "smooth" });
    }
  };

  if (images.length === 0) {
    return (
      <div className="bg-slate-100 aspect-square md:aspect-auto md:h-full relative flex items-center justify-center p-8 overflow-hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-32 w-32 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-700 uppercase tracking-wider shadow-sm z-10">
          {kondisi}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-100 aspect-square md:aspect-auto md:h-full relative flex flex-col p-4 md:p-8 overflow-hidden group">
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-4 w-full h-full items-center" 
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-full h-full flex items-center justify-center snap-center relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img} alt={`${productName} - ${i+1}`} className="max-w-full max-h-[400px] md:max-h-full object-contain rounded-xl shadow-sm" />
            {images.length > 1 && (
              <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 bg-black/50 text-white text-xs font-bold px-2 py-1 rounded-lg backdrop-blur-sm">
                {i + 1} / {images.length}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {images.length > 1 && (
        <>
          <button 
            onClick={scrollLeft}
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white text-slate-800 rounded-full items-center justify-center shadow-md backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button 
            onClick={scrollRight}
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white text-slate-800 rounded-full items-center justify-center shadow-md backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}

      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-700 uppercase tracking-wider shadow-sm z-10">
        {kondisi}
      </div>
    </div>
  );
}
