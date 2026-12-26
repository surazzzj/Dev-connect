import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";

import { postService } from "../../../services/apiServices";
import { getErrorMessage } from "../../../api/client";
import { useAuth } from "../../../context/AuthContext";
import CommentList from "./CommentList";
import CommentInput from "./CommentInput";

export default function CommentDrawer({
  open,
  onClose,
  postId,
  postOwnerId,
  onCountChange,
}) {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadComments = useCallback(async () => {
    if (!postId) return;
    setLoading(true);
    try {
      const data = await postService.getComments(postId);
      setComments(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load comments"));
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    if (!open) return;
    loadComments();

    const html = document.documentElement;
    const body = document.body;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, [open, loadComments]);

  const handleAddComment = async (content) => {
    setSubmitting(true);
    try {
      const created = await postService.addComment(postId, content);
      setComments((prev) => [created, ...prev]);
      onCountChange?.(1);
      toast.success("Comment posted");
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to post comment"));
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await postService.deleteComment(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      onCountChange?.(-1);
      toast.success("Comment deleted");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not delete comment"));
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
            className="fixed bottom-0 left-1/2 z-[60] flex h-[85vh] max-h-[760px] w-full max-w-2xl -translate-x-1/2 flex-col rounded-t-[34px] border border-white/10 bg-[#0B1020] p-6 backdrop-blur-3xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Comments</h2>
                <p className="text-xs text-white/45">
                  {comments.length} {comments.length === 1 ? "comment" : "comments"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-xl p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mt-5 flex-1 overflow-y-auto pr-1">
              {loading ? (
                <div className="flex justify-center py-12">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-fuchsia-500/20 border-t-fuchsia-500" />
                </div>
              ) : (
                <CommentList
                  comments={comments}
                  currentUserId={user?.id}
                  postOwnerId={postOwnerId}
                  onDelete={handleDeleteComment}
                />
              )}
            </div>

            <div className="border-t border-white/10 pt-3">
              <CommentInput
                onSubmit={handleAddComment}
                submitting={submitting}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
