const filters = [
  "For You",
  "Following",
  "Connections",
  "Trending",
  "Latest",
];

export default function FeedFilterBar({ active, onChange }) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0F1522] p-1.5">
      {filters.map((filter) => {
        const selected = active === filter;
        return (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            className={`shrink-0 flex-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              selected
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-100"
            }`}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
