import { useEffect, useState, useCallback, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  CalendarDays,
  Globe,
  Mail,
  Link as LinkIcon,
  Edit3,
  UserPlus,
  Check,
  X,
  UserMinus,
  Share2,
  FileText,
  Users,
  Heart,
  MessageSquare,
  FolderGit2,
  ExternalLink,
  Eye,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import toast from "react-hot-toast";

import {
  connectionService,
  followService,
  postService,
  projectService,
  userService,
} from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { AppContext } from "../../context/AppContext";
import { formatJoinedDate, normalizePost } from "../../utils/formatters";
import Avatar from "../../components/ui/Avatar";
import FeedPost from "../../components/feed/post/FeedPost";
import EditProfileModal from "../../components/profile/EditProfileModal";

export default function Profile() {
  const { username } = useParams();
  const { user: authUser, updateUserState } = useAuth();
  const { deletePost, editPost } = useContext(AppContext);

  const [profile, setProfile] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [userProjects, setUserProjects] = useState([]);
  const [activeTab, setActiveTab] = useState("Posts");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      let data;
      if (!username || username === authUser?.username) {
        data = await userService.getMyProfile();
      } else {
        data = await userService.getProfileByUsername(username);
      }
      setProfile(data);

      const [postsData, projectsData] = await Promise.all([
        postService.getByUser(data.id),
        projectService.getByUser(data.id),
      ]);
      setUserPosts(
        (Array.isArray(postsData) ? postsData : [])
          .map((p) => normalizePost(p, authUser?.id))
          .filter(Boolean)
      );
      setUserProjects(Array.isArray(projectsData) ? projectsData : []);
    } catch (err) {
      setError(getErrorMessage(err, "Developer profile not found"));
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [username, authUser?.username, authUser?.id]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleFollowToggle = async () => {
    if (!profile || busy) return;
    setBusy(true);
    try {
      if (profile.isFollowing) {
        await followService.unfollow(profile.id);
        setProfile((prev) => ({
          ...prev,
          isFollowing: false,
          followers: Math.max(0, (prev.followers || 0) - 1),
        }));
        toast(`Unfollowed ${profile.fullName}`);
      } else {
        await followService.follow(profile.id);
        setProfile((prev) => ({
          ...prev,
          isFollowing: true,
          followers: (prev.followers || 0) + 1,
        }));
        toast.success(`Following ${profile.fullName}`);
      }
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not update follow status"));
    } finally {
      setBusy(false);
    }
  };

  const handleConnect = async () => {
    if (!profile || busy) return;
    setBusy(true);
    try {
      const created = await connectionService.sendRequest(profile.id);
      setProfile((prev) => ({
        ...prev,
        connectionStatus: "PENDING_SENT",
        connectionId: created.id,
      }));
      toast.success("Connection request sent!");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not send request"));
    } finally {
      setBusy(false);
    }
  };

  const handleAccept = async () => {
    if (!profile?.connectionId || busy) return;
    setBusy(true);
    try {
      await connectionService.accept(profile.connectionId);
      setProfile((prev) => ({
        ...prev,
        connectionStatus: "CONNECTED",
        connectionsCount: (prev.connectionsCount || 0) + 1,
      }));
      toast.success("Connection accepted!");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not accept request"));
    } finally {
      setBusy(false);
    }
  };

  const handleRejectOrRemove = async (msg) => {
    if (!profile?.connectionId || busy) return;
    setBusy(true);
    try {
      if (profile.connectionStatus === "PENDING_RECEIVED") {
        await connectionService.reject(profile.connectionId);
      } else {
        await connectionService.remove(profile.connectionId);
      }
      setProfile((prev) => ({
        ...prev,
        connectionStatus: "NONE",
        connectionId: null,
        connectionsCount:
          prev.connectionStatus === "CONNECTED"
            ? Math.max(0, (prev.connectionsCount || 0) - 1)
            : prev.connectionsCount,
      }));
      toast(msg);
    } catch (err) {
      toast.error(getErrorMessage(err, "Action failed"));
    } finally {
      setBusy(false);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Profile link copied!");
    } catch {
      toast.error("Could not copy link");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="h-80 animate-pulse rounded-[32px] border border-white/10 bg-white/[0.04]" />
        <div className="h-48 animate-pulse rounded-[30px] border border-white/10 bg-white/[0.04]" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="mx-auto max-w-2xl rounded-[30px] border border-white/10 bg-white/[0.04] p-16 text-center backdrop-blur-3xl">
        <Users size={44} className="mx-auto text-white/25" />
        <h2 className="mt-4 text-2xl font-bold text-white">Developer not found</h2>
        <p className="mt-2 text-sm text-white/55">{error}</p>
      </div>
    );
  }

  const stats = [
    { label: "Posts", value: profile.postsCount ?? userPosts.length, icon: FileText, color: "text-fuchsia-400" },
    { label: "Connections", value: profile.connectionsCount ?? 0, icon: Users, color: "text-cyan-400" },
    { label: "Followers", value: profile.followers ?? 0, icon: UserPlus, color: "text-emerald-400" },
    { label: "Likes", value: profile.likesReceived ?? 0, icon: Heart, color: "text-pink-400" },
  ];

  const hasSocials =
    profile.githubUrl || profile.linkedinUrl || profile.portfolioUrl || profile.website;

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Header Card */}
      <section className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-[0_15px_60px_rgba(0,0,0,.3)] backdrop-blur-3xl">
        {/* Cover */}
        <div className="relative h-40 w-full bg-gradient-to-r from-fuchsia-600/35 via-violet-600/30 to-cyan-500/30 sm:h-52">
          {profile.coverImage && (
            <img
              src={profile.coverImage}
              alt="Cover"
              className="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/80 to-transparent" />
        </div>

        <div className="px-6 pb-8 sm:px-8">
          <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
            <Avatar
              src={profile.profileImage}
              name={profile.fullName}
              size="2xl"
              online={profile.isOwnProfile}
              className="ring-4 ring-[#050816] rounded-full"
            />

            <div className="flex flex-wrap gap-2.5">
              {profile.isOwnProfile ? (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setEditOpen(true)}
                  className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20"
                >
                  <Edit3 size={16} /> Edit Profile
                </motion.button>
              ) : (
                <>
                  {profile.connectionStatus === "CONNECTED" ? (
                    <button
                      disabled={busy}
                      onClick={() => handleRejectOrRemove("Connection removed")}
                      className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20"
                    >
                      <UserMinus size={16} /> Connected
                    </button>
                  ) : profile.connectionStatus === "PENDING_SENT" ? (
                    <button
                      disabled={busy}
                      onClick={() => handleRejectOrRemove("Request cancelled")}
                      className="rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/75 hover:bg-white/10"
                    >
                      Pending • Cancel
                    </button>
                  ) : profile.connectionStatus === "PENDING_RECEIVED" ? (
                    <>
                      <button
                        disabled={busy}
                        onClick={handleAccept}
                        className="flex items-center gap-1.5 rounded-2xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-400"
                      >
                        <Check size={16} /> Accept
                      </button>
                      <button
                        disabled={busy}
                        onClick={() => handleRejectOrRemove("Request declined")}
                        className="flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white/75 hover:bg-white/10"
                      >
                        <X size={16} /> Decline
                      </button>
                    </>
                  ) : (
                    <button
                      disabled={busy}
                      onClick={handleConnect}
                      className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20"
                    >
                      <UserPlus size={16} /> Connect
                    </button>
                  )}

                  <button
                    disabled={busy}
                    onClick={handleFollowToggle}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                      profile.isFollowing
                        ? "border-white/15 bg-white/10 text-white"
                        : "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    {profile.isFollowing ? "Following" : "Follow"}
                  </button>

                  <Link
                    to={`/messages?user=${profile.id}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/15 px-4 py-2.5 text-sm font-medium text-indigo-200 transition hover:bg-indigo-500/25 hover:text-white"
                  >
                    <MessageSquare size={15} /> Message
                  </Link>
                </>
              )}

              <button
                onClick={handleShare}
                aria-label="Share profile"
                className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <Share2 size={16} />
              </button>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-white sm:text-3xl">
                {profile.fullName}
              </h1>
              {profile.availableForWork && (
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  Open to collaborate
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-white/50">@{profile.username}</p>

            {profile.bio && (
              <p className="mt-4 max-w-3xl text-sm leading-7 text-white/80 sm:text-base">
                {profile.bio}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-white/60">
              {profile.role && (
                <span className="flex items-center gap-1.5">
                  <Briefcase size={15} className="text-fuchsia-400" />
                  {profile.role}
                  {profile.company ? ` @ ${profile.company}` : ""}
                </span>
              )}
              {profile.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin size={15} className="text-cyan-400" />
                  {profile.location}
                </span>
              )}
              {profile.createdAt && (
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={15} className="text-emerald-400" />
                  Joined {formatJoinedDate(profile.createdAt)}
                </span>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <Icon size={15} className={s.color} />
                    {s.label}
                  </div>
                  <p className="mt-2 text-2xl font-bold text-white">
                    {s.value.toLocaleString()}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex gap-2 rounded-2xl border border-white/[0.08] bg-[#0F1522] p-1.5">
        {["Posts", "Projects", "About", "Skills"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-xl py-2.5 text-sm font-medium transition ${
              activeTab === tab
                ? "bg-indigo-600 text-white"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {tab}
            {tab === "Projects" && userProjects.length > 0 && ` (${userProjects.length})`}
          </button>
        ))}
      </div>

      {/* Projects Tab */}
      {activeTab === "Projects" && (
        <div className="grid gap-5 sm:grid-cols-2">
          {userProjects.length === 0 ? (
            <div className="sm:col-span-2 rounded-2xl border border-white/[0.08] bg-[#0F1522] p-14 text-center text-sm text-slate-400">
              No projects published yet.
              {profile.isOwnProfile && (
                <div className="mt-4">
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    <FolderGit2 size={14} /> Publish a project
                  </Link>
                </div>
              )}
            </div>
          ) : (
            userProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1522]"
              >
                {project.thumbnailUrl ? (
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#141B2D] text-indigo-400">
                    <FolderGit2 size={32} />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-base font-bold text-slate-50">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-slate-400">
                    {project.description}
                  </p>
                  {project.techStack?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-slate-400">
                    <div className="flex gap-3">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                          <FaGithub size={15} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Heart size={13} /> {project.likesCount ?? 0}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye size={13} /> {project.viewsCount ?? 0}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {/* Tab Content */}
      {activeTab === "Posts" && (
        <div className="space-y-6">
          {userPosts.length === 0 ? (
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-14 text-center text-sm text-white/55">
              No posts published yet.
            </div>
          ) : (
            userPosts.map((post) => (
              <FeedPost
                key={post.id}
                post={post}
                onDelete={async (id) => {
                  await deletePost(id);
                  setUserPosts((prev) => prev.filter((p) => p.id !== id));
                  setProfile((prev) =>
                    prev
                      ? { ...prev, postsCount: Math.max(0, (prev.postsCount || 1) - 1) }
                      : prev
                  );
                }}
                onEdit={async (updated) => {
                  const saved = await editPost(updated);
                  setUserPosts((prev) =>
                    prev.map((p) => (p.id === saved.id ? saved : p))
                  );
                }}
              />
            ))
          )}
        </div>
      )}

      {activeTab === "About" && (
        <section className="space-y-6 rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl sm:p-8">
          <h2 className="text-xl font-bold text-white">About</h2>
          <p className="text-sm leading-7 text-white/75">
            {profile.bio || "This developer hasn't added a bio yet."}
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <Mail size={18} className="text-yellow-400" />
              <div className="min-w-0">
                <p className="text-xs text-white/40">Email</p>
                <p className="truncate text-sm text-white/85">{profile.email}</p>
              </div>
            </div>
            {profile.location && (
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <MapPin size={18} className="text-cyan-400" />
                <div>
                  <p className="text-xs text-white/40">Location</p>
                  <p className="text-sm text-white/85">{profile.location}</p>
                </div>
              </div>
            )}
          </div>

          {hasSocials && (
            <div className="space-y-3 pt-2">
              <p className="text-xs font-medium uppercase tracking-wider text-white/40">
                Links
              </p>
              <div className="flex flex-wrap gap-3">
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white transition hover:bg-white/10"
                  >
                    <FaGithub size={18} /> GitHub
                  </a>
                )}
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white transition hover:bg-white/10"
                  >
                    <FaLinkedin size={18} /> LinkedIn
                  </a>
                )}
                {profile.portfolioUrl && (
                  <a
                    href={profile.portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-fuchsia-300 transition hover:bg-white/10"
                  >
                    <LinkIcon size={16} /> Portfolio
                  </a>
                )}
                {profile.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-cyan-300 transition hover:bg-white/10"
                  >
                    <Globe size={16} /> Website
                  </a>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {activeTab === "Skills" && (
        <section className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl sm:p-8">
          <h2 className="text-xl font-bold text-white">Skills & Technologies</h2>
          {profile.skills?.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-3">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/10 px-4 py-2 text-sm font-medium text-fuchsia-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-white/50">
              No skills added yet.
              {profile.isOwnProfile && " Click Edit Profile to showcase your tech stack!"}
            </p>
          )}
        </section>
      )}

      <EditProfileModal
        open={editOpen}
        profile={profile}
        onClose={() => setEditOpen(false)}
        onSaved={(updated) => {
          updateUserState(updated);
          loadProfile();
        }}
      />
    </div>
  );
}
