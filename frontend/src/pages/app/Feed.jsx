import { useContext, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AlertCircle, RefreshCw } from "lucide-react";

import { AppContext } from "../../context/AppContext";

import FeedHeader from "../../components/feed/FeedHeader";
import FeedComposer from "../../components/feed/FeedComposer";
import FeedPost from "../../components/feed/post/FeedPost";
import FeedFilterBar from "../../components/feed/filter/FeedFilterBar";
import FeedSearch from "../../components/feed/search/FeedSearch";
import NoSearchResults from "../../components/feed/search/NoSearchResults";
import PostSkeleton from "../../components/feed/skeleton/PostSkeleton";

const FILTER_MAP = {
  "For You": "for_you",
  Following: "following",
  Connections: "connections",
  Trending: "trending",
  Latest: "latest",
};

export default function Feed() {
  const {
    posts,
    postsLoading,
    postsError,
    feedPage,
    hasMorePosts,
    setFeedFilter,
    loadFeed,
    createPost,
    deletePost,
    editPost,
  } = useContext(AppContext);

  const [activeFilter, setActiveFilter] = useState("For You");
  const [search, setSearch] = useState("");

  const handleFilterChange = (label) => {
    setActiveFilter(label);
    const mapped = FILTER_MAP[label] || "for_you";
    setFeedFilter(mapped);
  };

  const filteredPosts = useMemo(() => {
    if (!search.trim()) return posts;
    const keyword = search.toLowerCase();
    return posts.filter((post) => {
      const stack = post.stack || [];
      return (
        post.content?.toLowerCase().includes(keyword) ||
        post.author?.toLowerCase().includes(keyword) ||
        post.username?.toLowerCase().includes(keyword) ||
        post.language?.toLowerCase().includes(keyword) ||
        stack.some((tag) => String(tag).toLowerCase().includes(keyword))
      );
    });
  }, [posts, search]);

  return (
    <main className="mx-auto w-full max-w-[760px] space-y-6">
      <FeedHeader />

      <FeedSearch
        value={search}
        onChange={setSearch}
        onClear={() => setSearch("")}
      />

      <FeedFilterBar active={activeFilter} onChange={handleFilterChange} />

      <FeedComposer onCreatePost={createPost} />

      {postsError && (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} className="shrink-0 text-red-400" />
            <span>{postsError}</span>
          </div>
          <button
            onClick={() =>
              loadFeed({ page: 0, filter: FILTER_MAP[activeFilter] || "for_you" })
            }
            className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20"
          >
            <RefreshCw size={13} />
            Retry
          </button>
        </div>
      )}

      {postsLoading && posts.length === 0 ? (
        <div className="space-y-6">
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </div>
      ) : filteredPosts.length === 0 ? (
        <NoSearchResults />
      ) : (
        <>
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <FeedPost
                key={post.id}
                post={post}
                onDelete={deletePost}
                onEdit={editPost}
              />
            ))}
          </AnimatePresence>

          {hasMorePosts && (
            <div className="flex justify-center pt-2 pb-6">
              <button
                onClick={() =>
                  loadFeed({
                    page: feedPage + 1,
                    filter: FILTER_MAP[activeFilter] || "for_you",
                    append: true,
                  })
                }
                disabled={postsLoading}
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 transition hover:bg-white/10 disabled:opacity-50"
              >
                {postsLoading ? "Loading more..." : "Load more posts"}
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
