import { AnimatePresence, motion } from "framer-motion";

import technologies from "../../data/technologies";

export default function ComposerHashtags({
    tags,
    visible,
    onSelect,
}) {
    return (
        <AnimatePresence>

            {visible && tags.length > 0 && (

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 8,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        y: 8,
                    }}
                    className="
            absolute
            left-0
            right-0
            top-full
            z-50
            mt-3
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#111827]
            shadow-2xl
          "
                >

                    {tags.map((tag) => {

                        const tech = technologies[tag];

                        return (
                            <button
                                key={tag}
                                type="button"
                                onClick={() => onSelect(tag)}
                                className="
                  flex
                  w-full
                  items-center
                  gap-3
                  px-4
                  py-3
                  text-left
                  transition
                  hover:bg-white/5
                "
                            >

                                {tech && (
                                    <img
                                        src={tech.logo}
                                        alt={tag}
                                        className="h-5 w-5"
                                    />
                                )}

                                <span className="text-white">
                                    #{tag}
                                </span>

                            </button>
                        );

                    })}

                </motion.div>

            )}

        </AnimatePresence>
    );
}