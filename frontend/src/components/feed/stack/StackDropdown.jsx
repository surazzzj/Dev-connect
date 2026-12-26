import { motion } from "framer-motion";

import technologyData from "./technologies";

export default function StackDropdown({
    technologies,
    onSelect,
}) {
    if (!technologies.length) return null;

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 8,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            className="
                mt-3
                max-h-60
                overflow-y-auto
                rounded-2xl
                border
                border-white/10
                bg-[#111827]
                p-2
            "
        >
            {technologies.map((techName) => {

                const tech = technologyData[techName];

                return (
                    <button
                        key={techName}
                        onClick={() => onSelect(techName)}
                        className="
                            flex
                            w-full
                            items-center
                            gap-3
                            rounded-xl
                            px-4
                            py-3
                            text-left
                            text-white/70
                            transition-all
                            duration-300
                            hover:bg-white/5
                            hover:text-white
                        "
                    >
                        {tech?.logo && (
                            <img
                                src={tech.logo}
                                alt={techName}
                                className="h-5 w-5 shrink-0"
                            />
                        )}

                        <span>{techName}</span>
                    </button>
                );
            })}
        </motion.div>
    );
}