import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function FloatingHearts({
    visible,
}) {
    return (
        <AnimatePresence>
            {visible && (
                <>
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{
                                opacity: 1,
                                y: 0,
                                scale: 0.6,
                                x: 0,
                            }}
                            animate={{
                                opacity: 0,
                                y: -70,
                                x:
                                    (i - 3) *
                                    12,
                                scale: 1.2,
                            }}
                            exit={{
                                opacity: 0,
                            }}
                            transition={{
                                duration: 0.8,
                                delay:
                                    i * 0.03,
                            }}
                            className="
                absolute
                left-1/2
                top-1/2
                pointer-events-none
              "
                        >
                            <Heart
                                size={16}
                                className="
                  fill-pink-500
                  text-pink-500
                "
                            />
                        </motion.div>
                    ))}
                </>
            )}
        </AnimatePresence>
    );
}