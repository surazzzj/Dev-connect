import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  Users,
  Heart,
  UserPlus,
  Bell,
  ArrowRight,
  Sparkles,
  SquarePen,
  Compass,
  Clock,
  Check,
  AlertCircle,
  RefreshCw,
  Flame,
  FolderGit2,
  Award,
} from "lucide-react";
import toast from "react-hot-toast";

import { userService, connectionService } from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import { normalizeNotification, normalizePost } from "../../utils/formatters";
import formatTimeAgo from "../../utils/formatTimeAgo";
import Avatar from "../../components/ui/Avatar";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [journey, setJourney] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [res, journeyRes] = await Promise.all([
        userService.getDashboard(),
        userService.getJourney().catch(() => null),
      ]);
      setData(res);
      setJourney(journeyRes);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load dashboard"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleConnect = async (dev) => {
    setBusyId(dev.id);
    try {
      await connectionService.sendRequest(dev.id);
      toast.success(`Connection request sent to ${dev.fullName}`);
      setData((prev) =>
        prev
          ? {
              ...prev,
              pendingSentCount: (prev.pendingSentCount || 0) + 1,
              suggestedDevelopers: prev.suggestedDevelopers.map((d) =>
                d.id === dev.id ? { ...d, connectionStatus: "PENDING_SENT" } : d
              ),
            }
          : prev
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not send connection request"));
    } finally {
      setBusyId(null);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="h-44 animate-pulse rounded-[32px] border border-white/10 bg-white/[0.04]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-3xl border border-white/10 bg-white/[0.04]" />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-[30px] border border-white/10 bg-white/[0.04]" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-2xl rounded-[30px] border border-red-500/25 bg-red-500/10 p-10 text-center">
        <AlertCircle size={40} className="mx-auto text-red-400" />
        <h2 className="mt-4 text-xl font-bold text-white">Couldn&apos;t load dashboard</h2>
        <p className="mt-2 text-sm text-white/60">{error || "Please try again."}</p>
        <button
          onClick={loadDashboard}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20"
        >
          <RefreshCw size={16} />
          Retry
        </button>
      </div>
    );
  }

  const user = data.user || {};
  const recentPosts = (data.recentPosts || []).map((p) => normalizePost(p, user.id));
  const recentActivity = (data.recentActivity || []).map(normalizeNotification);

  const stats = [
    {
      label: "Your Posts",
      value: data.postsCount ?? 0,
      icon: FileText,
      accent: "from-fuchsia-500/20 to-violet-500/20 text-fuchsia-300",
      to: "/profile",
    },
    {
      label: "Connections",
      value: data.connectionsCount ?? 0,
      icon: Users,
      accent: "from-cyan-500/20 to-blue-500/20 text-cyan-300",
      to: "/connections",
    },
    {
      label: "Followers",
      value: data.followersCount ?? 0,
      icon: UserPlus,
      accent: "from-emerald-500/20 to-teal-500/20 text-emerald-300",
      to: "/profile",
    },
    {
      label: "Likes Received",
      value: data.likesReceived ?? 0,
      icon: Heart,
      accent: "from-pink-500/20 to-rose-500/20 text-pink-300",
      to: "/feed",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      {/* Welcome Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1522] p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar src={user.profileImage} name={user.fullName} size="xl" online />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
                <Sparkles size={12} />
                Developer Dashboard
              </div>
              <h1 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
                Welcome back, {user.fullName?.split(" ")[0] || "Developer"}
              </h1>
              <p className="mt-1 text-sm text-white/60">
                {user.role || "Software Developer"}
                {user.location ? ` • ${user.location}` : ""}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/create"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <SquarePen size={16} />
              New post
            </Link>
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-white/[0.08]"
            >
              <Compass size={16} />
              Discover devs
            </Link>
          </div>
        </div>

        {(data.pendingIncomingCount > 0 || data.unreadNotifications > 0) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
            {data.pendingIncomingCount > 0 && (
              <Link
                to="/connections"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/25 bg-cyan-500/10 px-4 py-2 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
              >
                <Users size={14} />
                {data.pendingIncomingCount} pending connection{" "}
                {data.pendingIncomingCount === 1 ? "request" : "requests"}
                <ArrowRight size={13} />
              </Link>
            )}
            {data.unreadNotifications > 0 && (
              <Link
                to="/notifications"
                className="inline-flex items-center gap-2 rounded-xl border border-fuchsia-500/25 bg-fuchsia-500/10 px-4 py-2 text-xs font-medium text-fuchsia-200 transition hover:bg-fuchsia-500/20"
              >
                <Bell size={14} />
                {data.unreadNotifications} unread{" "}
                {data.unreadNotifications === 1 ? "notification" : "notifications"}
                <ArrowRight size={13} />
              </Link>
            )}
          </div>
        )}
      </motion.section>

      {/* Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} to={stat.to}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-3xl transition hover:border-white/20"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${stat.accent}`}>
                    <Icon size={20} />
                  </div>
                  <ArrowRight size={15} className="text-white/30" />
                </div>
                <p className="mt-4 text-3xl font-black text-white">
                  {stat.value.toLocaleString()}
                </p>
                <p className="mt-1 text-sm text-white/55">{stat.label}</p>
              </motion.div>
            </Link>
          );
        })}
      </section>

      {/* Developer Journey (Real Contribution Heatmap & Achievements) */}
      {journey && (
        <section className="grid gap-5 rounded-2xl border border-white/[0.08] bg-[#0F1522] p-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-50">
                  <Flame size={18} className="text-indigo-400" />
                  Developer Journey
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Real activity over the last 12 weeks ({journey.activeDays} active days · {journey.currentStreak}-day streak)
                </p>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/[0.07]"
              >
                <FolderGit2 size={13} /> {data.projectsCount ?? journey.projectsCount} projects
              </Link>
            </div>

            <div className="overflow-x-auto pb-1">
              <div className="grid min-w-[460px] grid-flow-col grid-rows-7 gap-1.5">
                {(journey.heatmap || []).map((cell) => {
                  const intensity =
                    cell.count === 0
                      ? "bg-white/[0.05]"
                      : cell.count === 1
                        ? "bg-indigo-500/40"
                        : cell.count === 2
                          ? "bg-indigo-500/70"
                          : "bg-indigo-400";
                  return (
                    <div
                      key={cell.date}
                      title={`${cell.date}: ${cell.count} contribution${cell.count === 1 ? "" : "s"}`}
                      className={`h-3.5 w-3.5 rounded-[3px] ${intensity}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/[0.08] pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <h3 className="flex items-center gap-1.5 font-heading text-sm font-bold text-slate-100">
              <Award size={15} className="text-indigo-400" />
              Achievements
            </h3>
            <div className="space-y-2">
              {(journey.achievements || []).map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-start gap-2.5 rounded-xl border p-2.5 ${
                    ach.unlocked
                      ? "border-indigo-500/30 bg-indigo-500/10"
                      : "border-white/[0.05] bg-white/[0.02] opacity-60"
                  }`}
                >
                  <Check
                    size={14}
                    className={`mt-0.5 shrink-0 ${
                      ach.unlocked ? "text-emerald-400" : "text-slate-600"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-100">{ach.title}</p>
                    <p className="text-[11px] text-slate-400">{ach.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Posts */}
        <section className="space-y-4 rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Recent Community Posts</h2>
            <Link
              to="/feed"
              className="flex items-center gap-1 text-sm font-medium text-fuchsia-400 hover:text-fuchsia-300"
            >
              View feed <ArrowRight size={15} />
            </Link>
          </div>

          {recentPosts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
              <FileText size={32} className="mx-auto text-white/20" />
              <p className="mt-3 text-sm text-white/60">No posts yet. Be the first to share something!</p>
              <Link
                to="/create"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-fuchsia-500/20 px-4 py-2 text-xs font-semibold text-fuchsia-300 hover:bg-fuchsia-500/30"
              >
                Create Post
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/feed#post-${post.id}`}
                  className="block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar src={post.avatar} name={post.author} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">{post.author}</p>
                        <p className="text-xs text-white/45">{formatTimeAgo(post.createdAt)}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-3 text-xs text-white/50">
                      <span className="flex items-center gap-1">
                        <Heart size={13} className={post.liked ? "fill-pink-500 text-pink-500" : ""} />
                        {post.likes}
                      </span>
                      <span>{post.comments} comments</span>
                    </div>
                  </div>
                  {post.content && (
                    <p className="mt-3 line-clamp-2 text-sm text-white/75">{post.content}</p>
                  )}
                  {post.stack?.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {post.stack.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-fuchsia-500/10 px-2.5 py-0.5 text-[11px] text-fuchsia-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Right Column: Activity + Suggested */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <section className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Recent Activity</h2>
              <Link to="/notifications" className="text-xs text-fuchsia-400 hover:underline">
                All
              </Link>
            </div>

            {recentActivity.length === 0 ? (
              <div className="py-8 text-center">
                <Clock size={28} className="mx-auto text-white/20" />
                <p className="mt-2 text-xs text-white/45">No recent activity yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentActivity.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-start gap-3 rounded-2xl border p-3 text-xs ${
                      item.read
                        ? "border-white/5 bg-white/[0.02]"
                        : "border-fuchsia-500/20 bg-fuchsia-500/10"
                    }`}
                  >
                    <span className="text-base">{item.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="leading-5 text-white/80">{item.message}</p>
                      <p className="mt-1 text-[11px] text-white/40">{formatTimeAgo(item.createdAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Suggested Developers */}
          <section className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Grow Your Network</h2>
              <Link to="/explore" className="text-xs text-cyan-400 hover:underline">
                Explore
              </Link>
            </div>

            {(data.suggestedDevelopers || []).length === 0 ? (
              <p className="py-4 text-center text-xs text-white/45">
                Invite more developers to join DevConnect!
              </p>
            ) : (
              <div className="space-y-3">
                {data.suggestedDevelopers.map((dev) => {
                  const status = dev.connectionStatus || "NONE";
                  return (
                    <div
                      key={dev.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-3"
                    >
                      <Link
                        to={`/profile/${dev.username || dev.id}`}
                        className="flex min-w-0 flex-1 items-center gap-3"
                      >
                        <Avatar src={dev.profileImage} name={dev.fullName} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-white">{dev.fullName}</p>
                          <p className="truncate text-xs text-white/45">{dev.role || "Developer"}</p>
                        </div>
                      </Link>
                      {status === "CONNECTED" ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300">
                          <Check size={12} /> Connected
                        </span>
                      ) : status === "PENDING_SENT" ? (
                        <span className="shrink-0 rounded-xl bg-white/10 px-2.5 py-1.5 text-[11px] text-white/60">
                          Pending
                        </span>
                      ) : (
                        <button
                          disabled={busyId === dev.id}
                          onClick={() => handleConnect(dev)}
                          className="shrink-0 rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
                        >
                          Connect
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
