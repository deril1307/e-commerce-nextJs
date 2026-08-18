import { getConversations } from "@/app/actions/chat";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import ChatSidebar from "@/components/chat/ChatSidebar";
import ChatEmptyState from "@/components/chat/ChatEmptyState";

export default async function ChatPage() {
  const session = await getSession();

  if (!session || !session.userId) {
    redirect("/login");
  }

  const conversations = await getConversations();

  return (
    <div className="flex-1 flex h-full max-w-7xl w-full mx-auto md:border-x md:border-slate-200/80 bg-white overflow-hidden shadow-xs">
      {/* Sidebar - full width on mobile, fixed width on desktop */}
      <div className="w-full md:w-80 lg:w-96 flex-shrink-0 h-full">
        <ChatSidebar
          conversations={conversations}
          currentUserId={session.userId}
        />
      </div>

      {/* Empty State on Desktop */}
      <ChatEmptyState />
    </div>
  );
}
