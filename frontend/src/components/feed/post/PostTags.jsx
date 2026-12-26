export default function PostTags({ tags }) {
  if (!Array.isArray(tags) || tags.length === 0) return null;

  return (
    <div className="mt-4 px-5 sm:px-6">
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300"
          >
            #{String(tag).replace(/^#/, "")}
          </span>
        ))}
      </div>
    </div>
  );
}
