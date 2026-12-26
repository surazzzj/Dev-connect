import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      animate={{
        y: [0, 10, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        hidden
        lg:flex
        flex-col
        items-center
        gap-3
        text-white/40
      "
    >
      <span className="text-xs uppercase tracking-[0.35em]">
        Scroll
      </span>

      <div
        className="
          flex
          h-12
          w-7
          justify-center
          rounded-full
          border
          border-white/20
        "
      >
        <motion.div
          animate={{
            y: [4, 20, 4],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
            mt-1
            h-2
            w-2
            rounded-full
            bg-white
          "
        />
      </div>
    </motion.div>
  );
}