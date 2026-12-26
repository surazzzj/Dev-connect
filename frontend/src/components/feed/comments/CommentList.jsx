import { MessageSquare } from "lucide-react";
import CommentItem from "./CommentItem";

export default function CommentList({
  comments,
  currentUserId,
  postOwnerId,
  onDelete,
}) {
  if (!comments || comments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 text-center">
        <MessageSquare size={36} className="text-white/20" />
        <p className="mt-3 text-sm font-medium text-white/70">No comments yet</p>
        <p className="mt-1 text-xs text-white/40">
          Start the conversation with the first comment.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          canDelete={
            currentUserId != null &&
            (comment.userId === currentUserId || postOwnerId === currentUserId)
          }
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
