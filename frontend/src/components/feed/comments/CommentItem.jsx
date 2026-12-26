import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Avatar from "../../ui/Avatar";
import formatTimeAgo from "../../../utils/formatTimeAgo";

export default function CommentItem({ comment, canDelete, onDelete }) {
  const authorName = comment.fullName || comment.author || "Developer";
  const avatar = comment.authorAvatar || comment.avatar;
  const text = comment.content || comment.comment;
  const profileLink = `/profile/${comment.authorUsername || comment.userId}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
    >
      <Link to={profileLink} className="shrink-0">
        <Avatar src={avatar} name={authorName} size="sm" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Link
              to={profileLink}
              className="truncate text-sm font-semibold text-white hover:text-fuchsia-300"
            >
              {authorName}
            </Link>
            <span className="shrink-0 text-xs text-white/40">
              {comment.createdAt ? formatTimeAgo(comment.createdAt) : comment.time}
            </span>
          </div>

          {canDelete && (
            <button
              onClick={() => onDelete?.(comment.id)}
              title="Delete comment"
              className="rounded-lg p-1.5 text-white/40 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>

        <p className="mt-1.5 whitespace-pre-wrap break-words text-sm leading-6 text-white/75">
          {text}
        </p>
      </div>
    </motion.div>
  );
}
