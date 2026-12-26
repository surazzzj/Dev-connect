import { useContext, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  CheckCheck,
  Trash2,
  Bell,
  ArrowRight,
  Heart,
  MessageCircle,
  UserPlus,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { AppContext } from "../../context/AppContext";
import formatTimeAgo from "../../utils/formatTimeAgo";

const STYLE_MAP = {
  like: { icon: Heart, cls: "bg-pink-500/15 text-pink-400" },
  comment: { icon: MessageCircle, cls: "bg-sky-500/15 text-sky-400" },
  follow: { icon: UserPlus, cls: "bg-indigo-500/15 text-indigo-400" },
  connection_request: { icon: Users, cls: "bg-amber-500/15 text-amber-400" },
  connection_accepted: { icon: Users, cls: "bg-emerald-500/15 text-emerald-400" },
};

export default function NotificationDropdown({ onClose }) {
  const navigate = useNavigate();
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications,
  } = useContext(AppContext);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, [onClose]);

  const handleOpenItem = (item) => {
    if (!item.read) markNotificationRead(item.id);
    if (item.type === "connection_request" || item.type === "connection_accepted") {
      navigate("/connections");
    } else if (item.postId) {
      navigate(`/feed#post-${item.postId}`);
    } else if (item.senderId) {
      navigate(`/profile/${item.senderId}`);
    }
    onClose();
  };

  return (
    <motion.div
      ref={dropdownRef}
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.97 }}
      transition={{ duration: 0.14 }}
      className="absolute right-0 top-12 z-[120] w-[340px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0F1522] shadow-2xl sm:w-[380px]"
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
        <h2 className="font-heading text-sm font-bold text-slate-50">
          Notifications
        </h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            title="Mark all as read"
            onClick={markAllNotificationsRead}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/[0.06] hover:text-indigo-300"
          >
            <CheckCheck size={16} />
          </button>
          <button
            type="button"
            title="Clear all"
            onClick={clearNotifications}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/[0.06] hover:text-red-400"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="max-h-[360px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="py-12 text-center">
            <Bell size={28} className="mx-auto text-slate-600" />
            <p className="mt-3 text-sm font-medium text-slate-300">All caught up</p>
            <p className="mt-1 text-xs text-slate-500">New activity will show up here.</p>
          </div>
        ) : (
          notifications.slice(0, 12).map((item) => {
            const meta = STYLE_MAP[item.type] || {
              icon: Bell,
              cls: "bg-white/[0.06] text-slate-300",
            };
            const Icon = meta.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenItem(item)}
                className={`flex w-full items-start gap-3 border-b border-white/[0.05] px-4 py-3.5 text-left transition hover:bg-white/[0.04] ${
                  !item.read ? "bg-indigo-500/[0.06]" : ""
                }`}
              >
                <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${meta.cls}`}>
                  <Icon size={16} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-5 text-slate-200">{item.message}</p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {formatTimeAgo(item.createdAt)}
                  </p>
                </div>

                {!item.read && (
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-400" />
                )}
              </button>
            );
          })
        )}
      </div>

      <button
        type="button"
        onClick={() => {
          navigate("/notifications");
          onClose();
        }}
        className="flex w-full items-center justify-center gap-1.5 border-t border-white/[0.08] py-3 text-xs font-semibold text-indigo-400 transition hover:bg-white/[0.04]"
      >
        View all notifications
        <ArrowRight size={13} />
      </button>
    </motion.div>
  );
}
