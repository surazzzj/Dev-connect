import { motion } from "framer-motion";
import {
    Heart,
    MessageCircle,
    UserPlus,
    GitFork,
    Star,
    Bell,
    CheckCheck,
} from "lucide-react";

import formatTimeAgo from "../../utils/formatTimeAgo";

const icons = {
    like: Heart,
    comment: MessageCircle,
    follow: UserPlus,
    fork: GitFork,
    star: Star,
    system: Bell,
};

const colors = {
    like: "text-pink-400 bg-pink-500/10",
    comment: "text-cyan-400 bg-cyan-500/10",
    follow: "text-violet-400 bg-violet-500/10",
    fork: "text-emerald-400 bg-emerald-500/10",
    star: "text-yellow-400 bg-yellow-500/10",
    system: "text-white bg-white/10",
};

export default function NotificationCard({
    notification,
    onRead,
}) {
    const Icon =
        icons[notification.type] || Bell;

    const color =
        colors[notification.type] ||
        colors.system;

    return (
        <motion.div
            layout
            whileHover={{
                y: -3,
            }}
            transition={{
                duration: 0.2,
            }}
            className={`
        rounded-[26px]
        border
        p-5
        backdrop-blur-3xl
        transition-all
        duration-300

        ${notification.read
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-fuchsia-500/20 bg-fuchsia-500/[0.08]"
                }
      `}
        >
            <div className="flex items-start gap-4">

                {/* Icon */}

                <div
                    className={`
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            ${color}
          `}
                >
                    <Icon size={22} />
                </div>

                {/* Content */}

                <div className="flex-1">

                    <div className="flex items-center justify-between">

                        <h3 className="font-semibold text-white">
                            {notification.title}
                        </h3>

                        <span className="text-xs text-white/40">
                            {formatTimeAgo(notification.createdAt)}
                        </span>

                    </div>

                    <p className="mt-2 leading-7 text-white/60">
                        {notification.description}
                    </p>

                    {!notification.read && (
                        <button
                            onClick={() => onRead(notification.id)}
                            className="
                mt-5
                flex
                items-center
                gap-2
                rounded-xl
                bg-white/5
                px-4
                py-2
                text-sm
                text-white/70
                transition
                hover:bg-white/10
              "
                        >
                            <CheckCheck size={16} />
                            Mark as read
                        </button>
                    )}

                </div>

            </div>
        </motion.div>
    );
}