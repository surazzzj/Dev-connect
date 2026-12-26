import { motion } from "framer-motion";

const stats = [
  {
    value: "25K+",
    label: "Developers",
  },
  {
    value: "8K+",
    label: "Projects",
  },
  {
    value: "99.9%",
    label: "Uptime",
  },
];

export default function FloatingStats() {
  return (
    <div className="mt-14 flex flex-wrap justify-center gap-6">

      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            delay: index * 0.15,
          }}
          whileHover={{
            y: -8,
          }}
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-8
            py-5
            backdrop-blur-3xl
          "
        >
          <h3 className="text-3xl font-black text-white">
            {stat.value}
          </h3>

          <p className="mt-2 text-sm text-white/50">
            {stat.label}
          </p>
        </motion.div>
      ))}

    </div>
  );
}