import { useContext, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Heart,
  MessageCircle,
  UserPlus,
  Users,
  Trash2,
  CheckCheck,
} from "lucide-react";

import { AppContext } from "../../context/AppContext";
import formatTimeAgo from "../../utils/formatTimeAgo";

export default function Notifications() {
  const {
    notifications,
    notificationsLoading,
    markNotificationRead,
    markAllNotificationsRead,
    deleteNotification,
    clearNotifications,
  } = useContext(AppContext);

  const [filter, setFilter] = useState("All");

  const filteredNotifications = useMemo(() => {
    if (filter === "Unread") {
      return notifications.filter((n) => !n.read);
    }
    return notifications;
  }, [filter, notifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const iconMap = {
    like: Heart,
    comment: MessageCircle,
    follow: UserPlus,
    connection_request: Users,
    connection_accepted: Users,
    system: Bell,
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-[30px] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-3xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white sm:text-4xl">Notifications</h1>
            <p className="mt-2 text-sm text-white/60">
              Stay updated with likes, comments, follows, and connection activity.
            </p>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={markAllNotificationsRead}
              disabled={unreadCount === 0}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/75 transition hover:bg-white/10 disabled:opacity-40"
            >
              <CheckCheck size={17} />
              Mark all read
            </button>

            <button
              onClick={clearNotifications}
              disabled={notifications.length === 0}
              className="flex items-center gap-2 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm text-red-300 transition hover:bg-red-500/20 disabled:opacity-40"
            >
              <Trash2 size={17} />
              Clear
            </button>
          </div>
        </div>

        <div className="mt-6 flex gap-2.5">
          {["All", "Unread"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                filter === item
                  ? "bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white"
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              {item}
              {item === "Unread" && unreadCount > 0 && ` (${unreadCount})`}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {notificationsLoading ? (
          <div className="flex justify-center py-12">
            <div className="h-9 w-9 animate-spin rounded-full border-2 border-fuchsia-500/20 border-t-fuchsia-500" />
          </div>
        ) : (
          <AnimatePresence>
            {filteredNotifications.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-[30px] border border-white/10 bg-white/[0.05] p-16 text-center backdrop-blur-3xl"
              >
                <Bell size={44} className="mx-auto text-white/25" />
                <h3 className="mt-5 text-2xl font-bold text-white">You&apos;re all caught up</h3>
                <p className="mt-2 text-sm text-white/50">New activity will appear here.</p>
              </motion.div>
            ) : (
              filteredNotifications.map((notification) => {
                const Icon = iconMap[notification.type] || Bell;
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    onClick={() => {
                      if (!notification.read) {
                        markNotificationRead(notification.id);
                      }
                    }}
                    className={`cursor-pointer rounded-[26px] border p-5 backdrop-blur-3xl transition ${
                      notification.read
                        ? "border-white/10 bg-white/[0.04]"
                        : "border-fuchsia-500/25 bg-fuchsia-500/10"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl bg-indigo-500/15 p-2.5">
                        <Icon size={18} className="text-indigo-300" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-heading text-sm font-bold text-slate-50">{notification.title}</p>
                          {!notification.read && (
                            <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                              New
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-slate-300">{notification.message}</p>
                        <p className="mt-1.5 text-xs text-slate-500">
                          {formatTimeAgo(notification.createdAt)}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteNotification(notification.id);
                        }}
                        aria-label="Delete notification"
                        className="rounded-xl p-2 text-white/35 transition hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
