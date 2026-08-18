"use client";

import { usePathname } from "next/navigation";

export default function ClientLayoutWrapper({ 
  children,
  footer,
}: { 
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const isChat = pathname ? pathname.startsWith("/chat") : false;
  const isChatRoom = pathname ? pathname.startsWith("/chat/") : false;

  return (
    <>
      <main
        className={
          isChat
            ? "flex-1 flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-slate-50"
            : "flex-1 container mx-auto px-4 py-8 pb-24 md:pb-8"
        }
      >
        {children}
      </main>
      {!isChatRoom && footer}
    </>
  );
}

