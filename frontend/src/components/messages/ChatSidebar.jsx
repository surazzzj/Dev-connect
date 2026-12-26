import { Search, SquarePen, X, AlertCircle, RefreshCw, MessageSquare } from "lucide-react";
import ChatItem from "./ChatItem";

export default function ChatSidebar({
  conversations,
  search,
  setSearch,
  selectedId,
  loading,
  error,
  currentUserId,
  onSelect,
  onNewChat,
  onRetry,
}) {
  return (
    <aside className="flex h-full flex-col border-r border-white/[0.08] bg-[#0C111D]">
      {/* Header */}
      <div className="border-b border-white/[0.08] p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="font-heading text-xl font-bold tracking-tight text-slate-50">
              Messages
            </h1>
            <p className="mt-0.5 text-xs text-slate-400">
              {conversations.length}{" "}
              {conversations.length === 1 ? "conversation" : "conversations"}
            </p>
          </div>

          <button
            type="button"
            onClick={onNewChat}
            title="New message"
            aria-label="Start new conversation"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-300 transition hover:bg-indigo-500/25 hover:text-white"
          >
            <SquarePen size={16} />
          </button>
        </div>

        {/* Search */}
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition focus-within:border-indigo-500/50 focus-within:bg-white/[0.05]">
          <Search size={15} className="shrink-0 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="text-slate-500 hover:text-slate-200"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2.5">
        {loading ? (
          <div className="space-y-2 p-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl p-2.5">
                <div className="h-11 w-11 shrink-0 animate-pulse rounded-full bg-white/[0.06]" />
                <div className="flex-1 space-y-2">
                  <div className="h-3.5 w-2/3 animate-pulse rounded bg-white/[0.06]" />
                  <div className="h-3 w-full animate-pulse rounded bg-white/[0.04]" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <AlertCircle size={28} className="text-red-400" />
            <p className="mt-3 text-sm font-medium text-slate-200">Could not load chats</p>
            <p className="mt-1 text-xs text-slate-400">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/15"
            >
              <RefreshCw size={13} /> Retry
            </button>
          </div>
        ) : conversations.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-slate-400">
              <MessageSquare size={22} />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-200">
              {search ? "No matches found" : "No conversations yet"}
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              {search
                ? "Try another name, role, or message keyword."
                : "Start a conversation with a developer in your network."}
            </p>
            {!search && (
              <button
                type="button"
                onClick={onNewChat}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-400"
              >
                <SquarePen size={14} /> New message
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            {conversations.map((conversation) => (
              <ChatItem
                key={conversation.id}
                conversation={conversation}
                active={selectedId === conversation.id}
                currentUserId={currentUserId}
                onClick={() => onSelect(conversation.id)}
              />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
