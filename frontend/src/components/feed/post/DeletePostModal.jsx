import { AnimatePresence, motion } from "framer-motion";
import { TriangleAlert } from "lucide-react";
import { useEffect } from "react";

export default function DeletePostModal({
    open,
    onClose,
    onConfirm,
}) {
    useEffect(() => {
        if (!open) return;

        const scrollbarWidth =
            window.innerWidth - document.documentElement.clientWidth;

        const html = document.documentElement;
        const body = document.body;

        const prevHtmlOverflow = html.style.overflow;
        const prevBodyOverflow = body.style.overflow;
        const prevBodyPaddingRight = body.style.paddingRight;

        html.style.overflow = "hidden";
        body.style.overflow = "hidden";

        if (scrollbarWidth > 0) {
            body.style.paddingRight = `${scrollbarWidth}px`;
        }

        return () => {
            html.style.overflow = prevHtmlOverflow;
            body.style.overflow = prevBodyOverflow;
            body.style.paddingRight = prevBodyPaddingRight;
        };
    }, [open]);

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
  top-0
  left-0
  w-screen
  h-screen
  z-[9998]
  bg-black/70
  backdrop-blur-md
"
                    />

                    {/* Modal */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        transition={{
                            duration: 0.22,
                        }}
                        className="
              fixed
              left-1/2
              top-1/2
            z-[9999]
              w-[92%]
              max-w-md
              -translate-x-1/2
              -translate-y-1/2
              rounded-[30px]
              border
              border-red-500/20
              bg-[#0B1020]
              p-7
              shadow-[0_40px_120px_rgba(0,0,0,0.6)]
              backdrop-blur-3xl
            "
                    >
                        <div className="flex flex-col items-center text-center">

                            <div
                                className="
                  mb-5
                  rounded-full
                  bg-red-500/10
                  p-4
                "
                            >
                                <TriangleAlert
                                    size={34}
                                    className="text-red-400"
                                />
                            </div>

                            <h2 className="text-2xl font-bold text-white">
                                Delete Post?
                            </h2>

                            <p className="mt-3 leading-7 text-white/60">
                                This action cannot be undone.
                                The post will be permanently removed.
                            </p>

                        </div>

                        <div className="mt-8 flex gap-4">

                            <button
                                onClick={onClose}
                                className="
                  flex-1
                  rounded-2xl
                  border
                  border-white/10
                  py-3
                  text-white/70
                  transition
                  hover:bg-white/5
                "
                            >
                                Cancel
                            </button>

                            <button
                                onClick={onConfirm}
                                className="
                  flex-1
                  rounded-2xl
                  bg-gradient-to-r
                  from-red-500
                  to-rose-600
                  py-3
                  font-semibold
                  text-white
                  transition
                  hover:scale-[1.02]
                "
                            >
                                Delete
                            </button>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}