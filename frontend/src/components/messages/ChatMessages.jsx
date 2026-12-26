import { useEffect, useRef } from "react";
import { MessageSquare } from "lucide-react";

import MessageBubble from "./MessageBubble";
import Avatar from "../ui/Avatar";

export default function ChatMessages({
  messages,
  participant,
  currentUserId,
  loading,
  onDeleteMessage,
}) {
  const bottomRef = useRef(null);
  const prevCountRef = useRef(0);

  useEffect(() => {
    if (messages.length !== prevCountRef.current) {
      bottomRef.current?.scrollIntoView({ behavior: prevCountRef.current === 0 ? "auto" : "smooth" });
      prevCountRef.current = messages.length;
    }
  }, [messages]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500/20 border-t-indigo-500" />
      </div>
    );
  }

  if (!messages || messages.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-6 text-center">
        <Avatar
          src={participant?.profileImage}
          name={participant?.fullName || "Developer"}
          size="xl"
        />
        <h3 className="mt-4 font-heading text-lg font-bold text-slate-100">
          {participant?.fullName || "Developer"}
        </h3>
        <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
          {participant?.role || "Software Developer"}
          {participant?.location ? ` · ${participant.location}` : ""}
        </p>
        <div className="mt-5 flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs text-slate-400">
          <MessageSquare size={14} className="text-indigo-400" />
          Say hello to start the conversation
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto px-4 py-5 sm:px-6">
      <div className="flex min-h-full flex-col justify-end gap-3">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isMine={currentUserId != null && message.senderId === currentUserId}
            onDelete={onDeleteMessage}
          />
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
