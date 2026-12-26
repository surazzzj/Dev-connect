import { motion } from "framer-motion";
import {
    Phone,
    Video,
    MoreVertical,
} from "lucide-react";

export default function ConversationHeader({
    chat,
}) {
    return (
        <header
            className="
        flex
        items-center
        justify-between
        border-b
        border-white/10
        px-4
        py-4
        sm:px-6
      "
        >
            {/* Left */}

            <div className="flex items-center gap-4">

                <div className="relative">

                    <img
                        src={chat.avatar}
                        alt={chat.name}
                        className="
              h-12
              w-12
              rounded-full
              object-cover
            "
                    />

                    {chat.online && (
                        <span
                            className="
                absolute
                bottom-0
                right-0
                h-3.5
                w-3.5
                rounded-full
                border-2
                border-[#0B1020]
                bg-emerald-400
              "
                        />
                    )}

                </div>

                <div>

                    <h2 className="font-semibold text-white">
                        {chat.name}
                    </h2>

                    <p
                        className={`
              mt-1
              text-sm
              ${chat.typing
                                ? "text-cyan-400"
                                : "text-white/50"
                            }
            `}
                    >
                        {chat.typing
                            ? "Typing..."
                            : chat.online
                                ? "Online"
                                : chat.lastSeen}
                    </p>

                </div>

            </div>

            {/* Right */}

            <div className="flex items-center gap-2">

                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-white/10
            bg-white/5
            text-white/70
            transition
            hover:bg-white/10
            hover:text-white
          "
                >
                    <Phone size={18} />
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-white/10
            bg-white/5
            text-white/70
            transition
            hover:bg-white/10
            hover:text-white
          "
                >
                    <Video size={18} />
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            border
            border-white/10
            bg-white/5
            text-white/70
            transition
            hover:bg-white/10
            hover:text-white
          "
                >
                    <MoreVertical size={18} />
                </motion.button>

            </div>
        </header>
    );
}