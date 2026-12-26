import Avatar from "../ui/Avatar";
import formatTime from "../../utils/formatTime";

export default function ChatItem({
  conversation,
  active,
  currentUserId,
  onClick,
}) {
  const participant = conversation.participant || {};
  const unread = conversation.unreadCount || 0;
  const isMine =
    currentUserId != null && conversation.lastMessageSenderId === currentUserId;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
        active
          ? "bg-indigo-500/15 ring-1 ring-inset ring-indigo-500/30"
          : "hover:bg-white/[0.04]"
      }`}
    >
      <Avatar
        src={participant.profileImage}
        name={participant.fullName || "Developer"}
        size="md"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3
            className={`truncate text-sm font-semibold ${
              active ? "text-white" : "text-slate-100"
            }`}
          >
            {participant.fullName || "Developer"}
          </h3>
          {conversation.lastMessageTime && (
            <span className="shrink-0 text-[11px] text-slate-500">
              {formatTime(conversation.lastMessageTime)}
            </span>
          )}
        </div>

        <p className="mt-0.5 truncate text-[11px] text-slate-500">
          {participant.role || "Software Developer"}
        </p>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <p
            className={`truncate text-xs ${
              unread > 0 ? "font-medium text-slate-100" : "text-slate-400"
            }`}
          >
            {conversation.lastMessage
              ? `${isMine ? "You: " : ""}${conversation.lastMessage}`
              : "No messages yet"}
          </p>

          {unread > 0 && (
            <span className="flex h-5 min-w-[20px] shrink-0 items-center justify-center rounded-full bg-indigo-500 px-1.5 text-[10px] font-bold text-white">
              {unread > 99 ? "99+" : unread}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
