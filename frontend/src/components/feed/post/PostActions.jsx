import { useState } from "react";
import toast from "react-hot-toast";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";

export default function PostActions({
  postId,
  likes = 0,
  liked,
  bookmarked,
  comments = 0,
  onLike,
  onBookmark,
  onCommentClick,
}) {
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/feed#post-${postId}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: "DevConnect",
          text: "Check out this post on DevConnect",
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Post link copied");
      }
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    } catch {
      // User cancelled share
    }
  };

  return (
    <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.06] px-4 py-3 sm:px-6">
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onLike}
          className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            liked
              ? "bg-rose-500/10 text-rose-400"
              : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-100"
          }`}
        >
          <Heart size={17} className={liked ? "fill-rose-500 text-rose-500" : ""} />
          <span>{likes}</span>
        </button>

        <button
          type="button"
          onClick={onCommentClick}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-400 transition hover:bg-white/[0.05] hover:text-slate-100"
        >
          <MessageCircle size={17} />
          <span>{comments}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-400 transition hover:bg-white/[0.05] hover:text-slate-100"
        >
          <Share2 size={16} className={shared ? "text-emerald-400" : ""} />
          {shared && <span className="text-xs text-emerald-400">Copied</span>}
        </button>
      </div>

      <button
        type="button"
        onClick={onBookmark}
        aria-label={bookmarked ? "Remove bookmark" : "Bookmark post"}
        className={`rounded-lg p-2 transition ${
          bookmarked
            ? "bg-amber-500/10 text-amber-400"
            : "text-slate-400 hover:bg-white/[0.05] hover:text-slate-100"
        }`}
      >
        <Bookmark size={17} className={bookmarked ? "fill-amber-400 text-amber-400" : ""} />
      </button>
    </div>
  );
}
