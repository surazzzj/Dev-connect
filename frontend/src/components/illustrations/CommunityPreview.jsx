import { motion } from "framer-motion";

const users = [
  "from-pink-500 to-fuchsia-500",
  "from-cyan-500 to-blue-500",
  "from-violet-500 to-indigo-500",
  "from-emerald-500 to-teal-500",
];

export default function CommunityPreview() {
  return (
    <div className="flex flex-wrap items-center gap-y-2">

      {users.map((color, i) => (

        <motion.div
          key={i}
          animate={{
            y: [-4, 4, -4],
          }}
          transition={{
            duration: 2,
            delay: i * .2,
            repeat: Infinity,
          }}
          className={`
            -ml-2
            first:ml-0
            h-10
            w-10
            rounded-full
            border-2
            border-[#080A14]
            bg-gradient-to-br
            ${color}
          `}
        />

      ))}

      <div
        className="
          ml-2
          rounded-full
          bg-fuchsia-500/20
          px-3
          py-1.5
          text-xs
          text-fuchsia-300
          whitespace-nowrap
        "
      >
        +12k developers
      </div>

    </div>
  );
}