import { motion } from "framer-motion";

export default function GlowButton({ children, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{
        scale: 1.05,
        y: -2,
      }}
      whileTap={{
        scale: 0.97,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
relative
overflow-hidden
rounded-full
px-5
py-3
text-sm
sm:px-6
sm:py-3.5
sm:text-[15px]
lg:px-8
lg:py-4
lg:text-base
font-semibold
text-white
bg-gradient-to-r
from-fuchsia-500
via-violet-500
to-indigo-500
shadow-[0_0_40px_rgba(168,85,247,.45)]
whitespace-nowrap
"
    >
      {/* Glow Layer */}
      <span
        className="
          absolute
          inset-0
          bg-white/10
          opacity-0
          transition-opacity
          duration-300
          hover:opacity-100
        "
      />

      {/* Text */}
      <span className="relative z-10">
        {children}
      </span>
    </motion.button>
  );
}