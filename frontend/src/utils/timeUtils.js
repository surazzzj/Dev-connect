export function formatRelativeTime(timestamp) {
    const now = Date.now();

    const diff = Math.floor(
        (now - timestamp) / 1000
    );

    if (diff < 60) return "Just now";

    if (diff < 3600)
        return `${Math.floor(diff / 60)}m ago`;

    if (diff < 86400)
        return `${Math.floor(diff / 3600)}h ago`;

    if (diff < 172800)
        return "Yesterday";

    if (diff < 604800)
        return `${Math.floor(diff / 86400)}d ago`;

    if (diff < 2592000)
        return `${Math.floor(diff / 604800)}w ago`;

    const date = new Date(timestamp);

    return date.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
    });
}