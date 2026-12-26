import { Link, useNavigate } from "react-router-dom";
import PostMenu from "./PostMenu";
import formatTime from "../../../utils/formatTime";
import toast from "react-hot-toast";
import Avatar from "../../ui/Avatar";

export default function PostHeader({ post, onEdit, onDelete }) {
  const navigate = useNavigate();
  const profileLink = `/profile/${post.rawUsername || post.userId}`;

  return (
    <header className="flex items-start justify-between gap-3 px-5 pt-5 pb-3 sm:px-6 sm:pt-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Link to={profileLink} className="shrink-0">
          <Avatar src={post.avatar} name={post.author} size="md" />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Link
              to={profileLink}
              className="truncate font-heading text-[15px] font-bold text-slate-50 transition hover:text-indigo-300"
            >
              {post.author}
            </Link>
            {post.role && (
              <span className="hidden truncate rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-slate-400 sm:inline">
                {post.role}
              </span>
            )}
          </div>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-slate-500">
            <span className="truncate">{post.username}</span>
            <span>·</span>
            <span>{formatTime(post.createdAt)}</span>
            {post.edited && (
              <>
                <span>·</span>
                <span className="text-indigo-400">Edited</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="shrink-0">
        <PostMenu
          isOwner={post.isOwner}
          onEdit={onEdit}
          onDelete={onDelete}
          onViewProfile={() => navigate(profileLink)}
          onCopyLink={async () => {
            try {
              await navigator.clipboard.writeText(
                `${window.location.origin}/feed#post-${post.id}`
              );
              toast.success("Post link copied");
            } catch {
              toast.error("Could not copy link");
            }
          }}
        />
      </div>
    </header>
  );
}
