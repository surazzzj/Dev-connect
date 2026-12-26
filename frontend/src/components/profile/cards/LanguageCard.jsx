export default function LanguageCard({
  language,
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-4
      "
    >
      <div className="flex items-center justify-between">

        <span className="font-medium text-white">
          {language.name}
        </span>

        <span className="text-white/60">
          {language.percentage}%
        </span>

      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">

        <div
          className="
            h-full
            rounded-full
            bg-gradient-to-r
            from-fuchsia-500
            to-cyan-400
          "
          style={{
            width: `${language.percentage}%`,
          }}
        />

      </div>
    </div>
  );
}