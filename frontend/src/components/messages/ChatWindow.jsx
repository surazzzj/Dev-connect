import { useState, useRef, useEffect } from "react";
import { ArrowLeft, MoreVertical, User, Trash2 } from "lucide-react";

import Avatar from "../ui/Avatar";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

export default function ChatWindow({
  conversation,
  messages,
  currentUserId,
  loading,
  sending,
  onSend,
  onDeleteMessage,
  onDeleteConversation,
  onViewProfile,
  onBack,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const participant = conversation.participant || {};

  useEffect(() => {
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <section className="flex h-full min-h-0 min-w-0 flex-col bg-[#0F1522]">
      {/* Header */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0C111D]/90 px-4 py-3.5 backdrop-blur-xl sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to conversations"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-300 transition hover:bg-white/[0.08] lg:hidden"
          >
            <ArrowLeft size={17} />
          </button>

          <button
            type="button"
            onClick={() => onViewProfile?.(participant)}
            className="flex min-w-0 items-center gap-3 text-left transition hover:opacity-85"
          >
            <Avatar
              src={participant.profileImage}
              name={participant.fullName || "Developer"}
              size="md"
            />
            <div className="min-w-0">
              <h2 className="truncate font-heading text-sm font-bold text-slate-50 sm:text-base">
                {participant.fullName || "Developer"}
              </h2>
              <p className="truncate text-xs text-slate-400">
                {participant.role || "Software Developer"}
                {participant.username ? ` · @${participant.username}` : ""}
              </p>
            </div>
          </button>
        </div>

        <div className="relative flex shrink-0 items-center gap-2" ref={menuRef}>
          <button
            type="button"
            onClick={() => onViewProfile?.(participant)}
            className="hidden items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white sm:flex"
          >
            <User size={14} /> Profile
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Conversation options"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-11 z-40 w-48 overflow-hidden rounded-xl border border-white/[0.1] bg-[#141B2D] p-1.5 shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onViewProfile?.(participant);
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/[0.06]"
              >
                <User size={14} /> View profile
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDeleteConversation?.(conversation.id);
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-red-300 transition hover:bg-red-500/10"
              >
                <Trash2 size={14} /> Delete conversation
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Messages */}
      <div className="min-h-0 flex-1 overflow-hidden">
        <ChatMessages
          messages={messages}
          participant={participant}
          currentUserId={currentUserId}
          loading={loading}
          onDeleteMessage={onDeleteMessage}
        />
      </div>

      {/* Input */}
      <ChatInput onSend={onSend} sending={sending} />
    </section>
  );
}
