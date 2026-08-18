import Link from "next/link";
import { getSession } from "@/lib/auth";
import LogoutButton from "./LogoutButton";
import { getCart } from "@/app/actions/cart";
import { getNotifications, getUnreadChatsCount } from "@/app/actions/notification";
import NotificationDropdown from "./NotificationDropdown";

export default async function Navbar() {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-black text-[#1877F2]">
            GadgetMarket
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-bold text-slate-600 hover:text-[#1877F2] transition-colors">Beranda</Link>
          <Link href="/forum" className="text-sm font-bold text-slate-600 hover:text-[#1877F2] transition-colors">Forum</Link>
          <Link href="/sell" className="text-sm font-bold text-slate-600 hover:text-[#1877F2] transition-colors">Jual Barang</Link>
        </nav>

        <div className="flex items-center gap-4">
          {session ? (
            <div className="flex items-center gap-2 md:gap-4 border-l border-slate-200 pl-4">

              {/* Notification Bell */}
              <NavbarNotifications />

              {/* Inbox/Chat */}
              <Link href="/chat" className="hidden md:block text-slate-500 hover:text-[#1877F2] hover:bg-blue-50 p-2 rounded-full transition-colors relative" title="Pesan/Chat">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <ChatBadge />
              </Link>

              {/* Shopping Cart */}
              <Link href="/cart" className="block text-slate-500 hover:text-[#1877F2] hover:bg-blue-50 p-2 rounded-full transition-colors relative mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {/* Cart Badge */}
                <CartBadge />
              </Link>

              <Link href="/profile" className="hidden md:flex items-center gap-2 group cursor-pointer hover:bg-slate-50 p-1.5 rounded-lg transition-colors border-l border-slate-200 pl-4">
                <div className="w-8 h-8 rounded-full bg-indigo-100 text-[#1877F2] flex items-center justify-center font-bold text-sm">
                  {session.fullName ? session.fullName.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="text-sm font-bold text-slate-700 group-hover:text-[#1877F2] transition-colors">{session.username}</span>
              </Link>
              <LogoutButton variant="navbar" className="hidden md:block" />
            </div>
          ) : (
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <Link href="/login" className="text-sm font-bold text-slate-600 hover:text-[#1877F2] transition-colors px-3 py-1.5">
                Masuk
              </Link>
              <Link href="/register" className="text-sm font-bold bg-[#1877F2] text-white hover:bg-blue-700 px-4 py-1.5 rounded-md transition-colors shadow-sm">
                Daftar
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

async function CartBadge() {
  const session = await getSession();
  if (!session) return null;

  const keranjang = await getCart();
  const cartItemsCount = keranjang?.item_keranjang.reduce((acc: number, curr: any) => acc + curr.jumlah, 0) || 0;

  if (cartItemsCount === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm border-2 border-white">
      {cartItemsCount > 9 ? '9+' : cartItemsCount}
    </span>
  );
}

async function NavbarNotifications() {
  const notifications = await getNotifications();
  const unreadCount = notifications.filter(n => !n.sudah_dibaca).length;

  return <NotificationDropdown notifications={notifications} unreadCount={unreadCount} />;
}

async function ChatBadge() {
  const unreadCount = await getUnreadChatsCount();

  if (unreadCount === 0) return null;

  return (
    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm border-2 border-white">
      {unreadCount > 9 ? '9+' : unreadCount}
    </span>
  );
}
