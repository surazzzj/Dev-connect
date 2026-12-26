import { motion } from "framer-motion";
import {
  GraduationCap,
  Calendar,
  Award,
} from "lucide-react";

export default function ProfileEducation({
  profile,
}) {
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
            Academic Journey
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
            Education
          </h2>

          <p
            className="
              mt-2
              max-w-2xl
              leading-7
              text-white/60
            "
          >
            Academic qualifications,
            certifications and learning
            milestones.
          </p>

        </div>

        <div
          className="
            self-start
            rounded-full
            border
            border-cyan-500/20
            bg-cyan-500/10
            px-4
            py-2
            text-sm
            font-medium
            text-cyan-300
          "
        >
          {profile.education.length} Records
        </div>

      </div>

      {/* Cards */}

      <div className="mt-8 space-y-6">

        {profile.education.map(
          (education, index) => (

            <motion.div
              key={education.id}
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
                y: -4,
              }}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-5
                sm:p-6
                transition
                hover:bg-white/[0.05]
              "
            >
              <div
                className="
                  flex
                  flex-col
                  gap-6
                  lg:flex-row
                  lg:justify-between
                "
              >
                {/* Left */}

                <div className="flex gap-4">

                  <div
                    className="
                      flex
                      h-14
                      w-14
                      shrink-0
                      items-center
                      justify-center
                      rounded-2xl
                      bg-fuchsia-500/15
                    "
                  >
                    <GraduationCap
                      size={28}
                      className="text-fuchsia-400"
                    />
                  </div>

                  <div>

                    <h3
                      className="
                        text-xl
                        font-semibold
                        text-white
                      "
                    >
                      {education.degree}
                    </h3>

                    <p className="mt-1 text-cyan-400">
                      {education.field}
                    </p>

                    <p className="mt-3 text-white/80">
                      {education.institution}
                    </p>

                    <p
                      className="
                        mt-4
                        leading-7
                        text-white/60
                      "
                    >
                      {education.description}
                    </p>

                  </div>

                </div>

                {/* Right */}

                <div
                  className="
                    flex
                    flex-row
                    justify-between
                    gap-6
                    lg:min-w-[180px]
                    lg:flex-col
                    lg:items-end
                    lg:text-right
                  "
                >
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      text-white/50
                    "
                  >
                    <Calendar size={16} />

                    <span>
                      {education.duration}
                    </span>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-2
                      font-semibold
                      text-emerald-400
                    "
                  >
                    <Award size={17} />

                    <span>
                      {education.grade}
                    </span>
                  </div>

                </div>

              </div>

            </motion.div>

          )
        )}

      </div>

    </motion.section>
  );
}