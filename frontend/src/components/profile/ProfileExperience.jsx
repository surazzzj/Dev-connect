import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

import experienceData from "../../data/experienceData";
import ExperienceCard from "./cards/ExperienceCard";

export default function ProfileExperience() {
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
        duration: 0.35,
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
            Career Journey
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
            Experience
          </h2>

          <p
            className="
              mt-2
              max-w-2xl
              text-white/60
              leading-7
            "
          >
            Professional experience, internships and
            developer roles over the years.
          </p>

        </div>

        <div
          className="
            self-start
            flex
            items-center
            gap-2
            rounded-full
            border
            border-fuchsia-500/20
            bg-fuchsia-500/10
            px-4
            py-2
            text-sm
            font-medium
            text-fuchsia-300
          "
        >
          <BriefcaseBusiness size={16} />
          {experienceData.length} Positions
        </div>
      </div>

      {/* Timeline */}

      <div
        className="
          relative
          mt-10
          space-y-8
          before:absolute
          before:left-4
          before:top-2
          before:bottom-2
          before:w-px
          before:bg-gradient-to-b
          before:from-fuchsia-500/40
          before:via-cyan-400/30
          before:to-transparent
          sm:before:left-5
        "
      >
        {experienceData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: index * 0.08,
            }}
          >
            <ExperienceCard
              experience={item}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}