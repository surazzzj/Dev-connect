import { motion } from "framer-motion";
import {
  Users,
  MessageCircle,
  Heart,
  FolderGit2,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "12.4K",
    label: "Developers",
    color: "from-fuchsia-500 to-violet-600",
  },
  {
    icon: FolderGit2,
    value: "2.8K",
    label: "Projects",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: MessageCircle,
    value: "86K",
    label: "Messages",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Heart,
    value: "940K",
    label: "Likes",
    color: "from-pink-500 to-rose-500",
  },
];

export default function DeveloperStats() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
      }}
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.05]
        p-5
sm:p-6
lg:p-8
        backdrop-blur-3xl
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -left-20
          bottom-0
          h-72
          w-72
          rounded-full
          bg-fuchsia-500/10
          blur-[140px]
        "
      />

      <div className="relative z-10">

        <h3 className="text-2xl font-bold text-white">
          Platform Statistics
        </h3>

        <p className="mt-2 text-white/60">
          Growing every single day
        </p>

        <div className="mt-6 sm:mt-10 grid grid-cols-2 gap-4 sm:gap-5">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.label}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -8,
                }}
                className="
                  group
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-6
                  transition-all
                  duration-300
                "
              >
                <div
                  className={`
                    flex
                  h-11
w-11
sm:h-12
sm:w-12
lg:h-14
lg:w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    ${item.color}
                  `}
                >
                  <Icon
                    size={22}
                    className="text-white"
                  />
                </div>

                <motion.h2
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="
                    mt-6
                    text-2xl
sm:text-3xl
lg:text-4xl
                    font-black
                    text-white
                  "
                >
                  {item.value}
                </motion.h2>

                <p className="mt-2 text-white/60">
                  {item.label}
                </p>

              </motion.div>

            );
          })}

        </div>

        {/* Growth */}

        <div
          className="
          mt-6 sm:mt-8 rounded-2xl
            border
            border-fuchsia-500/20
            bg-fuchsia-500/10
            p-4
sm:p-5
lg:p-6
          "
        >
          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-white/60">
                Monthly Growth
              </p>

              <h3 className="mt-1 text-2xl
sm:text-3xl font-bold text-white">
                +38%
              </h3>

            </div>

            <motion.div
              animate={{
                rotate: [0, 8, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="
                rounded-2xl
                bg-gradient-to-br
                from-fuchsia-500
                to-violet-600
               px-4
py-3
sm:px-6
sm:py-4
                text-white
                font-semibold
              "
            >
              🚀 Trending
            </motion.div>

          </div>
        </div>

      </div>

    </motion.div>
  );
}