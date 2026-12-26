export default function formatNotificationTime(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) {
    return "Just now";
  }

  if (diff < hour) {
    return `${Math.floor(diff / minute)} min ago`;
  }

  if (diff < day) {
    return `${Math.floor(diff / hour)} hr ago`;
  }

  if (diff < day * 2) {
    return "Yesterday";
  }

  return `${Math.floor(diff / day)} days ago`;
}