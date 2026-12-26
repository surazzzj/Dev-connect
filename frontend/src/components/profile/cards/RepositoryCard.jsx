import { motion } from "framer-motion";
import {
  ExternalLink,
  Star,
  GitFork,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function RepositoryCard({
  repository,
}) {
  return (
    <motion.article
      whileHover={{
        y: -5,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.04]
        p-6
        backdrop-blur-3xl
        transition-all
        duration-300
        hover:border-fuchsia-500/20
      "
    >
      {/* Header */}

      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">
            {repository.name}
          </h3>

          <p className="mt-2 leading-7 text-white/60">
            {repository.description}
          </p>
        </div>

        <span
          className="
            rounded-full
            bg-emerald-500/15
            px-3
            py-1
            text-xs
            text-emerald-400
          "
        >
          {repository.visibility}
        </span>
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
            <Star size={16} />
            <span>{repository.stars}</span>
          </div>

          <div className="flex items-center gap-2 text-white/60">
            <GitFork size={16} />
            <span>{repository.forks}</span>
          </div>

          <span className="text-sm text-cyan-400">
            {repository.language}
          </span>
        </div>

        {/* Links */}

        <div className="flex gap-3">
          <a
            href={repository.github}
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
              transition
              hover:bg-white/10
              hover:text-white
            "
          >
            <FaGithub size={17} />
            Code
          </a>

          <a
            href={repository.demo}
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
              transition
              hover:scale-105
            "
          >
            <ExternalLink size={17} />
            Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}