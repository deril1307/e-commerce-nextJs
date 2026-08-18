import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getUnreadChatsCount } from "@/app/actions/notification";

export default async function MobileBottomNav() {
  const session = await getSession();
  const unreadChats = session ? await getUnreadChatsCount() : 0;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-50 px-2 py-2 flex items-center justify-around">
      <Link href="/" className="flex flex-col items-center gap-1 p-2 text-slate-500 hover:text-[#1877F2]">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span className="text-[10px] font-medium">Beranda</span>
      </Link>

      <Link href="/forum" className="flex flex-col items-center gap-1 p-2 text-slate-500 hover:text-[#1877F2]">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
        </svg>
        <span className="text-[10px] font-medium">Forum</span>
      </Link>

      <Link href="/sell" className="flex flex-col items-center gap-1 p-2 text-slate-500 hover:text-[#1877F2]">
        <div className="bg-[#1877F2] text-white p-3 rounded-full -mt-6 shadow-lg shadow-blue-500/30 border-4 border-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <span className="text-[10px] font-medium">Jual</span>
      </Link>

      <Link href="/chat" className="flex flex-col items-center gap-1 p-2 text-slate-500 hover:text-[#1877F2] relative">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        {unreadChats > 0 && (
          <span className="absolute top-1 right-2 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm border-2 border-white">
            {unreadChats > 9 ? '9+' : unreadChats}
          </span>
        )}
        <span className="text-[10px] font-medium">Pesan</span>
      </Link>

      <Link href={session ? "/profile" : "/login"} className="flex flex-col items-center gap-1 p-2 text-slate-500 hover:text-[#1877F2]">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span className="text-[10px] font-medium">{session ? "Profil" : "Masuk"}</span>
      </Link>
    </nav>
  );
}
