import { useState, useRef, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  MessageSquare,
  Plus,
  Terminal,
  User,
  Settings,
  Users,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";

import NotificationBell from "../navbar/NotificationBell";
import Avatar from "../ui/Avatar";
import { useAuth } from "../../context/AuthContext";
import { AppContext } from "../../context/AppContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { unreadMessages } = useContext(AppContext);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    toast.success("Signed out");
    navigate("/login");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-[#090d16]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/dashboard" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-500/30">
            <Terminal size={18} strokeWidth={2.2} />
          </div>
          <span className="font-heading text-lg font-extrabold tracking-tight text-slate-50">
            DevConnect
          </span>
        </Link>

        {/* Global Search */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-md flex-1 items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0F1522] px-3.5 py-2 transition focus-within:border-indigo-500/50 md:flex"
        >
          <Search size={16} className="shrink-0 text-slate-500" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search developers, posts, skills..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
        </form>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => navigate("/create")}
            className="hidden h-9 items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 text-xs font-semibold text-white transition hover:bg-indigo-500 sm:inline-flex"
          >
            <Plus size={15} />
            <span>New post</span>
          </button>

          <button
            type="button"
            onClick={() => navigate("/messages")}
            aria-label="Messages"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0F1522] text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
          >
            <MessageSquare size={17} />
            {unreadMessages > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-500 px-1 text-[9px] font-bold text-white">
                {unreadMessages > 9 ? "9+" : unreadMessages}
              </span>
            )}
          </button>

          <NotificationBell />

          {/* Account Menu */}
          <div className="relative ml-1" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Account menu"
              className="flex items-center rounded-full transition hover:opacity-90"
            >
              <Avatar
                src={user?.profileImage}
                name={user?.fullName || "Dev"}
                size="sm"
              />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  className="absolute right-0 top-12 z-[120] w-56 overflow-hidden rounded-xl border border-white/[0.1] bg-[#0F1522] p-1.5 shadow-2xl"
                >
                  <div className="border-b border-white/[0.08] px-3 py-2.5">
                    <p className="truncate text-sm font-semibold text-slate-50">
                      {user?.fullName}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      {user?.email}
                    </p>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                    >
                      <User size={15} /> My profile
                    </Link>
                    <Link
                      to="/connections"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                    >
                      <Users size={15} /> Connections
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                    >
                      <Settings size={15} /> Settings
                    </Link>
                  </div>

                  <div className="border-t border-white/[0.08] pt-1">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-300 transition hover:bg-red-500/10"
                    >
                      <LogOut size={15} /> Sign out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
