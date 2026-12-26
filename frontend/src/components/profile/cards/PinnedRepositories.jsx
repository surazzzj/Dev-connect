import { motion } from "framer-motion";

import RepositoryCard from "./RepositoryCard";

export default function PinnedRepositories({
  repositories = [],
}) {
  if (!repositories.length) {
    return (
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-white">
          Pinned Repositories
        </h2>

        <p className="mt-4 text-white/60">
          No repositories available.
        </p>
      </section>
    );
  }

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
        delay: 0.15,
      }}
      className="mt-12"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Pinned Repositories
          </h2>

          <p className="mt-2 text-white/60">
            Featured projects from this developer.
          </p>
        </div>

        <span
          className="
            rounded-full
            border
            border-white/10
            bg-white/5
            px-4
            py-2
            text-sm
            text-white/60
          "
        >
          {repositories.length} Repositories
        </span>
      </div>

      <div
        className="
          grid
          gap-6
          lg:grid-cols-2
        "
      >
        {repositories.map((repository) => (
          <RepositoryCard
            key={repository.id}
            repository={repository}
          />
        ))}
      </div>
    </motion.section>
  );
}