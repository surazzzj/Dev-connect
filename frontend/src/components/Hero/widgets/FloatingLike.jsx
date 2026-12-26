import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function FloatingLike() {
  return (
    <motion.div
      animate={{
        y: [-12, 12, -12],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
  absolute
  -left-10
  top-2
  z-30
  hidden
  xl:flex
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
      <div className="rounded-xl bg-pink-500/20 p-3">
        <Heart className="text-pink-400" size={18} />
      </div>

      <div>
        <p className="text-sm font-semibold text-white">
          +248 Likes
        </p>

        <p className="text-xs text-white/50">
          Last hour
        </p>
      </div>
    </motion.div>
  );
}