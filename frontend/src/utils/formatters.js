export function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "DC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function normalizePost(dto, currentUserId) {
  if (!dto) return null;
  return {
    id: dto.id,
    userId: dto.userId,
    author: dto.fullName || "Developer",
    username: dto.authorUsername ? `@${dto.authorUsername}` : "@developer",
    rawUsername: dto.authorUsername || String(dto.userId || ""),
    avatar: dto.authorAvatar || null,
    role: dto.authorRole || "Developer",
    content: dto.caption || "",
    image: dto.imageUrl || null,
    code: dto.code || "",
    language: dto.language || "Java",
    link: dto.link || "",
    stack: Array.isArray(dto.tags) ? dto.tags : [],
    likes: dto.likesCount ?? 0,
    comments: dto.commentsCount ?? 0,
    shares: 0,
    liked: Boolean(dto.likedByMe),
    edited: Boolean(dto.edited),
    createdAt: dto.createdAt || new Date().toISOString(),
    updatedAt: dto.updatedAt || null,
    isOwner: currentUserId != null && dto.userId === currentUserId,
  };
}

export function normalizeNotification(dto) {
  if (!dto) return null;
  const type = String(dto.type || "SYSTEM").toLowerCase();
  const titleMap = {
    like: "Post Liked",
    comment: "New Comment",
    follow: "New Follower",
    connection_request: "Connection Request",
    connection_accepted: "Connection Accepted",
  };
  const iconMap = {
    like: "❤️",
    comment: "💬",
    follow: "👤",
    connection_request: "🤝",
    connection_accepted: "✅",
  };
  return {
    id: dto.id,
    senderId: dto.senderId,
    senderName: dto.senderName || "DevConnect",
    senderAvatar: dto.senderAvatar || null,
    postId: dto.postId,
    type,
    title: titleMap[type] || "Activity",
    icon: iconMap[type] || "🔔",
    message: dto.message || "",
    read: Boolean(dto.isRead ?? dto.read),
    createdAt: dto.createdAt || new Date().toISOString(),
  };
}

export function formatJoinedDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}
