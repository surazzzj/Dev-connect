import { motion } from "framer-motion";

const levels = [
  0.15,
  0.25,
  0.4,
  0.55,
  0.7,
  0.85,
  1,
];

const cells = Array.from({ length: 84 }, (_, i) => ({
  id: i,
  level: levels[(i * 3 + 2) % levels.length],
  delay: (i % 12) * 0.08,
}));

function Stat({ value, label }) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-4
        text-center
      "
    >
      <h4 className="text-2xl font-bold text-white">
        {value}
      </h4>

      <p className="mt-1 text-sm text-white/50">
        {label}
      </p>
    </div>
  );
}

export default function GitHubHeatmap() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
      }}
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.05]
        p-8
        backdrop-blur-3xl
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -top-24
          -right-24
          h-72
          w-72
          rounded-full
          bg-cyan-500/10
          blur-[140px]
        "
      />

      <div className="relative z-10">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-2xl font-bold text-white">
              Contribution Activity
            </h3>

            <p className="mt-2 text-white/60">
              Developer contribution graph
            </p>

          </div>

          <div
            className="
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/10
              px-4
              py-2
              text-sm
              text-cyan-300
            "
          >
            Live
          </div>

        </div>

        {/* Heatmap */}

        <div className="mt-10 grid grid-cols-12 gap-2">

          {cells.map((cell) => (

            <motion.div
              key={cell.id}
              animate={{
                scale: [1, 1.08, 1],
                opacity: [
                  cell.level,
                  1,
                  cell.level,
                ],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.5,
                delay: cell.delay,
              }}
              style={{
                opacity: cell.level,
              }}
              className="
                aspect-square
                rounded-md
                bg-cyan-400
              "
            />

          ))}

        </div>

        {/* Bottom Stats */}

        <div className="mt-10 grid grid-cols-3 gap-4">

          <Stat
            value="2.4K"
            label="Commits"
          />

          <Stat
            value="184"
            label="Projects"
          />

          <Stat
            value="98%"
            label="Activity"
          />

        </div>

      </div>
    </motion.div>
  );
}