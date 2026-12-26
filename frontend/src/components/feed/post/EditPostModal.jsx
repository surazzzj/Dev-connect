import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

export default function EditPostModal({
    open,
    post,
    onClose,
    onSave,
}) {
    const [content, setContent] = useState("");
    const [link, setLink] = useState("");
    const [language, setLanguage] = useState("Java");
    const [code, setCode] = useState("");

    useEffect(() => {
        if (!post) return;

        setContent(post.content || "");
        setLink(post.link || "");
        setLanguage(post.language || "Java");
        setCode(post.code || "");
    }, [post]);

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

    if (!post) return null;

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
                        className="
              fixed
              left-1/2
              top-1/2
           z-[9999]
              flex
               max-h-[90dvh]
              w-[92%]
              max-w-3xl
              -translate-x-1/2
              -translate-y-1/2
              flex-col
              overflow-hidden
              rounded-[32px]
              border
              border-white/10
              bg-[#0B1020]
              shadow-[0_40px_120px_rgba(0,0,0,0.6)]
              backdrop-blur-3xl
            "
                    >
                        {/* Header */}

                        <div className="flex items-center justify-between border-b border-white/10 p-6">
                            <h2 className="text-2xl font-bold text-white">
                                Edit Post
                            </h2>

                            <button
                                onClick={onClose}
                                className="
                  rounded-xl
                  p-2
                  text-white/60
                  transition
                  hover:bg-white/10
                  hover:text-white
                "
                            >
                                <X size={22} />
                            </button>
                        </div>

                        {/* Body */}

                        <div
                            className="
                flex-1
                space-y-6
                overflow-y-auto
                p-6
              "
                        >

                            {/* Content */}

                            <div>
                                <label className="mb-2 block text-sm text-white/60">
                                    Post Content
                                </label>

                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    className="
                    h-44
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    p-5
                    text-white
                    outline-none
                    placeholder:text-white/30
                    focus:border-fuchsia-500
                  "
                                />
                            </div>

                            {/* Link */}

                            <div>
                                <label className="mb-2 block text-sm text-white/60">
                                    Attached Link
                                </label>

                                <input
                                    value={link}
                                    onChange={(e) => setLink(e.target.value)}
                                    placeholder="https://..."
                                    className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    px-5
                    py-4
                    text-white
                    outline-none
                    placeholder:text-white/30
                    focus:border-cyan-500
                  "
                                />
                            </div>

                            {/* Language */}

                            <div>
                                <label className="mb-2 block text-sm text-white/60">
                                    Language
                                </label>

                                <select
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                    className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-[#111827]
                    px-5
                    py-4
                    text-white
                    outline-none
                  "
                                >
                                    <option>Java</option>
                                    <option>JavaScript</option>
                                    <option>TypeScript</option>
                                    <option>Python</option>
                                    <option>C++</option>
                                    <option>Go</option>
                                </select>
                            </div>

                            {/* Code */}

                            <div>
                                <label className="mb-2 block text-sm text-white/60">
                                    Code
                                </label>

                                <textarea
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    className="
                    h-56
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-[#111827]
                    p-5
                    font-mono
                    text-sm
                    text-white
                    outline-none
                    focus:border-cyan-500
                  "
                                />
                            </div>

                        </div>

                        {/* Footer */}

                        <div className="flex justify-end gap-3 border-t border-white/10 p-6">

                            <button
                                onClick={onClose}
                                className="
                  rounded-xl
                  border
                  border-white/10
                  px-5
                  py-3
                  text-white/70
                  transition
                  hover:bg-white/5
                "
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() =>
                                    onSave({
                                        ...post,
                                        content,
                                        link,
                                        language,
                                        code,
                                        edited: true,
                                    })
                                }
                                className="
                  rounded-xl
                  bg-gradient-to-r
                  from-fuchsia-500
                  to-violet-600
                  px-6
                  py-3
                  font-medium
                  text-white
                "
                            >
                                Save Changes
                            </button>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}