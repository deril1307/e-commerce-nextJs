export default function ChatEmptyState() {
  return (
    <div className="flex-1 hidden md:flex flex-col items-center justify-center bg-slate-50/50 p-8 text-center select-none">
      <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-center mb-4 text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <h3 className="text-base font-bold text-slate-700 mb-1">Pilih Pesan</h3>
      <p className="text-xs text-slate-400 max-w-xs">
        Pilih salah satu kontak di sebelah kiri untuk mulai mengobrol.
      </p>
    </div>
  );
}
