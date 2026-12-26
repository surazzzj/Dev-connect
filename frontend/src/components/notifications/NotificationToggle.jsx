import { motion } from "framer-motion";

export default function NotificationToggle({
    label,
    description,
    checked,
    onChange,
}) {
    return (
        <div
            className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-white/10
        bg-white/[0.04]
        p-5
      "
        >
            <div>

                <h3 className="font-medium text-white">
                    {label}
                </h3>

                <p className="mt-1 text-sm text-white/50">
                    {description}
                </p>

            </div>

            <button
                onClick={onChange}
                className={`
          relative
          flex
          h-7
          w-14
          items-center
          rounded-full
          transition-all
          duration-300

          ${checked
                        ? "bg-fuchsia-500"
                        : "bg-white/10"
                    }
        `}
            >
                <motion.div
                    layout
                    transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 28,
                    }}
                    className={`
            absolute
            h-6
            w-6
            rounded-full
            bg-white
            shadow-lg
            ${checked
                            ? "right-0.5"
                            : "left-0.5"
                        }
          `}
                />
            </button>
        </div>
    );
}