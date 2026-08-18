"use client";

import { useEffect } from "react";
import { markChatAsRead } from "@/app/actions/notification";

export default function MarkChatAsRead({ userId }: { userId: number }) {
  useEffect(() => {
    markChatAsRead(userId);
  }, [userId]);

  return null;
}
