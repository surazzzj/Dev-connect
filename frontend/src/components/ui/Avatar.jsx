import { useState, useEffect } from "react";
import { getInitials } from "../../utils/formatters";

const GRADIENTS = [
  "from-indigo-500 to-violet-600",
  "from-sky-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-violet-500 to-purple-600",
  "from-rose-500 to-orange-500",
  "from-cyan-500 to-blue-600",
];

function pickGradient(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return GRADIENTS[Math.abs(hash) % GRADIENTS.length];
}

export default function Avatar({
  src,
  name = "Developer",
  size = "md",
  className = "",
  online = false,
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  const sizes = {
    xs: "h-7 w-7 text-[10px]",
    sm: "h-9 w-9 text-xs",
    md: "h-10 w-10 text-xs",
    lg: "h-12 w-12 text-sm",
    xl: "h-16 w-16 text-lg",
    "2xl": "h-24 w-24 text-2xl sm:h-28 sm:w-28",
  };

  const sizeClass = sizes[size] || sizes.md;
  const showImage = Boolean(src) && !imgFailed;

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {showImage ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`${sizeClass} rounded-full object-cover ring-1 ring-white/15`}
        />
      ) : (
        <div
          className={`${sizeClass} flex items-center justify-center rounded-full bg-gradient-to-br ${pickGradient(
            name
          )} font-heading font-bold text-white ring-1 ring-white/15`}
        >
          {getInitials(name)}
        </div>
      )}
      {online && (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#090d16] bg-emerald-400" />
      )}
    </div>
  );
}
