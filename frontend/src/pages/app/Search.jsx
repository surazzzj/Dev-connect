import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search as SearchIcon, Users, FileText, MapPin, X } from "lucide-react";

import { userService, postService } from "../../services/apiServices";
import { normalizePost } from "../../utils/formatters";
import { useAuth } from "../../context/AuthContext";
import formatTimeAgo from "../../utils/formatTimeAgo";
import Avatar from "../../components/ui/Avatar";

export default function Search() {
  const { user: currentUser } = useAuth();
  const [params, setParams] = useSearchParams();
  const initialQuery = params.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [tab, setTab] = useState("developers");
  const [developers, setDevelopers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setQuery(params.get("q") || "");
  }, [params]);

  useEffect(() => {
    const trimmed = query.trim();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const [usersRes, postsRes] = await Promise.all([
          userService.search(trimmed),
          postService.getAll(0, 50),
        ]);
        setDevelopers(Array.isArray(usersRes) ? usersRes : []);
        const allPosts = (postsRes?.content || [])
          .map((p) => normalizePost(p, currentUser?.id))
          .filter(Boolean);

        if (!trimmed) {
          setPosts(allPosts);
        } else {
          const kw = trimmed.toLowerCase();
          setPosts(
            allPosts.filter(
              (p) =>
                p.content?.toLowerCase().includes(kw) ||
                p.author?.toLowerCase().includes(kw) ||
                p.language?.toLowerCase().includes(kw) ||
                (p.stack || []).some((t) => String(t).toLowerCase().includes(kw))
            )
          );
        }
      } catch {
        setDevelopers([]);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query, currentUser?.id]);

  const handleChange = (val) => {
    setQuery(val);
    setParams(val ? { q: val } : {}, { replace: true });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl sm:p-8">
        <h1 className="text-3xl font-black text-white">Search DevConnect</h1>
        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5">
          <SearchIcon size={19} className="text-white/40" />
          <input
            value={query}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Search developers by name, role, skill, or posts..."
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
          />
          {query && (
            <button onClick={() => handleChange("")} className="text-white/40 hover:text-white">
              <X size={17} />
            </button>
          )}
        </div>

        <div className="mt-5 flex gap-2">
          <button
            onClick={() => setTab("developers")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition ${
              tab === "developers"
                ? "bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white"
                : "bg-white/5 text-white/65 hover:bg-white/10"
            }`}
          >
            <Users size={15} /> Developers ({developers.length})
          </button>
          <button
            onClick={() => setTab("posts")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition ${
              tab === "posts"
                ? "bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white"
                : "bg-white/5 text-white/65 hover:bg-white/10"
            }`}
          >
            <FileText size={15} /> Posts ({posts.length})
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-9 w-9 animate-spin rounded-full border-2 border-fuchsia-500/20 border-t-fuchsia-500" />
        </div>
      ) : tab === "developers" ? (
        developers.length === 0 ? (
          <p className="py-12 text-center text-sm text-white/50">No developers matched your search.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {developers.map((dev) => (
              <Link
                key={dev.id}
                to={`/profile/${dev.username || dev.id}`}
                className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20 hover:bg-white/[0.06]"
              >
                <Avatar src={dev.profileImage} name={dev.fullName} size="lg" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">{dev.fullName}</p>
                  <p className="truncate text-xs text-cyan-400">{dev.role || "Developer"}</p>
                  {dev.location && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-white/45">
                      <MapPin size={12} /> {dev.location}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )
      ) : posts.length === 0 ? (
        <p className="py-12 text-center text-sm text-white/50">No posts matched your search.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/feed#post-${post.id}`}
              className="block rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-white/20"
            >
              <div className="flex items-center gap-3">
                <Avatar src={post.avatar} name={post.author} size="sm" />
                <div>
                  <p className="text-sm font-semibold text-white">{post.author}</p>
                  <p className="text-xs text-white/45">{formatTimeAgo(post.createdAt)}</p>
                </div>
              </div>
              {post.content && (
                <p className="mt-3 line-clamp-3 text-sm text-white/75">{post.content}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
