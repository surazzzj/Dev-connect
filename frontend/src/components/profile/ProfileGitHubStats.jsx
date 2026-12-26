import { motion } from "framer-motion";

import GitHubOverviewCard from "./cards/GitHubOverviewCard";
import LanguageCard from "./cards/LanguageCard";
import PinnedRepositories from "./cards/PinnedRepositories";
import ContributionHeatmap from "./ContributionHeatmap";

export default function ProfileGitHubStats({
  profile,
}) {
  const stats = profile?.githubStats;

  if (!stats) {
    return (
      <section
        className="
          rounded-[30px]
          border
          border-white/10
          bg-white/[0.04]
          p-5 sm:p-6 lg:p-8
          backdrop-blur-3xl
        "
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          GitHub
        </h2>

        <p className="mt-4 text-white/60">
          GitHub statistics are not available for this developer.
        </p>
      </section>
    );
  }

  const overview = [
    {
      title: "Repositories",
      value: stats.repositories,
    },
    {
      title: "Stars",
      value: stats.stars,
    },
    {
      title: "Forks",
      value: stats.forks,
    },
    {
      title: "Contributions",
      value: stats.contributions,
    },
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
        duration: 0.35,
      }}
      className="
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.04]
       p-5 sm:p-6 lg:p-8
        backdrop-blur-3xl
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            GitHub Overview
          </h2>

          <p className="mt-2 text-white/60">
            Development statistics & programming languages.
          </p>
        </div>
      </div>

      <div
        className="
          mt-8
          grid
         gap-6 sm:gap-10
          sm:grid-cols-2
          xl:grid-cols-4
        "
      >
        {overview.map((item) => (
          <GitHubOverviewCard
            key={item.title}
            title={item.title}
            value={item.value}
          />
        ))}
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-semibold text-white">
          Top Languages
        </h3>

        <div className="mt-6 space-y-4">
          {stats.languages.map((language) => (
            <LanguageCard
              key={language.name}
              language={language}
            />
          ))}
        </div>
      </div>

      <PinnedRepositories
        repositories={stats.pinnedRepositories}
      />

      <ContributionHeatmap />
    </motion.section>
  );
}