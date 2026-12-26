import { motion } from "framer-motion";

export default function PostSkeleton() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
                repeat: Infinity,
                repeatType: "reverse",
                duration: 1,
            }}
            className="
        overflow-hidden
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.05]
        p-6
        backdrop-blur-3xl
      "
        >
            {/* Header */}

            <div className="flex items-center gap-4">

                <div className="h-12 w-12 rounded-full bg-white/10" />

                <div className="flex-1">

                    <div className="h-4 w-40 rounded bg-white/10" />

                    <div className="mt-3 h-3 w-28 rounded bg-white/10" />

                </div>

            </div>

            {/* Content */}

            <div className="mt-8 space-y-3">

                <div className="h-4 rounded bg-white/10" />

                <div className="h-4 w-11/12 rounded bg-white/10" />

                <div className="h-4 w-3/4 rounded bg-white/10" />

            </div>

            {/* Image */}

            <div
                className="
          mt-8
          h-72
          rounded-3xl
          bg-white/10
        "
            />

            {/* Footer */}

            <div className="mt-8 flex justify-between">

                <div className="flex gap-6">

                    <div className="h-6 w-14 rounded bg-white/10" />

                    <div className="h-6 w-14 rounded bg-white/10" />

                    <div className="h-6 w-14 rounded bg-white/10" />

                </div>

                <div className="h-6 w-8 rounded bg-white/10" />

            </div>
        </motion.div>
    );
}