import { useContext, useState } from "react";
import { motion } from "framer-motion";

import { AppContext } from "../../../context/AppContext";
import { useAuth } from "../../../context/AuthContext";

import PostHeader from "./PostHeader";
import PostContent from "./PostContent";
import PostTags from "./PostTags";
import PostImage from "./PostImage";
import PostCodeBlock from "./PostCodeBlock";
import PostActions from "./PostActions";

import LinkPreviewCard from "../LinkPreviewCard";
import CommentDrawer from "../comments/CommentDrawer";

import DeletePostModal from "./DeletePostModal";
import EditPostModal from "./EditPostModal";

export default function FeedPost({ post, onDelete, onEdit }) {
  const { user } = useAuth();
  const {
    toggleLike,
    toggleBookmark,
    isBookmarked,
    updatePostCommentCount,
  } = useContext(AppContext);

  const [openComments, setOpenComments] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwner =
    post.isOwner ?? (user?.id != null && post.userId === user.id);

  const liked = Boolean(post.liked);

  return (
    <>
      <motion.article
        id={`post-${post.id}`}
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={isDeleting ? { opacity: 0, scale: 0.98 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1522] transition-colors hover:border-white/[0.14]"
      >
        <PostHeader
          post={{ ...post, isOwner }}
          onEdit={() => setShowEditModal(true)}
          onDelete={() => setShowDeleteModal(true)}
        />

        <PostContent content={post.content} />

        <LinkPreviewCard link={post.link} />

        <PostCodeBlock language={post.language} code={post.code} />

        <PostTags tags={post.stack} />

        <PostImage
          image={post.image}
          liked={liked}
          onDoubleLike={() => {
            if (!liked) toggleLike(post.id);
          }}
        />

        <PostActions
          postId={post.id}
          likes={post.likes ?? 0}
          liked={liked}
          bookmarked={isBookmarked(post.id)}
          comments={post.comments ?? 0}
          onLike={() => toggleLike(post.id)}
          onBookmark={() => toggleBookmark(post.id)}
          onCommentClick={() => setOpenComments(true)}
        />
      </motion.article>

      <DeletePostModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={async () => {
          setShowDeleteModal(false);
          setIsDeleting(true);
          try {
            await onDelete?.(post.id);
          } catch {
            setIsDeleting(false);
          }
        }}
      />

      <EditPostModal
        open={showEditModal}
        post={post}
        onClose={() => setShowEditModal(false)}
        onSave={async (updatedPost) => {
          await onEdit?.(updatedPost);
          setShowEditModal(false);
        }}
      />

      <CommentDrawer
        open={openComments}
        onClose={() => setOpenComments(false)}
        postId={post.id}
        postOwnerId={post.userId}
        onCountChange={(delta) => updatePostCommentCount(post.id, delta)}
      />
    </>
  );
}
