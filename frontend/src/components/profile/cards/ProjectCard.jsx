import { motion } from "framer-motion";
import {
  ExternalLink,
  Star,
  GitFork,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import technologies from "../../../data/technologies";

export default function ProjectCard({
  project,
}) {
  return (
    <motion.article
      whileHover={{
        y: -6,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        overflow-hidden
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-3xl
        transition-all
        duration-300
        hover:shadow-[0_0_40px_rgba(168,85,247,.08)]
      "
    >
      {/* Project Image */}

      <div className="overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="
            h-56
            w-full
            object-cover
            transition
            duration-500
            hover:scale-105
          "
        />
      </div>

      {/* Content */}

      <div className="p-6">
        {/* Header */}

        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              {project.title}
            </h3>

            <p className="mt-3 leading-7 text-white/70">
              {project.description}
            </p>
          </div>

          <span
            className={`
              rounded-full
              px-3
              py-1
              text-xs
              font-medium
              ${
                project.status === "Completed"
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-yellow-500/15 text-yellow-400"
              }
            `}
          >
            {project.status}
          </span>
        </div>

        {/* Technologies */}

        <div className="mt-6 flex flex-wrap gap-3">
          {project.technologies.map((tech) => {
            const info = technologies[tech];

            return (
              <span
                key={tech}
                className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  px-3
                  py-2
                  text-sm
                  text-white/70
                "
              >
                {info && (
                  <img
                    src={info.logo}
                    alt={tech}
                    className="h-4 w-4"
                  />
                )}

                {tech}
              </span>
            );
          })}
        </div>

        {/* Footer */}

        <div
          className="
            mt-8
            flex
            flex-wrap
            items-center
            justify-between
            gap-4
          "
        >
          {/* Stats */}

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 text-white/60">
              <Star size={17} />
              <span>{project.stars}</span>
            </div>

            <div className="flex items-center gap-2 text-white/60">
              <GitFork size={17} />
              <span>{project.forks}</span>
            </div>
          </div>

          {/* Buttons */}

          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-white/10
                bg-white/5
                px-4
                py-2
                text-white/70
                transition-all
                duration-300
                hover:bg-white/10
                hover:text-white
              "
            >
              <FaGithub size={17} />
              GitHub
            </a>

            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-fuchsia-500
                to-violet-600
                px-4
                py-2
                text-white
                transition-all
                duration-300
                hover:scale-105
              "
            >
              <ExternalLink size={17} />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}