import { motion } from "framer-motion";

export default function ModernUIPreview() {
  return (
    <div className="relative mt-8 h-40">

      {[0, 1, 2].map((i) => (

        <motion.div
          key={i}
          animate={{
            y: [-8, 8, -8],
            rotate: [-2, 2, -2],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            delay: i * 0.3,
          }}
          className="
            absolute
            rounded-3xl
            border
            border-white/10
            bg-white/10
            backdrop-blur-3xl
          "
          style={{
            width: `${180 - i * 25}px`,
            height: `${110 - i * 15}px`,
            left: `${i * 40}px`,
            top: `${i * 20}px`,
          }}
        />

      ))}

    </div>
  );
}