import { motion } from "framer-motion";
import {
  Award,
  Trophy,
  Medal,
  Sparkles,
} from "lucide-react";

export default function ProfileAchievements({
  profile,
}) {
  const icons = [
    Trophy,
    Award,
    Medal,
    Sparkles,
  ];

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: .35,
      }}
      className="
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-3xl
        p-5
        sm:p-6
        lg:p-8
      "
    >
      {/* Header */}

      <div
        className="
          flex
          flex-col
          gap-4
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <div>

          <p className="text-sm text-white/40">
            Highlights
          </p>

          <h2
            className="
              mt-1
              text-2xl
              sm:text-3xl
              font-bold
              text-white
            "
          >
            Achievements
          </h2>

          <p
            className="
              mt-2
              max-w-2xl
              leading-7
              text-white/60
            "
          >
            Awards, milestones and accomplishments
            earned throughout the developer journey.
          </p>

        </div>

        <div
          className="
            self-start
            rounded-full
            border
            border-yellow-500/20
            bg-yellow-500/10
            px-4
            py-2
            text-sm
            font-medium
            text-yellow-300
          "
        >
          {profile.achievements.length} Achievements
        </div>

      </div>

      {/* Achievement Cards */}

      <div
        className="
          mt-8
          grid
          gap-6
          md:grid-cols-2
        "
      >
        {profile.achievements.map(
          (achievement, index) => {

            const Icon =
              icons[index % icons.length];

            return (
              <motion.div
                key={achievement.id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * .08,
                }}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                }}
                className="
                  group
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-6
                  transition
                  hover:bg-white/[0.05]
                  hover:border-yellow-500/20
                "
              >
                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-yellow-500/20
                    to-orange-500/20
                  "
                >
                  <Icon
                    size={30}
                    className="
                      text-yellow-400
                      transition
                      group-hover:scale-110
                    "
                  />
                </div>

                <h3
                  className="
                    mt-6
                    text-xl
                    font-semibold
                    text-white
                  "
                >
                  {achievement.title}
                </h3>

                <p
                  className="
                    mt-2
                    inline-flex
                    rounded-full
                    bg-fuchsia-500/10
                    px-3
                    py-1
                    text-sm
                    font-medium
                    text-fuchsia-300
                  "
                >
                  {achievement.year}
                </p>

                <p
                  className="
                    mt-5
                    leading-7
                    text-white/65
                  "
                >
                  {achievement.description}
                </p>

              </motion.div>
            );
          }
        )}
      </div>

    </motion.section>
  );
}