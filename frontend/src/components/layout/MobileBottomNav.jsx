import { useContext } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Newspaper,
  MessageSquare,
  Bell,
  User,
} from "lucide-react";

import { AppContext } from "../../context/AppContext";

export default function MobileBottomNav() {
  const { unreadNotifications, unreadMessages } = useContext(AppContext);

  const items = [
    { icon: LayoutDashboard, label: "Home", path: "/dashboard" },
    { icon: Newspaper, label: "Feed", path: "/feed" },
    {
      icon: MessageSquare,
      label: "Chat",
      path: "/messages",
      badge: unreadMessages,
    },
    {
      icon: Bell,
      label: "Alerts",
      path: "/notifications",
      badge: unreadNotifications,
    },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.08] bg-[#090d16]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl xl:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-around py-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) =>
                `relative flex flex-col items-center gap-1 rounded-xl px-4 py-1.5 transition ${
                  isActive ? "text-indigo-400" : "text-slate-400"
                }`
              }
            >
              <div className="relative">
                <Icon size={20} />
                {item.badge > 0 && (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-500 px-1 text-[9px] font-bold text-white">
                    {item.badge > 9 ? "9+" : item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
