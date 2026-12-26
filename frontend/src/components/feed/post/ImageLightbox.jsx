import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

export default function ImageLightbox({
    open,
    image,
    onClose,
}) {
    useEffect(() => {
        if (!open) return;

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            document.body.style.overflow =
                previousOverflow;

            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <>
                    {/* Overlay */}

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="
              fixed
              inset-0
              z-[100]
              bg-black/80
              backdrop-blur-md
            "
                    />

                    {/* Image */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.85,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.9,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        className="
              fixed
              inset-0
              z-[110]
              flex
              items-center
              justify-center
              p-8
            "
                    >
                        <img
                            src={image}
                            alt=""
                            onClick={(e) =>
                                e.stopPropagation()
                            }
                            className="
                max-h-[90vh]
                max-w-[90vw]
                rounded-3xl
                object-contain
                shadow-2xl
              "
                        />

                        <button
                            onClick={onClose}
                            className="
                absolute
                right-8
                top-8
                rounded-full
                bg-white/10
                p-3
                text-white
                backdrop-blur-xl
                transition
                hover:bg-white/20
              "
                        >
                            <X size={24} />
                        </button>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}