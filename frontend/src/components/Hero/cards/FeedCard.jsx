import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Bookmark,
  Send,
  MoreHorizontal,
} from "lucide-react";

export default function FeedCard() {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.35,
      }}
      className="
        overflow-hidden
        rounded-[28px]
        border
        border-white/10
        bg-white/[0.06]
        backdrop-blur-3xl
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between p-5">

        <div className="flex items-center gap-3">

          <div className="relative">

            <div
              className="
                h-12
                w-12
                rounded-full
                bg-gradient-to-br
                from-fuchsia-500
                via-violet-500
                to-cyan-400
              "
            />

            <span
              className="
                absolute
                bottom-0
                right-0
                h-3
                w-3
                rounded-full
                border-2
                border-[#09090b]
                bg-green-400
              "
            />

          </div>

          <div>

            <h4 className="font-semibold text-white">
              Suraj Rawat
            </h4>

            <p className="text-xs text-white/50">
              2 min ago
            </p>

          </div>

        </div>

        <MoreHorizontal
          size={20}
          className="text-white/60"
        />

      </div>

      {/* Caption */}

      <div className="px-5">

        <p className="leading-7 text-white/80">
          Building the next generation social platform using
          React 19 ⚛️ Spring Boot ☕ Docker 🐳
        </p>

      </div>

      {/* Image */}

      <div className="px-5 pt-4">

        <div
          className="
            relative
            h-48 lg:h-52
            overflow-hidden
            rounded-3xl
            border
            border-white/10
          "
        >

          {/* Glow */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-br
              from-fuchsia-500/40
              via-violet-600/30
              to-cyan-500/40
            "
          />

          {/* Grid */}

          <div
            className="
              absolute
              inset-0
              opacity-20
              [background-image:linear-gradient(rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.15)_1px,transparent_1px)]
              [background-size:40px_40px]
            "
          />

          {/* Center */}

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 6,
            }}
            className="
              absolute
              inset-0
              flex
              items-center
              justify-center
            "
          >

            <div
              className="
                rounded-full
                border
                border-white/20
                bg-white/10
                px-8
                py-4
                text-lg
                font-semibold
                text-white
                backdrop-blur-xl
              "
            >
              DevConnect
            </div>

          </motion.div>

        </div>

      </div>

      {/* Actions */}

      <div className="flex items-center justify-between px-5 py-5">

        <div className="flex gap-5">

          <motion.div whileTap={{ scale: 1.3 }}>
            <Heart
              size={22}
              className="cursor-pointer text-pink-400"
            />
          </motion.div>

          <MessageCircle
            size={22}
            className="cursor-pointer text-white/70"
          />

          <Send
            size={22}
            className="cursor-pointer text-white/70"
          />

        </div>

        <Bookmark
          size={22}
          className="cursor-pointer text-white/70"
        />

      </div>

      {/* Stats */}

      <div className="px-5">

        <p className="text-sm font-medium text-white">
          ❤️ 1,284 likes
        </p>

        <p className="mt-2 text-sm text-white/60">
          142 comments · 24 shares
        </p>

      </div>

      {/* Tags */}

      <div className="flex flex-wrap gap-2 p-5">

        {[
          "#React19",
          "#SpringBoot",
          "#Docker",
          "#Cloudinary",
        ].map((tag) => (
          <span
            key={tag}
            className="
              rounded-full
              border
              border-fuchsia-500/20
              bg-fuchsia-500/10
              px-3
              py-1
              text-xs
              text-fuchsia-300
            "
          >
            {tag}
          </span>
        ))}

      </div>

    </motion.div>
  );
}