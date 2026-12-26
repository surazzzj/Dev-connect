import { motion } from "framer-motion";
import { Heart, Eye, Star } from "lucide-react";

export default function PortfolioPreview() {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
      "
    >
      {/* Image */}

      <div
        className="
          relative
          h-32
          overflow-hidden
          bg-gradient-to-br
          from-fuchsia-500
          via-violet-500
          to-cyan-500
        "
      >
        {/* Grid */}

        <div
          className="
            absolute
            inset-0
            opacity-20
            [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)]
            [background-size:22px_22px]
          "
        />

        <motion.div
          animate={{
            y: [-8, 8, -8],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
          className="
            absolute
            left-1/2
            top-1/2
            h-16
            w-16
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-white/20
            blur-xl
          "
        />
      </div>

      {/* Bottom */}

      <div className="space-y-4 p-5">

        <div>

          <h4 className="font-semibold text-white">
            DevConnect Landing Page
          </h4>

          <p className="text-sm text-white/50">
            React • Spring Boot
          </p>

        </div>

        <div className="flex justify-between">

          <Stat
            icon={<Heart size={16} />}
            value="2.4k"
          />

          <Stat
            icon={<Eye size={16} />}
            value="14k"
          />

          <Stat
            icon={<Star size={16} />}
            value="4.9"
          />

        </div>

      </div>

    </motion.div>
  );
}

function Stat({ icon, value }) {
  return (
    <div className="flex items-center gap-2 text-sm text-white/70">
      {icon}
      {value}
    </div>
  );
}