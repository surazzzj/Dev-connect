import { motion } from "framer-motion";

const filters = [
    "All",
    "Unread",
    "Likes",
    "Comments",
    "Follows",
    "Mentions",
    "System",
];

export default function NotificationFilter({
    activeFilter,
    setActiveFilter,
}) {
    return (
        <div
            className="
        flex
        flex-wrap
        gap-3
      "
        >
            {filters.map((filter) => {
                const active =
                    activeFilter === filter;

                return (
                    <motion.button
                        key={filter}
                        layout
                        whileTap={{ scale: 0.96 }}
                        whileHover={{ y: -2 }}
                        onClick={() =>
                            setActiveFilter(filter)
                        }
                        className={`
              relative
              overflow-hidden
              rounded-full
              px-5
              py-2.5
              text-sm
              font-medium
              transition-all
              duration-300

              ${active
                                ? "text-white"
                                : "border border-white/10 bg-white/[0.04] text-white/60 hover:bg-white/10 hover:text-white"
                            }
            `}
                    >
                        {active && (
                            <motion.div
                                layoutId="notification-filter"
                                transition={{
                                    type: "spring",
                                    stiffness: 320,
                                    damping: 28,
                                }}
                                className="
                  absolute
                  inset-0
                  rounded-full
                  bg-gradient-to-r
                  from-fuchsia-500
                  via-violet-500
                  to-cyan-500
                "
                            />
                        )}

                        <span className="relative z-10">
                            {filter}
                        </span>
                    </motion.button>
                );
            })}
        </div>
    );
}