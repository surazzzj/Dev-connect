import { motion } from "framer-motion";
import {
    Heart,
    Bookmark,
    UserPlus,
    Pencil,
    Trash2,
    Rocket,
    Bell,
    X,
} from "lucide-react";

import formatNotificationTime from "../../utils/formatNotificationTime";

const notificationStyles = {
    like: {
        icon: Heart,
        bg: "bg-pink-500/15",
        color: "text-pink-400",
    },

    bookmark: {
        icon: Bookmark,
        bg: "bg-yellow-500/15",
        color: "text-yellow-400",
    },

    follow: {
        icon: UserPlus,
        bg: "bg-cyan-500/15",
        color: "text-cyan-400",
    },

    edit: {
        icon: Pencil,
        bg: "bg-sky-500/15",
        color: "text-sky-400",
    },

    delete: {
        icon: Trash2,
        bg: "bg-red-500/15",
        color: "text-red-400",
    },

    post: {
        icon: Rocket,
        bg: "bg-violet-500/15",
        color: "text-violet-400",
    },

    default: {
        icon: Bell,
        bg: "bg-white/10",
        color: "text-white",
    },
};

export default function NotificationCard({
    notification,
    onRead,
    onDelete,
}) {
    const style =
        notificationStyles[notification.type] ??
        notificationStyles.default;

    const Icon = style.icon;

    return (
        <motion.div
            layout
            whileHover={{
                y: -3,
                scale: 1.01,
            }}
            whileTap={{
                scale: 0.99,
            }}
            transition={{
                duration: 0.2,
            }}
            onClick={() => {
                if (!notification.read) {
                    onRead(notification.id);
                }
            }}
            className="
        group
        relative
        cursor-pointer
        overflow-hidden
        rounded-[26px]
        border
        border-white/10
        bg-white/[0.04]
        p-5
        backdrop-blur-3xl
        transition-all
        duration-300
        hover:border-white/20
        hover:bg-white/[0.06]
        hover:shadow-[0_0_40px_rgba(168,85,247,.08)]
      "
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
            ${style.bg}
          `}
                >
                    <Icon
                        size={22}
                        className={style.color}
                    />
                </div>

                {/* Content */}

                <div className="min-w-0 flex-1">

                    <div className="flex items-start justify-between gap-4">

                        <div>

                            <h3 className="font-semibold text-white">
                                {notification.title}
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-white/60">
                                {notification.message}
                            </p>

                            <p className="mt-3 text-xs text-white/35">
                                {formatNotificationTime(
                                    notification.createdAt
                                )}
                            </p>

                        </div>

                        <div className="flex items-center gap-3">

                            {!notification.read && (
                                <motion.span
                                    initial={{
                                        scale: 0,
                                    }}
                                    animate={{
                                        scale: 1,
                                    }}
                                    className="
                    h-3
                    w-3
                    rounded-full
                    bg-cyan-400
                  "
                                />
                            )}

                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete(notification.id);
                                }}
                                className="
                  rounded-lg
                  p-2
                  text-white/35
                  opacity-0
                  transition-all
                  hover:bg-white/5
                  hover:text-red-400
                  group-hover:opacity-100
                "
                            >
                                <X size={16} />
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </motion.div>
    );
}