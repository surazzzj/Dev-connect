import { useState } from "react";
import { Check, CheckCheck, Trash2 } from "lucide-react";
import Avatar from "../ui/Avatar";

function formatClock(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MessageBubble({ message, isMine, onDelete }) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div
      className={`group flex items-end gap-2.5 ${
        isMine ? "justify-end" : "justify-start"
      }`}
    >
      {!isMine && (
        <Avatar
          src={message.senderAvatar}
          name={message.senderName || "Developer"}
          size="xs"
          className="mb-5"
        />
      )}

      {isMine && (
        <div className="mb-5 flex items-center opacity-0 transition group-hover:opacity-100">
          {confirming ? (
            <button
              type="button"
              onClick={() => onDelete?.(message.id)}
              onBlur={() => setConfirming(false)}
              className="rounded-lg bg-red-500/20 px-2 py-1 text-[10px] font-medium text-red-300 hover:bg-red-500/30"
            >
              Confirm
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              aria-label="Delete message"
              className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-500/10 hover:text-red-400"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      )}

      <div className="max-w-[82%] sm:max-w-[70%]">
        {message.attachmentUrl && (
          <a
            href={message.attachmentUrl}
            target="_blank"
            rel="noreferrer"
            className="mb-1.5 block overflow-hidden rounded-2xl border border-white/[0.08]"
          >
            <img
              src={message.attachmentUrl}
              alt="Message attachment"
              loading="lazy"
              className="max-h-72 w-full object-cover transition hover:opacity-95"
            />
          </a>
        )}

        {message.content && (
          <div
            className={`rounded-2xl px-4 py-2.5 text-sm leading-6 ${
              isMine
                ? "rounded-br-sm bg-indigo-600 text-white"
                : "rounded-bl-sm border border-white/[0.08] bg-[#161E30] text-slate-100"
            }`}
          >
            <p className="whitespace-pre-wrap break-words">{message.content}</p>
          </div>
        )}

        <div
          className={`mt-1 flex items-center gap-1 px-1 text-[11px] text-slate-500 ${
            isMine ? "justify-end" : "justify-start"
          }`}
        >
          <span>{formatClock(message.createdAt)}</span>
          {isMine &&
            (message.isRead ? (
              <CheckCheck size={13} className="text-indigo-400" />
            ) : (
              <Check size={13} className="text-slate-500" />
            ))}
        </div>
      </div>
    </div>
  );
}
