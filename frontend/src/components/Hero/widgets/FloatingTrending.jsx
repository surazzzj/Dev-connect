import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";

export default function FloatingTrending() {
  return (
    <motion.div
      animate={{
        x: [-8, 8, -8],
      }}
      transition={{
        duration: 7,
        repeat: Infinity,
      }}
      className="
  absolute
  -right-10
  -top-4
  z-30
  hidden
  2xl:flex
  items-center
  gap-3
  rounded-2xl
  border
  border-white/10
  bg-white/10
  px-5
  py-4
  backdrop-blur-3xl
"
    >
      <TrendingUp className="text-green-400" size={18} />

      <div>
        <p className="text-sm text-white">
          Trending
        </p>

        <p className="text-xs text-white/50">
          React 19
        </p>
      </div>
    </motion.div>
  );
}