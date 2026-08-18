import { getConversations, getMessages } from "@/app/actions/chat";
import { getSession } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
import { notFound, redirect } from "next/navigation";
import ChatSidebar from "@/components/chat/ChatSidebar";
import ChatRoom from "@/components/chat/ChatRoom";

const prisma = new PrismaClient();

export default async function ChatRoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = await params;
  const otherUserId = parseInt(resolvedParams.id);

  if (isNaN(otherUserId)) {
    notFound();
  }

  const session = await getSession();
  if (!session || !session.userId) {
    redirect("/login");
  }

  if (otherUserId === session.userId) {
    redirect("/chat");
  }

  const otherUser = await prisma.pengguna.findUnique({
    where: { id: otherUserId },
    select: { id: true, nama_lengkap: true, no_whatsapp: true },
  });

  if (!otherUser) {
    notFound();
  }

  const [conversations, messages] = await Promise.all([
    getConversations(),
    getMessages(otherUserId),
  ]);

  return (
    <div className="flex-1 flex h-full max-w-7xl w-full mx-auto md:border-x md:border-slate-200/80 bg-white overflow-hidden shadow-xs">
      {/* Sidebar - hidden on mobile, visible on desktop */}
      <div className="hidden md:block md:w-80 lg:w-96 flex-shrink-0 h-full">
        <ChatSidebar
          conversations={conversations}
          currentUserId={session.userId}
          activeUserId={otherUserId}
        />
      </div>

      {/* Active Chat Room */}
      <ChatRoom
        otherUser={otherUser}
        messages={messages}
        currentUserId={session.userId}
      />
    </div>
  );
}
