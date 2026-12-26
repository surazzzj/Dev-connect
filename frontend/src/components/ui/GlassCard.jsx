import { motion } from "framer-motion";

export default function GlassCard({
  children,
  className = "",
  hover = true,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 32,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        ease: "easeOut",
      }}
      whileHover={
        hover && window.innerWidth >= 1024
          ? {
            y: -6,
          }
          : undefined
      }
      className={`
        group
        relative
        overflow-hidden
        rounded-[36px]
        border
        border-white/10
        bg-white/[0.045]
        backdrop-blur-xl
        shadow-[0_18px_60px_rgba(0,0,0,.32)]
        transition-all
        duration-500
        ${className}
      `}
    >
      {/* Animated Border */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          rounded-[36px]
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      >
        <div
          className="
            absolute
            inset-0
            rounded-[36px]
            border
            border-fuchsia-400/25
          "
        />

        <div
          className="
            absolute
            inset-0
            rounded-[36px]
            bg-gradient-to-r
            from-fuchsia-500/10
            via-transparent
            to-cyan-500/10
          "
        />
      </div>

      {/* Moving Shine */}

      <div
        className="
          pointer-events-none
          absolute
          -left-52
          top-0
          h-full
          w-28
          rotate-12
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
          blur-xl
          opacity-0
          transition-all
          duration-1000
          group-hover:left-[125%]
          group-hover:opacity-100
        "
      />

      {/* Top Glow */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-0
          h-36
          w-36
          -translate-x-1/2
          rounded-full
          bg-fuchsia-500/10
          blur-3xl
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Glass Overlay */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-gradient-to-br
          from-white/[0.03]
          via-transparent
          to-white/[0.015]
        "
      />

      {/* Noise Texture */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.02]
          bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)]
          bg-[length:14px_14px]
        "
      />

      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}