import { useContext } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Newspaper,
  FolderGit2,
  Compass,
  Users,
  SquarePen,
  MessageSquare,
  Bell,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { AppContext } from "../../context/AppContext";

export default function LeftSidebar() {
  const { logout } = useAuth();
  const { unreadNotifications, unreadMessages } = useContext(AppContext);
  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Feed", icon: Newspaper, path: "/feed" },
    { name: "Projects", icon: FolderGit2, path: "/projects" },
    { name: "Explore", icon: Compass, path: "/explore" },
    { name: "Connections", icon: Users, path: "/connections" },
    {
      name: "Messages",
      icon: MessageSquare,
      path: "/messages",
      badge: unreadMessages,
    },
    {
      name: "Notifications",
      icon: Bell,
      path: "/notifications",
      badge: unreadNotifications,
    },
    { name: "Create post", icon: SquarePen, path: "/create" },
    { name: "Profile", icon: User, path: "/profile" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out");
    navigate("/login");
  };

  return (
    <aside className="sticky top-24 hidden h-[calc(100vh-7.5rem)] w-[236px] shrink-0 xl:block">
      <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0F1522] p-3">
        <nav className="space-y-1 overflow-y-auto">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/profile"}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-500/15 text-white ring-1 ring-inset ring-indigo-500/25"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon
                        size={17}
                        className={isActive ? "text-indigo-400" : "text-slate-400"}
                      />
                      <span>{item.name}</span>
                    </div>
                    {item.badge > 0 && (
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-indigo-500 px-1.5 text-[10px] font-bold text-white">
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2.5 pt-4">
          <div className="rounded-xl border border-white/[0.08] bg-[#141B2D] p-3.5">
            <p className="font-heading text-xs font-bold text-slate-100">
              Complete your profile
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Add skills and links so engineers can find and connect with you.
            </p>
            <Link
              to="/settings"
              className="mt-3 block w-full rounded-lg border border-white/[0.08] bg-white/[0.05] py-1.5 text-center text-xs font-medium text-slate-200 transition hover:bg-white/[0.1]"
            >
              Edit profile
            </Link>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut size={14} />
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
