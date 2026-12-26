import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  Sparkles,
  Users,
  MapPin,
  UserPlus,
  Check,
  X,
  MessageSquare,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  connectionService,
  followService,
  userService,
} from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import Avatar from "../../components/ui/Avatar";

const SKILL_FILTERS = [
  "All",
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "MySQL",
  "Docker",
];

export default function Explore() {
  const { user: currentUser } = useAuth();
  const [query, setQuery] = useState("");
  const [activeSkill, setActiveSkill] = useState("All");
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchDevelopers = useCallback(async (keyword) => {
    setLoading(true);
    try {
      const res = await userService.search(keyword);
      const list = (Array.isArray(res) ? res : []).filter(
        (u) => u.id !== currentUser?.id
      );
      setDevelopers(list);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load developers"));
    } finally {
      setLoading(false);
    }
  }, [currentUser?.id]);

  useEffect(() => {
    const term = query.trim() || (activeSkill === "All" ? "" : activeSkill);
    const timer = setTimeout(() => fetchDevelopers(term), 250);
    return () => clearTimeout(timer);
  }, [query, activeSkill, fetchDevelopers]);

  const handleConnect = async (dev) => {
    setBusyId(dev.id);
    try {
      const created = await connectionService.sendRequest(dev.id);
      toast.success(`Connection request sent to ${dev.fullName}`);
      setDevelopers((prev) =>
        prev.map((d) =>
          d.id === dev.id
            ? { ...d, connectionStatus: "PENDING_SENT", connectionId: created.id }
            : d
        )
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to send request"));
    } finally {
      setBusyId(null);
    }
  };

  const handleAccept = async (dev) => {
    setBusyId(dev.id);
    try {
      await connectionService.accept(dev.connectionId);
      toast.success(`Connected with ${dev.fullName}`);
      setDevelopers((prev) =>
        prev.map((d) =>
          d.id === dev.id ? { ...d, connectionStatus: "CONNECTED" } : d
        )
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to accept request"));
    } finally {
      setBusyId(null);
    }
  };

  const handleRemoveConnection = async (dev) => {
    setBusyId(dev.id);
    try {
      await connectionService.remove(dev.connectionId);
      toast("Connection updated");
      setDevelopers((prev) =>
        prev.map((d) =>
          d.id === dev.id
            ? { ...d, connectionStatus: "NONE", connectionId: null }
            : d
        )
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update connection"));
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleFollow = async (dev) => {
    setBusyId(`follow-${dev.id}`);
    try {
      if (dev.isFollowing) {
        await followService.unfollow(dev.id);
        toast(`Unfollowed ${dev.fullName}`);
      } else {
        await followService.follow(dev.id);
        toast.success(`Following ${dev.fullName}`);
      }
      setDevelopers((prev) =>
        prev.map((d) =>
          d.id === dev.id
            ? {
                ...d,
                isFollowing: !dev.isFollowing,
                followers: Math.max(0, (d.followers || 0) + (dev.isFollowing ? -1 : 1)),
              }
            : d
        )
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update follow"));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl sm:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-medium text-fuchsia-300">
              <Sparkles size={14} />
              Discover Developers
            </div>
            <h1 className="text-3xl font-black text-white sm:text-4xl">Explore</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/60">
              Find engineers by name, role, location, or technology stack and grow your professional network.
            </p>
          </div>

          <div className="flex w-full max-w-md items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <Search size={18} className="text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search developers, skills, locations..."
              className="w-full bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="text-white/40 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Tech filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          {SKILL_FILTERS.map((skill) => (
            <button
              key={skill}
              onClick={() => {
                setActiveSkill(skill);
                if (skill !== "All") setQuery("");
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                activeSkill === skill && !query.trim()
                  ? "bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white"
                  : "border border-white/10 bg-white/5 text-white/65 hover:border-fuchsia-500/30 hover:text-white"
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </motion.section>

      {/* Developers Grid */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-44 animate-pulse rounded-3xl border border-white/10 bg-white/[0.04]" />
          ))}
        </div>
      ) : developers.length === 0 ? (
        <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-14 text-center backdrop-blur-3xl">
          <Users size={42} className="mx-auto text-white/20" />
          <h3 className="mt-4 text-xl font-bold text-white">No developers matched</h3>
          <p className="mt-2 text-sm text-white/55">
            Try clearing your search or choosing a different skill filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {developers.map((dev) => {
            const status = dev.connectionStatus || "NONE";
            return (
              <motion.article
                key={dev.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-between gap-4 rounded-[28px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-3xl transition hover:border-white/20"
              >
                <div className="flex items-start gap-4">
                  <Link to={`/profile/${dev.username || dev.id}`} className="shrink-0">
                    <Avatar src={dev.profileImage} name={dev.fullName} size="lg" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/profile/${dev.username || dev.id}`}
                      className="block truncate text-lg font-semibold text-white hover:text-fuchsia-300"
                    >
                      {dev.fullName}
                    </Link>
                    <p className="truncate text-xs text-cyan-400">
                      {dev.role || "Software Developer"}
                      {dev.company ? ` @ ${dev.company}` : ""}
                    </p>
                    {dev.location && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-white/45">
                        <MapPin size={12} /> {dev.location}
                      </p>
                    )}
                    {dev.bio && (
                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-white/65">
                        {dev.bio}
                      </p>
                    )}
                    {dev.skills?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {dev.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-fuchsia-500/20 bg-fuchsia-500/10 px-2.5 py-0.5 text-[11px] text-fuchsia-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <div className="flex gap-4 text-xs text-white/50">
                    <span>{dev.followers ?? 0} followers</span>
                    <span>{dev.postsCount ?? 0} posts</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to={`/messages?user=${dev.id}`}
                      aria-label={`Message ${dev.fullName}`}
                      title={`Message ${dev.fullName}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300 transition hover:bg-indigo-500/15 hover:text-indigo-300"
                    >
                      <MessageSquare size={14} />
                    </Link>

                    <button
                      disabled={busyId === `follow-${dev.id}`}
                      onClick={() => handleToggleFollow(dev)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                        dev.isFollowing
                          ? "border border-white/15 bg-white/10 text-white"
                          : "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                      }`}
                    >
                      {dev.isFollowing ? "Following" : "Follow"}
                    </button>

                    {status === "CONNECTED" ? (
                      <button
                        disabled={busyId === dev.id}
                        onClick={() => handleRemoveConnection(dev)}
                        className="inline-flex items-center gap-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300"
                      >
                        <Check size={13} /> Connected
                      </button>
                    ) : status === "PENDING_SENT" ? (
                      <button
                        disabled={busyId === dev.id}
                        onClick={() => handleRemoveConnection(dev)}
                        className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white/65 hover:bg-white/10"
                      >
                        Pending
                      </button>
                    ) : status === "PENDING_RECEIVED" ? (
                      <button
                        disabled={busyId === dev.id}
                        onClick={() => handleAccept(dev)}
                        className="rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-400"
                      >
                        Accept
                      </button>
                    ) : (
                      <button
                        disabled={busyId === dev.id}
                        onClick={() => handleConnect(dev)}
                        className="inline-flex items-center gap-1 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50"
                      >
                        <UserPlus size={13} /> Connect
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
