import { motion } from "framer-motion";
import { BellOff } from "lucide-react";

export default function NotificationEmpty({
    filter,
}) {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            className="
        flex
        flex-col
        items-center
        justify-center
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.04]
        py-20
        text-center
        backdrop-blur-3xl
      "
        >
            <div
                className="
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-full
          bg-white/5
        "
            >
                <BellOff
                    size={36}
                    className="text-white/35"
                />
            </div>

            <h2 className="mt-8 text-2xl font-bold text-white">
                Nothing here yet
            </h2>

            <p className="mt-3 max-w-md leading-7 text-white/55">
                {filter === "All"
                    ? "You don't have any notifications yet."
                    : `No ${filter.toLowerCase()} notifications found.`}
            </p>
        </motion.div>
    );
}