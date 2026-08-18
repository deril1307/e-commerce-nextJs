"use client";

import { useState } from "react";
import Link from "next/link";
import { formatChatSidebarTime } from "@/lib/time";
import { getAvatarGradient, getInitials } from "@/lib/avatar";

interface ConversationItem {
  user: {
    id: number;
    nama_lengkap: string;
    nama_pengguna?: string;
  };
  lastMessage: {
    id: number;
    pengirim_id: number;
    penerima_id: number;
    isi_pesan: string;
    sudah_dibaca: boolean;
    dibuat_pada: string | Date;
  };
  unreadCount: number;
}

interface ChatSidebarProps {
  conversations: ConversationItem[];
  currentUserId: number;
  activeUserId?: number;
  className?: string;
}

export default function ChatSidebar({
  conversations,
  currentUserId,
  activeUserId,
  className = "",
}: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = conversations.filter((conv) => {
    if (!searchQuery.trim()) return true;
    const nameMatch = conv.user.nama_lengkap.toLowerCase().includes(searchQuery.toLowerCase());
    const msgMatch = conv.lastMessage.isi_pesan.toLowerCase().includes(searchQuery.toLowerCase());
    return nameMatch || msgMatch;
  });

  return (
    <aside className={`flex flex-col h-full bg-white border-r border-slate-200/80 ${className}`}>
      {/* Header & Search */}
      <div className="p-4 border-b border-slate-100 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            Pesan
            {conversations.some(c => c.unreadCount > 0) && (
              <span className="w-2 h-2 rounded-full bg-[#1877F2]" />
            )}
          </h1>
        </div>

        {/* Search Input */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pesan..."
            className="w-full pl-9 pr-8 py-2 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 placeholder:text-slate-400 rounded-xl border border-transparent focus:border-slate-200 focus:outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-50 pb-20 md:pb-0">
        {filteredConversations.length === 0 ? (
          <div className="p-8 text-center text-slate-400 flex flex-col items-center justify-center h-48">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2 stroke-1 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="text-xs font-medium text-slate-500">
              {searchQuery ? "Pesan tidak ditemukan" : "Belum ada obrolan"}
            </p>
          </div>
        ) : (
          filteredConversations.map((conv) => {
            const isSelected = activeUserId === conv.user.id;
            const hasUnread = conv.unreadCount > 0;
            const gradient = getAvatarGradient(conv.user.id);
            const initials = getInitials(conv.user.nama_lengkap);
            const isMe = conv.lastMessage.pengirim_id === currentUserId;

            return (
              <Link
                key={conv.user.id}
                href={`/chat/${conv.user.id}`}
                className={`flex items-center gap-3.5 px-4 py-3.5 transition-all relative ${
                  isSelected
                    ? "bg-blue-50/70 border-r-2 border-[#1877F2]"
                    : hasUnread
                    ? "bg-slate-50/70 hover:bg-slate-100/60"
                    : "hover:bg-slate-50/80"
                }`}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradient} text-white flex items-center justify-center font-bold text-sm shadow-xs`}
                  >
                    {initials}
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h2
                      className={`text-sm truncate ${
                        hasUnread ? "font-bold text-slate-900" : isSelected ? "font-bold text-[#1877F2]" : "font-semibold text-slate-800"
                      }`}
                    >
                      {conv.user.nama_lengkap}
                    </h2>
                    <span
                      className={`text-[11px] whitespace-nowrap ml-2 ${
                        hasUnread ? "text-[#1877F2] font-semibold" : "text-slate-400 font-normal"
                      }`}
                    >
                      {formatChatSidebarTime(conv.lastMessage.dibuat_pada)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`text-xs truncate ${
                        hasUnread
                          ? "text-slate-900 font-semibold"
                          : "text-slate-500 font-normal"
                      }`}
                    >
                      {isMe && <span className="text-slate-400">Anda: </span>}
                      {conv.lastMessage.isi_pesan}
                    </p>

                    {hasUnread && (
                      <span className="flex-shrink-0 bg-[#1877F2] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center shadow-xs">
                        {conv.unreadCount > 9 ? "9+" : conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </aside>
  );
}
