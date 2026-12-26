import { useState, useMemo } from "react";
import { Search, X, MessageSquare } from "lucide-react";
import Avatar from "../ui/Avatar";

export default function NewChatModal({ open, users = [], onClose, onSelect }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const kw = query.trim().toLowerCase();
    if (!kw) return users;
    return users.filter(
      (u) =>
        (u.fullName || "").toLowerCase().includes(kw) ||
        (u.username || "").toLowerCase().includes(kw) ||
        (u.role || "").toLowerCase().includes(kw)
    );
  }, [users, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0F1522] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <h2 className="font-heading text-lg font-bold text-slate-50">
            New message
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="border-b border-white/[0.08] p-4">
          <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 focus-within:border-indigo-500/50">
            <Search size={15} className="text-slate-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search developers by name or role..."
              className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">
              No developers found.
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((dev) => (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => onSelect?.(dev)}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:bg-white/[0.05]"
                >
                  <Avatar src={dev.profileImage} name={dev.fullName} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-100">
                      {dev.fullName}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      {dev.role || "Software Developer"}
                      {dev.username ? ` · @${dev.username}` : ""}
                    </p>
                  </div>
                  <MessageSquare size={15} className="shrink-0 text-indigo-400" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
