import { motion } from "framer-motion";
import {
  Flame,
  Trophy,
  Calendar,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    icon: Flame,
    title: "Current Streak",
    value: "146 Days",
    color: "text-orange-400",
    bg: "from-orange-500 to-red-500",
  },
  {
    icon: Trophy,
    title: "Achievements",
    value: "28",
    color: "text-yellow-400",
    bg: "from-yellow-500 to-orange-500",
  },
  {
    icon: Calendar,
    title: "Active Days",
    value: "342",
    color: "text-cyan-400",
    bg: "from-cyan-500 to-blue-500",
  },
];

export default function ContributionCard() {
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
        duration: .7,
      }}
      className="
        relative
        overflow-hidden
      rounded-[26px] sm:rounded-[30px] lg:rounded-[32px]
p-6 sm:p-7 lg:p-8
        border
        border-white/10
        bg-white/[0.05]
        backdrop-blur-3xl
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -bottom-20
          -right-20
          h-72
          w-72
          rounded-full
          bg-orange-500/10
          blur-[140px]
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Developer Journey
            </h2>

            <p className="mt-1 sm:mt-2 text-white/60">
              Stay consistent. Keep shipping.
            </p>

          </div>

          <motion.div
            animate={{
              rotate: [0, 8, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="
              rounded-2xl
              bg-gradient-to-br
              from-orange-500
              to-red-500
              p-3 sm:p-4
            "
          >
            <TrendingUp
              className="text-white"
              size={24}
            />
          </motion.div>

        </div>

        {/* Progress */}

        <div className="mt-6 sm:mt-10">

          <div className="flex justify-between text-sm">

            <span className="text-white/60">
              Annual Goal
            </span>

            <span className="font-semibold text-white">
              82%
            </span>

          </div>

          <div className="mt-3 h-3 rounded-full bg-white/10">

            <motion.div
              initial={{
                width: 0,
              }}
              whileInView={{
                width: "82%",
              }}
              viewport={{ once: true }}
              transition={{
                duration: 1.5,
              }}
              className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-orange-500
                via-yellow-500
                to-red-500
              "
            />

          </div>

        </div>

        {/* Cards */}

        <div className="mt-6 sm:mt-10 space-y-4 sm:space-y-5">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * .15,
                }}
                whileHover={
                  window.innerWidth >= 1024
                    ? { x: 6 }
                    : {}
                }
                className="
                  flex
                  items-center
                  justify-between
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/5
                  p-4 sm:p-5
                "
              >

                <div className="flex items-center gap-4">

                  <div
                    className={`
                      flex
                    h-12
w-12
rounded-xl
sm:h-14
sm:w-14
sm:rounded-2xl
                      items-center
                      justify-center
                      bg-gradient-to-br
                      ${item.bg}
                    `}
                  >
                    <Icon
                      className="text-white"
                      size={20}
                    />
                  </div>

                  <div>

                    <h4 className="text-sm sm:text-base font-semibold text-white">
                      {item.title}
                    </h4>

                    <p className="text-sm text-white/50">
                      Developer Progress
                    </p>

                  </div>

                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {item.value}
                </h3>

              </motion.div>

            );

          })}

        </div>

        {/* Bottom */}

        <motion.div
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="
           mt-6 sm:mt-8 rounded-3xl
            border
            border-orange-500/20
            bg-orange-500/10
           p-5 sm:p-6
          "
        >
          <h3 className="text-lg sm:text-xl font-bold text-white">
            🚀 Keep Building
          </h3>

          <p className="mt-3 text-sm sm:text-base leading-6 sm:leading-7 text-white/70">
            Consistency beats intensity. Every contribution
            makes your developer profile stronger.
          </p>
        </motion.div>

      </div>

    </motion.div>
  );
}