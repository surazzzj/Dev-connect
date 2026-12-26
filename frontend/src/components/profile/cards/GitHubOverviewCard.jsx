import { motion } from "framer-motion";

export default function GitHubOverviewCard({
  title,
  value,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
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
      <p className="text-sm text-white/50">
        {title}
      </p>

      <h3 className="mt-3 text-4xl font-bold text-white">
        {value}
      </h3>
    </motion.div>
  );
}