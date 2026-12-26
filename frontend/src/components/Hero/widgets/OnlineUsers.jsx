import { motion } from "framer-motion";

const users = [
  {
    name: "Emma",
    color: "from-pink-500 to-fuchsia-500",
  },
  {
    name: "Alex",
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Ryan",
    color: "from-violet-500 to-indigo-500",
  },
  {
    name: "Sophia",
    color: "from-emerald-400 to-green-500",
  },
];

export default function OnlineUsers() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .5 }}
      className="
        rounded-[28px]
        border
        border-white/10
        bg-white/5
        p-6
        backdrop-blur-3xl
      "
    >
      <h3 className="text-lg font-semibold text-white">
        Active Developers
      </h3>

      <p className="mt-2 text-sm text-white/50">
        Currently online
      </p>

      <div className="mt-6 space-y-4">

        {users.map((user, index) => (

          <motion.div
            key={user.name}
            whileHover={{
              x: 6,
            }}
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: index * .12,
            }}
            className="
              flex
              items-center
              justify-between
            "
          >

            <div className="flex items-center justify-between gap-3">

              <div className="relative">

                <div
                  className={`
                    h-12
                    w-12
                    rounded-full
                    bg-gradient-to-br
                    ${user.color}
                  `}
                />

                <motion.span
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [.8, .3, .8],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="
                    absolute
                    bottom-0
                    right-0
                    h-3
                    w-3
                    rounded-full
                    bg-green-400
                  "
                />

              </div>

              <div>

                <h4 className="font-medium text-white">
                  {user.name}
                </h4>

                <p className="text-xs text-white/45">
                  Online now
                </p>

              </div>

            </div>

            <button
              className="
                rounded-full
                border
                border-fuchsia-500/30
                bg-fuchsia-500/10
                px-4
                py-2
                text-xs
                text-fuchsia-300
                transition
                hover:bg-fuchsia-500/20
              "
            >
              Follow
            </button>

          </motion.div>

        ))}

      </div>

    </motion.div>
  );
}