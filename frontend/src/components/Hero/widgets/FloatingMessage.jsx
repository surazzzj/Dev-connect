import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function FloatingMessage() {
  return (
    <motion.div
      animate={{
        y: [10, -10, 10],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
      className="
  absolute
  -right-10
  -bottom-10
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
      <div className="rounded-xl bg-cyan-500/20 p-3">
        <MessageCircle className="text-cyan-400" size={18} />
      </div>

      <div>
        <p className="text-sm text-white">
          14 New Messages
        </p>

        <p className="text-xs text-white/50">
          Team Chat
        </p>
      </div>
    </motion.div>
  );
}