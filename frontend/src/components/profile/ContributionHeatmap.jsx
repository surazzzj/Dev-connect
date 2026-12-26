import contributions from "../../data/contributionsData";

import ContributionCard from "./cards/ContributionCard";

export default function ContributionHeatmap() {
  return (
    <section
      className="
        mt-12
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.04]
        p-8
        backdrop-blur-3xl
      "
    >
      <div className="mb-6">

        <h2 className="text-2xl font-bold text-white">
          Contribution Activity
        </h2>

        <p className="mt-2 text-white/60">
          Last 52 weeks
        </p>

      </div>

      <div
        className="
          grid
          grid-flow-col
          grid-rows-7
          gap-1
          overflow-x-auto
          pb-2
        "
      >
        {contributions.map((level, index) => (

          <ContributionCard
            key={index}
            level={level}
          />

        ))}
      </div>

      <div
        className="
          mt-6
          flex
          items-center
          justify-end
          gap-2
          text-xs
          text-white/50
        "
      >
        Less

        <ContributionCard level={0} />
        <ContributionCard level={1} />
        <ContributionCard level={2} />
        <ContributionCard level={3} />
        <ContributionCard level={4} />

        More
      </div>

    </section>
  );
}