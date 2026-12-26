import { MessageSquare, SquarePen } from "lucide-react";

export default function EmptyConversation({ onNewChat }) {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-[#0F1522] px-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.08] bg-indigo-500/10 text-indigo-400">
        <MessageSquare size={28} />
      </div>
      <h2 className="mt-5 font-heading text-xl font-bold text-slate-50">
        Your developer inbox
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
        Select an existing conversation on the left, or start a new direct message with any developer on DevConnect.
      </p>
      {onNewChat && (
        <button
          type="button"
          onClick={onNewChat}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <SquarePen size={16} />
          Start a conversation
        </button>
      )}
    </div>
  );
}
