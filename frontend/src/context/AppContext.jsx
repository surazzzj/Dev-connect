import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";

import { useAuth } from "./AuthContext";
import {
  followService,
  messageService,
  notificationService,
  postService,
  userService,
} from "../services/apiServices";
import { getErrorMessage } from "../api/client";
import {
  normalizeNotification,
  normalizePost,
} from "../utils/formatters";

export const AppContext = createContext(null);

export default function AppProvider({ children }) {
  const { user: authUser, isAuthenticated } = useAuth();

  const currentUser = useMemo(() => {
    if (!authUser) return null;
    return {
      ...authUser,
      name: authUser.fullName || authUser.username || "Developer",
      username: authUser.username || String(authUser.id || ""),
      avatar: authUser.profileImage || null,
    };
  }, [authUser]);

  // ===============================
  // Posts
  // ===============================
  const [posts, setPosts] = useState([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [postsError, setPostsError] = useState(null);
  const [feedFilter, setFeedFilter] = useState("for_you");
  const [feedPage, setFeedPage] = useState(0);
  const [hasMorePosts, setHasMorePosts] = useState(false);

  // ===============================
  // Notifications & Messages
  // ===============================
  const [notifications, setNotifications] = useState([]);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [notificationsLoading, setNotificationsLoading] = useState(false);

  // ===============================
  // Suggested Developers
  // ===============================
  const [suggestedDevelopers, setSuggestedDevelopers] = useState([]);

  // ===============================
  // Bookmarks (client-side per user)
  // ===============================
  const bookmarkKey = authUser?.id
    ? `devconnect-bookmarks-${authUser.id}`
    : "devconnect-bookmarks";

  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(bookmarkKey);
      setBookmarks(saved ? JSON.parse(saved) : []);
    } catch {
      setBookmarks([]);
    }
  }, [bookmarkKey]);

  useEffect(() => {
    if (!isAuthenticated) return;
    localStorage.setItem(bookmarkKey, JSON.stringify(bookmarks));
  }, [bookmarkKey, bookmarks, isAuthenticated]);

  // ===============================
  // Load Feed
  // ===============================
  const loadFeed = useCallback(
    async ({ page = 0, filter = feedFilter, append = false } = {}) => {
      if (!isAuthenticated) return;
      setPostsLoading(true);
      setPostsError(null);
      try {
        const data = await postService.getFeed({ page, size: 10, filter });
        const content = Array.isArray(data?.content) ? data.content : [];
        const normalized = content
          .map((p) => normalizePost(p, authUser?.id))
          .filter(Boolean);

        setPosts((prev) => (append ? [...prev, ...normalized] : normalized));
        setFeedPage(page);
        setHasMorePosts(data ? !data.last : false);
      } catch (err) {
        setPostsError(getErrorMessage(err, "Failed to load posts"));
      } finally {
        setPostsLoading(false);
      }
    },
    [isAuthenticated, feedFilter, authUser?.id]
  );

  // ===============================
  // Load Notifications
  // ===============================
  const refreshNotifications = useCallback(async () => {
    if (!isAuthenticated) return;
    setNotificationsLoading(true);
    try {
      const [list, countRes] = await Promise.all([
        notificationService.getAll(),
        notificationService.getUnreadCount(),
      ]);
      const normalized = (Array.isArray(list) ? list : [])
        .map(normalizeNotification)
        .filter(Boolean);
      setNotifications(normalized);
      setUnreadNotifications(countRes?.count ?? normalized.filter((n) => !n.read).length);
    } catch {
      // Keep UI calm on transient errors
    } finally {
      setNotificationsLoading(false);
    }
  }, [isAuthenticated]);

  const refreshUnreadMessages = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const res = await messageService.getUnreadCount();
      setUnreadMessages(res?.count ?? 0);
    } catch {
      // ignore transient errors
    }
  }, [isAuthenticated]);

  const refreshSuggestions = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const list = await userService.getSuggestions(6);
      setSuggestedDevelopers(Array.isArray(list) ? list : []);
    } catch {
      // ignore
    }
  }, [isAuthenticated]);

  // Initial load on auth change
  useEffect(() => {
    if (isAuthenticated) {
      loadFeed({ page: 0, filter: feedFilter, append: false });
      refreshNotifications();
      refreshSuggestions();
      refreshUnreadMessages();
      const timer = setInterval(() => {
        refreshUnreadMessages();
      }, 15000);
      return () => clearInterval(timer);
    } else {
      setPosts([]);
      setNotifications([]);
      setUnreadNotifications(0);
      setUnreadMessages(0);
      setSuggestedDevelopers([]);
    }
  }, [
    isAuthenticated,
    feedFilter,
    loadFeed,
    refreshNotifications,
    refreshSuggestions,
    refreshUnreadMessages,
  ]);

  // ===============================
  // Post CRUD
  // ===============================
  const createPost = useCallback(
    async ({ caption, content, file, code, language, link, tags, stack }) => {
      const finalCaption = caption ?? content ?? "";
      const finalTags = tags ?? stack ?? [];
      try {
        let created;
        if (file) {
          created = await postService.createMultipart({
            caption: finalCaption,
            file,
            code,
            language,
            link,
            tags: finalTags,
          });
        } else {
          created = await postService.createJson({
            caption: finalCaption,
            code: code || undefined,
            language: code ? language : undefined,
            link: link || undefined,
            tags: finalTags,
          });
        }
        const normalized = normalizePost(created, authUser?.id);
        setPosts((prev) => [normalized, ...prev]);
        toast.success("Post published!");
        return normalized;
      } catch (err) {
        const msg = getErrorMessage(err, "Could not publish post");
        toast.error(msg);
        throw err;
      }
    },
    [authUser?.id]
  );

  const editPost = useCallback(
    async (updatedPost) => {
      try {
        const saved = await postService.update(updatedPost.id, {
          caption: updatedPost.content ?? updatedPost.caption,
          link: updatedPost.link,
          language: updatedPost.language,
          code: updatedPost.code,
          tags: updatedPost.stack ?? updatedPost.tags,
        });
        const normalized = normalizePost(saved, authUser?.id);
        setPosts((prev) =>
          prev.map((post) => (post.id === normalized.id ? normalized : post))
        );
        toast.success("Post updated");
        return normalized;
      } catch (err) {
        toast.error(getErrorMessage(err, "Could not update post"));
        throw err;
      }
    },
    [authUser?.id]
  );

  const deletePost = useCallback(async (id) => {
    try {
      await postService.remove(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
      toast.success("Post deleted");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not delete post"));
      throw err;
    }
  }, []);

  const updatePostCommentCount = useCallback((postId, delta) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, comments: Math.max(0, (p.comments ?? 0) + delta) }
          : p
      )
    );
  }, []);

  // ===============================
  // Likes
  // ===============================
  const toggleLike = useCallback(async (postId) => {
    // Optimistic update
    let snapshot = null;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        snapshot = p;
        const nextLiked = !p.liked;
        return {
          ...p,
          liked: nextLiked,
          likes: Math.max(0, (p.likes ?? 0) + (nextLiked ? 1 : -1)),
        };
      })
    );

    try {
      const res = await postService.toggleLike(postId);
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, liked: Boolean(res.liked), likes: res.likesCount ?? p.likes }
            : p
        )
      );
      return res;
    } catch (err) {
      if (snapshot) {
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? snapshot : p))
        );
      }
      toast.error(getErrorMessage(err, "Could not update like"));
      throw err;
    }
  }, []);

  const likedPosts = useMemo(
    () => posts.filter((p) => p.liked).map((p) => p.id),
    [posts]
  );

  const isLiked = useCallback(
    (postId) => posts.some((p) => p.id === postId && p.liked),
    [posts]
  );

  // ===============================
  // Bookmarks
  // ===============================
  const toggleBookmark = useCallback((postId) => {
    setBookmarks((prev) => {
      const exists = prev.includes(postId);
      if (exists) {
        toast("Bookmark removed");
        return prev.filter((id) => id !== postId);
      }
      toast.success("Saved to bookmarks");
      return [...prev, postId];
    });
  }, []);

  const isBookmarked = useCallback(
    (postId) => bookmarks.includes(postId),
    [bookmarks]
  );

  // ===============================
  // Follow helper
  // ===============================
  const toggleFollowUser = useCallback(async (userId, currentlyFollowing) => {
    try {
      if (currentlyFollowing) {
        await followService.unfollow(userId);
        toast("Unfollowed developer");
      } else {
        await followService.follow(userId);
        toast.success("Now following developer");
      }
      setSuggestedDevelopers((prev) =>
        prev.map((dev) =>
          dev.id === userId
            ? { ...dev, isFollowing: !currentlyFollowing }
            : dev
        )
      );
      return !currentlyFollowing;
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update follow status"));
      throw err;
    }
  }, []);

  // ===============================
  // Notification actions
  // ===============================
  const markNotificationRead = useCallback(async (id) => {
    try {
      await notificationService.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
      setUnreadNotifications((prev) => Math.max(0, prev - 1));
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to mark notification as read"));
    }
  }, []);

  const markAllNotificationsRead = useCallback(async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadNotifications(0);
      toast.success("All notifications marked as read");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to mark notifications as read"));
    }
  }, []);

  const deleteNotification = useCallback(async (id) => {
    try {
      await notificationService.remove(id);
      setNotifications((prev) => {
        const target = prev.find((n) => n.id === id);
        if (target && !target.read) {
          setUnreadNotifications((c) => Math.max(0, c - 1));
        }
        return prev.filter((n) => n.id !== id);
      });
      toast.success("Notification deleted");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to delete notification"));
    }
  }, []);

  const clearNotifications = useCallback(async () => {
    try {
      await notificationService.clearAll();
      setNotifications([]);
      setUnreadNotifications(0);
      toast.success("Notifications cleared");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to clear notifications"));
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentUser,
        posts,
        setPosts,
        postsLoading,
        postsError,
        feedFilter,
        setFeedFilter,
        feedPage,
        hasMorePosts,
        loadFeed,
        createPost,
        editPost,
        deletePost,
        updatePostCommentCount,
        likedPosts,
        toggleLike,
        isLiked,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        suggestedDevelopers,
        refreshSuggestions,
        toggleFollowUser,
        notifications,
        setNotifications,
        notificationsLoading,
        unreadNotifications,
        unreadMessages,
        refreshUnreadMessages,
        refreshNotifications,
        markNotificationRead,
        markAllNotificationsRead,
        deleteNotification,
        clearNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
