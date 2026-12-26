export function toTimestamp(value) {
  if (!value) return Date.now();
  if (typeof value === "number") return value;
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? Date.now() : parsed;
}

export default function formatTime(timestamp) {
  const diff = Math.max(0, Date.now() - toTimestamp(timestamp));

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) return "Just now";
  if (diff < hour) return `${Math.floor(diff / minute)}m`;
  if (diff < day) return `${Math.floor(diff / hour)}h`;
  if (diff < day * 2) return "Yesterday";
  if (diff < day * 30) return `${Math.floor(diff / day)}d`;

  return new Date(toTimestamp(timestamp)).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
