import { useContext, useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

import { AppContext } from "../../context/AppContext";
import NotificationDropdown from "./NotificationDropdown";

export default function NotificationBell() {
  const { unreadNotifications } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Notifications"
        className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0F1522] text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
      >
        <Bell size={17} />
        {unreadNotifications > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-500 px-1 text-[9px] font-bold text-white">
            {unreadNotifications > 99 ? "99+" : unreadNotifications}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && <NotificationDropdown onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
