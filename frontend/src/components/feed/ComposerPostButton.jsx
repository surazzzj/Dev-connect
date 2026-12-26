import { Send } from "lucide-react";

export default function ComposerPostButton({ disabled, onClick, loading }) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
        disabled || loading
          ? "cursor-not-allowed bg-white/[0.06] text-slate-500"
          : "bg-indigo-600 text-white shadow-sm hover:bg-indigo-500"
      }`}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      ) : (
        <Send size={15} />
      )}
      {loading ? "Posting..." : "Publish"}
    </button>
  );
}
