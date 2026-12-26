import { useState } from "react";
import { SendHorizontal } from "lucide-react";

export default function CommentInput({ onSubmit, submitting }) {
  const [text, setText] = useState("");

  async function handleSubmit() {
    if (!text.trim() || submitting) return;
    const value = text.trim();
    const ok = await onSubmit?.(value);
    if (ok !== false) {
      setText("");
    }
  }

  return (
    <div className="mt-3 flex gap-3">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
          }
        }}
        placeholder="Write a comment..."
        className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-fuchsia-500/50"
      />

      <button
        onClick={handleSubmit}
        disabled={!text.trim() || submitting}
        aria-label="Send comment"
        className="flex items-center justify-center rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? (
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        ) : (
          <SendHorizontal size={18} />
        )}
      </button>
    </div>
  );
}
