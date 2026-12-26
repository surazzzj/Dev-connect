import { motion } from "framer-motion";

export default function AnimatedGrid() {
  return (
    <motion.div
      animate={{
        backgroundPosition: [
          "0px 0px",
          "80px 80px",
          "0px 0px",
        ],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
        absolute
        inset-0
        opacity-[0.05]
        pointer-events-none
      "
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
        `,
        backgroundSize: "70px 70px",
      }}
    />
  );
}