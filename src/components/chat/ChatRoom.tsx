"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendMessage } from "@/app/actions/chat";
import { markChatAsRead } from "@/app/actions/notification";
import { formatChatTime, formatChatDateHeader, isSameDay } from "@/lib/time";
import { getAvatarGradient, getInitials } from "@/lib/avatar";

interface Message {
  id: number | string;
  pengirim_id: number;
  penerima_id: number;
  isi_pesan: string;
  sudah_dibaca: boolean;
  dibuat_pada: string | Date;
}

interface ChatRoomProps {
  otherUser: {
    id: number;
    nama_lengkap: string;
    no_whatsapp?: string | null;
  };
  messages: Message[];
  currentUserId: number;
}

export default function ChatRoom({
  otherUser,
  messages: initialMessages,
  currentUserId,
}: ChatRoomProps) {
  const router = useRouter();
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [, startTransition] = useTransition();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isFirstLoad = useRef(true);

  // Sync state when props change
  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  // Mark as read on mount and when new messages arrive
  useEffect(() => {
    markChatAsRead(otherUser.id);
  }, [otherUser.id, initialMessages.length]);

  // Scroll to bottom smoothly
  const scrollToBottom = (smooth = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "end",
      });
    }
  };

  useEffect(() => {
    if (isFirstLoad.current) {
      scrollToBottom(false);
      isFirstLoad.current = false;
    } else {
      scrollToBottom(true);
    }
  }, [messages]);

  // Polling for new messages in background
  useEffect(() => {
    const interval = setInterval(() => {
      startTransition(() => {
        router.refresh();
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [router]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const text = inputText.trim();
    if (!text) return;

    // Optimistic message
    const tempId = "temp-" + Date.now();
    const optimisticMsg: Message = {
      id: tempId,
      pengirim_id: currentUserId,
      penerima_id: otherUser.id,
      isi_pesan: text,
      sudah_dibaca: false,
      dibuat_pada: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, optimisticMsg]);
    setInputText("");

    const formData = new FormData();
    formData.append("penerima_id", otherUser.id.toString());
    formData.append("isi_pesan", text);

    try {
      await sendMessage(formData);
      startTransition(() => {
        router.refresh();
      });
    } catch (err) {
      console.error("Gagal mengirim pesan:", err);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const gradient = getAvatarGradient(otherUser.id);
  const initials = getInitials(otherUser.nama_lengkap);

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 relative overflow-hidden">
      {/* Header */}
      <div className="h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 flex items-center justify-between sticky top-0 z-20 shadow-2xs">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/chat"
            className="md:hidden p-2 -ml-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors"
            title="Kembali"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>

          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div
              className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradient} text-white flex items-center justify-center font-bold text-sm shadow-xs`}
            >
              {initials}
            </div>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full" />
          </div>

          <div className="min-w-0">
            <h2 className="font-bold text-sm text-slate-900 truncate leading-tight">
              {otherUser.nama_lengkap}
            </h2>
            <p className="text-[11px] text-emerald-600 font-medium leading-none mt-0.5">
              Online
            </p>
          </div>
        </div>

        {/* WhatsApp Link if available */}
        {otherUser.no_whatsapp && (
          <a
            href={`https://wa.me/${otherUser.no_whatsapp.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 hover:bg-emerald-50 p-2 rounded-full transition-colors flex items-center gap-1.5 text-xs font-semibold"
            title="Hubungi via WhatsApp"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        )}
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 select-none">
            <div className="w-12 h-12 rounded-full bg-white border border-slate-200/70 flex items-center justify-center text-slate-400 mb-2 shadow-2xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Mulai percakapan dengan {otherUser.nama_lengkap}
            </p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.pengirim_id === currentUserId;
            const prevMsg = index > 0 ? messages[index - 1] : null;
            const showDateHeader = !prevMsg || !isSameDay(prevMsg.dibuat_pada, msg.dibuat_pada);

            return (
              <div key={msg.id} className="space-y-3">
                {/* Date separator pill */}
                {showDateHeader && (
                  <div className="flex justify-center my-3 select-none">
                    <span className="bg-slate-200/70 text-slate-600 text-[10px] font-semibold px-3 py-0.5 rounded-full shadow-2xs backdrop-blur-xs">
                      {formatChatDateHeader(msg.dibuat_pada)}
                    </span>
                  </div>
                )}

                {/* Message Bubble */}
                <div className={`flex ${isMe ? "justify-end" : "justify-start"} items-end gap-1.5 group`}>
                  <div
                    className={`relative px-3.5 py-2 max-w-[85%] sm:max-w-[75%] md:max-w-[65%] text-[14px] leading-relaxed transition-all shadow-xs ${
                      isMe
                        ? "bg-gradient-to-r from-blue-600 to-[#1877F2] text-white rounded-2xl rounded-tr-xs"
                        : "bg-white text-slate-800 border border-slate-200/80 rounded-2xl rounded-tl-xs"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{msg.isi_pesan}</p>
                    
                    <div
                      className={`flex items-center justify-end gap-1 mt-1 text-[10px] select-none font-medium ${
                        isMe ? "text-blue-100/90" : "text-slate-400"
                      }`}
                    >
                      <span>{formatChatTime(msg.dibuat_pada)}</span>

                      {/* Read status checkmarks for sender */}
                      {isMe && (
                        <span title={msg.sudah_dibaca ? "Dibaca" : "Terkirim"}>
                          {msg.sudah_dibaca ? (
                            // Double blue checkmark (read)
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-sky-200" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            // Single checkmark (sent)
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-blue-200/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} className="h-1" />
      </div>

      {/* Input Bar */}
      <div className="bg-white/95 backdrop-blur-md border-t border-slate-200/80 p-3 sticky bottom-0 z-20">
        <form onSubmit={handleSend} className="flex items-center gap-2 max-w-4xl mx-auto">
          <div className="flex-1 bg-slate-100/90 hover:bg-slate-100 focus-within:bg-white focus-within:ring-2 focus-within:ring-[#1877F2]/20 border border-slate-200/80 rounded-full px-4 py-2 flex items-center transition-all">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ketik pesan..."
              autoComplete="off"
              className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={!inputText.trim()}
            className="w-10 h-10 rounded-full bg-[#1877F2] hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-[#1877F2] text-white flex items-center justify-center transition-all flex-shrink-0 shadow-xs active:scale-95 cursor-pointer disabled:cursor-not-allowed"
            title="Kirim pesan"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 translate-x-0.5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
