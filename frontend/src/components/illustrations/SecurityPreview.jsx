import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

export default function SecurityPreview() {
  return (
    <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl">

      <motion.div
        animate={{
          y: [-80, 80],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
          ease: "linear",
        }}
        className="
          absolute
          h-20
          w-full
          bg-cyan-400/20
          blur-2xl
        "
      />

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="
          flex
          h-24
          w-24
          items-center
          justify-center
          rounded-full
          border
          border-cyan-400/40
          bg-white/5
          backdrop-blur-xl
        "
      >
        <ShieldCheck
          size={44}
          className="text-cyan-400"
        />
      </motion.div>

    </div>
  );
}