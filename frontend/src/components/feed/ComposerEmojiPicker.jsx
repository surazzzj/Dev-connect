import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smile } from "lucide-react";

const emojis = [
    "😀",
    "😂",
    "😍",
    "😎",
    "🔥",
    "🚀",
    "💻",
    "⚡",
    "🎉",
    "❤️",
    "👏",
    "🤖",
    "☕",
    "🌙",
    "✨",
    "📦",
];

export default function ComposerEmojiPicker({
    onSelect,
}) {
    const [open, setOpen] = useState(false);

    const handleEmoji = (emoji) => {
        onSelect(emoji);
        setOpen(false);
    };

    return (
        <div className="relative">

            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="
          flex
          items-center
          gap-2
          rounded-xl
          border
          border-white/10
          bg-white/5
          px-4
          py-2
          text-sm
          text-white/70
          transition-all
          duration-300
          hover:border-yellow-400/30
          hover:text-white
        "
            >
                <Smile size={18} />
                Emoji
            </button>

            <AnimatePresence>

                {open && (

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 10,
                            scale: 0.95,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1,
                        }}
                        exit={{
                            opacity: 0,
                            y: 10,
                            scale: 0.95,
                        }}
                        className="
              absolute
              bottom-14
              left-0
              z-50
            grid
grid-cols-6
gap-3
w-[320px]
              rounded-2xl
              border
              border-white/10
              bg-[#111827]
              p-4
              shadow-2xl
            "
                    >
                        {emojis.map((emoji) => (
                            <button
                                key={emoji}
                                type="button"
                                onClick={() => handleEmoji(emoji)}
                                className="
                flex
h-11
w-11
items-center
justify-center
rounded-xl
text-2xl
hover:bg-white/10
transition
                "
                            >
                                {emoji}
                            </button>
                        ))}
                    </motion.div>

                )}

            </AnimatePresence>

        </div>
    );
}