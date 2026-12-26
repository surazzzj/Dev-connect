import { motion } from "framer-motion";

import projectsData from "../../data/projectsData";
import ProjectCard from "./cards/ProjectCard";

export default function ProfileProjects() {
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
          gap-5
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <div>

          <p className="text-sm text-white/40">
            Portfolio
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
            Featured Projects
          </h2>

          <p
            className="
              mt-2
              max-w-2xl
              text-sm
              sm:text-base
              leading-7
              text-white/60
            "
          >
            A curated collection of applications,
            full-stack products and developer tools
            built using modern technologies.
          </p>

        </div>

        <div
          className="
            self-start
            rounded-full
            border
            border-fuchsia-500/20
            bg-fuchsia-500/10
            px-5
            py-2
            text-sm
            font-medium
            text-fuchsia-300
          "
        >
          {projectsData.length} Projects
        </div>
      </div>

      {/* Projects */}

      <div
        className="
          mt-8
          space-y-6
        "
      >
        {projectsData.map((project, index) => (

          <motion.div
            key={project.id}
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.06,
              duration: .3,
            }}
          >
            <ProjectCard
              project={project}
            />
          </motion.div>

        ))}
      </div>
    </motion.section>
  );
}