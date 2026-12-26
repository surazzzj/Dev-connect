import { motion } from "framer-motion";
import {
  GitCommit,
  Heart,
  MessageCircle,
  UserPlus,
  Rocket,
  GitPullRequest,
} from "lucide-react";

const activities = [
  {
    icon: GitCommit,
    title: "New Commit",
    text: "Suraj pushed 12 commits to DevConnect",
    time: "2 min ago",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: UserPlus,
    title: "New Follower",
    text: "Emma started following you",
    time: "5 min ago",
    color: "text-fuchsia-400",
    bg: "bg-fuchsia-500/10",
  },
  {
    icon: Heart,
    title: "Project Liked",
    text: "124 developers liked AI Portfolio",
    time: "12 min ago",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
  {
    icon: MessageCircle,
    title: "New Comment",
    text: "Alex commented on Cloud Dashboard",
    time: "18 min ago",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: GitPullRequest,
    title: "Pull Request",
    text: "3 pull requests merged today",
    time: "35 min ago",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    icon: Rocket,
    title: "Deployment",
    text: "DevConnect deployed successfully",
    time: "1 hour ago",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
];

export default function ActivityFeed() {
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
        rounded-[26px] sm:rounded-[30px] lg:rounded-[32px]
        border
        border-white/10
        bg-white/[0.05]
        p-6 sm:p-7 lg:p-8
        backdrop-blur-3xl
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -left-20
          top-10
          h-72
          w-72
          rounded-full
          bg-fuchsia-500/10
          blur-[140px]
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Live Activity
            </h2>

            <p className="mt-1 sm:mt-2 text-sm sm:text-base text-white/60">
              Real-time developer updates
            </p>

          </div>

          <div className="flex items-center gap-2">

            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="
                h-3
                w-3
                rounded-full
                bg-green-400
              "
            />

            <span className="text-sm text-green-400">
              Live
            </span>

          </div>

        </div>

        {/* Timeline */}

        <div className="relative mt-7 sm:mt-10">

          {/* Line */}

          <div
            className="
              absolute
             left-5 sm:left-6
              top-0
              h-full
              w-[2px]
              bg-white/10
            "
          />

          <div className="space-y-4 sm:space-y-6">

            {activities.map((activity, index) => {

              const Icon = activity.icon;

              return (

                <motion.div
                  key={activity.title}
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
                    delay: index * 0.12,
                  }}
                  whileHover={
                    window.innerWidth >= 1024
                      ? { x: 8 }
                      : {}
                  }
                  className={`relative flex gap-5 ${index >= 4 ? "hidden sm:flex" : ""}`}
                >

                  {/* Icon */}

                  <div
                    className={`
                      relative
                      z-10
                      flex
                     h-10
w-10
rounded-xl
sm:h-12
sm:w-12
sm:rounded-2xl
                      items-center
                      justify-center
                      ${activity.bg}
                      border
                      border-white/10
                    `}
                  >
                    <Icon
                      size={18}
                      className={activity.color}
                    />
                  </div>

                  {/* Card */}

                  <div
                    className="
                      flex-1
                      rounded-3xl
                      border
                      border-white/10
                      bg-white/5
                      p-4 sm:p-5
                    "
                  >

                    <div className="flex items-center justify-between">

                      <h4 className="font-semibold text-white">
                        {activity.title}
                      </h4>

                      <span className="text-xs text-white/40">
                        {activity.time}
                      </span>

                    </div>

                    <p className="mt-2 text-white/60">
                      {activity.text}
                    </p>

                  </div>

                </motion.div>

              );
            })}

          </div>

        </div>

      </div>
    </motion.div>
  );
}