export default function PostContent({ content }) {
  if (!content) return null;

  return (
    <section className="px-5 pt-1 sm:px-6">
      <p className="whitespace-pre-wrap break-words text-[15px] leading-[1.7] text-slate-200">
        {content}
      </p>
    </section>
  );
}
