import { motion } from "framer-motion";
import { X } from "lucide-react";

import technologies from "./technologies";

export default function StackChip({
  name,
  onRemove,
}) {
  const tech = technologies[name];

  return (
    <motion.button
      layout
      whileTap={{
        scale: 0.95,
      }}
      onClick={() => onRemove(name)}
      className="
        flex
        items-center
        gap-2
        rounded-full
        border
        border-fuchsia-500/20
        bg-fuchsia-500/10
        px-3
        py-2
        text-sm
        text-white
        transition
        hover:bg-fuchsia-500/20
      "
    >
      {tech && (
        <img
          src={tech.logo}
          alt={name}
          className="h-4 w-4"
        />
      )}

      <span>{name}</span>

      <X
        size={14}
        className="text-white/60"
      />
    </motion.button>
  );
}