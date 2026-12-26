import { SearchX } from "lucide-react";

export default function NoSearchResults() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0F1522] px-8 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-slate-400">
        <SearchX size={24} />
      </div>

      <h2 className="mt-4 font-heading text-lg font-bold text-slate-100">
        No posts found
      </h2>

      <p className="mt-1.5 max-w-sm text-sm leading-6 text-slate-400">
        Try a different keyword or filter, or publish the first post to start the conversation.
      </p>
    </div>
  );
}
