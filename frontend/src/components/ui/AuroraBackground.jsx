import { motion } from "framer-motion";

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      <motion.div
        animate={{
          x: [0, 150, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -top-32
          -left-40
         h-[320px]
w-[320px]
sm:h-[420px]
sm:w-[420px]
lg:h-[600px]
lg:w-[600px]
          rounded-full
          bg-fuchsia-600/15
          blur-[160px]
        "
      />

      <motion.div
        animate={{
          x: [0, -140, 0],
          y: [0, 90, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          bottom-0
          right-0
         h-[340px]
w-[340px]
sm:h-[450px]
sm:w-[450px]
lg:h-[650px]
lg:w-[650px]
          rounded-full
          bg-cyan-500/15
          blur-[180px]
        "
      />

    </div>
  );
}