"use client";

import React, { useState, useRef, useEffect, useTransition } from "react";
import Link from "next/link";
import { timeSince } from "@/lib/time";
import { markAllNotificationsAsRead, markNotificationAsRead, deleteNotification, deleteAllNotifications } from "@/app/actions/notification";

export default function NotificationDropdown({
  notifications,
  unreadCount,
}: {
  notifications: any[];
  unreadCount: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`text-slate-500 hover:text-[#1877F2] p-2 rounded-full transition-colors relative ${isOpen ? 'bg-blue-50 text-[#1877F2]' : 'hover:bg-blue-50'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {/* Red dot for notification indicator */}
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm border-2 border-white">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 origin-top-right animate-in fade-in zoom-in duration-200">
          <div className="p-4 border-b border-slate-100 flex flex-col gap-2 bg-slate-50">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800">Notifikasi</h3>
              {unreadCount > 0 && (
                <span className="text-xs font-bold text-[#1877F2] bg-blue-100 px-2 py-1 rounded-full">{unreadCount} Baru</span>
              )}
            </div>
            {notifications.length > 0 && (
              <div className="flex items-center justify-between mt-1">
                <button 
                  onClick={() => startTransition(() => { markAllNotificationsAsRead(); })}
                  disabled={isPending || unreadCount === 0}
                  className="text-xs font-medium text-[#1877F2] hover:underline disabled:opacity-50"
                >
                  Baca Semua
                </button>
                <button 
                  onClick={() => {
                    if (window.confirm("Hapus semua notifikasi?")) {
                      startTransition(() => { deleteAllNotifications(); });
                    }
                  }}
                  disabled={isPending}
                  className="text-xs font-medium text-red-500 hover:underline disabled:opacity-50"
                >
                  Hapus Semua
                </button>
              </div>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto relative">
            {isPending && (
              <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-10">
                <div className="w-5 h-5 border-2 border-[#1877F2] border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                <p className="text-sm font-medium">Belum ada notifikasi baru</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {notifications.map((notif) => (
                  <div key={notif.id} className={`flex relative group ${!notif.sudah_dibaca ? 'bg-blue-50/30' : 'bg-white'}`}>
                    <Link 
                      href={notif.tautan || "#"} 
                      className={`block p-4 flex-1 hover:bg-slate-50 transition-colors`}
                      onClick={() => {
                        setIsOpen(false);
                        if (!notif.sudah_dibaca) {
                          startTransition(() => { markNotificationAsRead(notif.id); });
                        }
                      }}
                    >
                      <p className={`text-sm pr-6 ${!notif.sudah_dibaca ? 'font-bold text-slate-800' : 'font-medium text-slate-600'}`}>
                        {notif.isi}
                      </p>
                      <p className={`text-xs mt-1 ${!notif.sudah_dibaca ? 'text-[#1877F2] font-semibold' : 'text-slate-400 font-medium'}`}>
                        {timeSince(notif.dibuat_pada)}
                      </p>
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        startTransition(() => { deleteNotification(notif.id); });
                      }}
                      className="absolute right-3 top-4 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                      title="Hapus"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
