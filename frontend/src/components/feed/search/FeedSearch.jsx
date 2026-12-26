import { Search, X } from "lucide-react";

export default function FeedSearch({ value, onChange, onClear }) {
  return (
    <div className="relative w-full">
      <Search
        size={16}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Filter posts by keyword, author, language, or tag..."
        className="h-11 w-full rounded-xl border border-white/[0.08] bg-[#0F1522] pl-11 pr-10 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-indigo-500/50"
      />

      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition hover:bg-white/[0.06] hover:text-slate-100"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
