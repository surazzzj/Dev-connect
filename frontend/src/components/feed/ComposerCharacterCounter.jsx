export default function ComposerCharacterCounter({
  current,
  max,
}) {
  const percentage = (current / max) * 100;

  return (
    <div className="flex items-center gap-3">

      <div className="h-2 w-28 overflow-hidden rounded-full bg-white/10">

        <div
          style={{
            width: `${percentage}%`,
          }}
          className={`
            h-full
            rounded-full
            transition-all
            duration-300
            ${
              current > max * 0.9
                ? "bg-red-500"
                : "bg-gradient-to-r from-fuchsia-500 to-violet-600"
            }
          `}
        />

      </div>

      <span
        className={`
          text-sm
          ${
            current > max * 0.9
              ? "text-red-400"
              : "text-white/50"
          }
        `}
      >
        {current}/{max}
      </span>

    </div>
  );
}