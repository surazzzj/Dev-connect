import { motion } from "framer-motion";

export default function ContributionCard({
  level = 0,
}) {
  const colors = [
    "bg-white/5",
    "bg-emerald-900",
    "bg-emerald-700",
    "bg-emerald-500",
    "bg-emerald-300",
  ];

  return (
    <motion.div
      whileHover={{
        scale: 1.25,
      }}
      transition={{
        duration: 0.15,
      }}
      className={`
        h-4
        w-4
        rounded-[4px]
        cursor-pointer
        transition-all
        duration-200
        ${colors[level]}
      `}
    />
  );
}