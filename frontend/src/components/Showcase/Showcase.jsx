import { motion } from "framer-motion";

import Container from "../Container";

import GitHubHeatmap from "./GitHubHeatmap";
import DeveloperStats from "./DeveloperStats";
import TrendingProjects from "./TrendingProjects";
import ActivityFeed from "./ActivityFeed";
import ContributionCard from "./ContributionCard";

export default function Showcase() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">

      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-0
          h-[650px]
          w-[650px]
          -translate-x-1/2
          rounded-full
          bg-fuchsia-500/10
          blur-[170px]
        "
      />

      <div
        className="
          absolute
          -left-32
          bottom-0
          h-[500px]
          w-[500px]
          rounded-full
          bg-cyan-500/10
          blur-[160px]
        "
      />

      <Container>

        {/* Section Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <span
            className="
              inline-flex
              items-center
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
            DEVELOPER SHOWCASE
          </span>

          <h2
            className="
              mt-8
              text-4xl
              font-black
              leading-tight
              text-white
              md:text-5xl
              xl:text-6xl
            "
          >
            Everything Developers
            <br />
            Need In One Place.
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-2xl
              text-lg
              leading-8
              text-white/60
            "
          >
            Showcase your projects, discover talented developers,
            collaborate in real-time and build your professional
            network with a modern developer-first experience.
          </p>

        </motion.div>

        {/* Top Grid */}

        <div className="mt-10 sm:mt-16 lg:mt-20 grid gap-6 sm:gap-8 xl:grid-cols-[1.6fr_1fr]">
          <GitHubHeatmap />
          <DeveloperStats />
        </div>

        {/* Trending */}

        <div className="mt-6 sm:mt-8">
          <TrendingProjects />
        </div>

        {/* Bottom */}

        <div className="mt-6 sm:mt-8 grid gap-6 sm:gap-8 xl:grid-cols-[1.45fr_1fr]">
          <ActivityFeed />
          <ContributionCard />
        </div>

      </Container>

    </section>
  );
}