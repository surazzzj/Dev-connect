import { useRef, useState, useEffect } from "react";
import { ImagePlus, Smile, SendHorizontal, X } from "lucide-react";

const EMOJIS = [
  "😀", "😄", "😊", "😎", "🚀", "🔥",
  "👍", "👏", "❤️", "💯", "🎉", "💡",
  "💻", "⚡", "☕", "🙌", "🤝", "✨",
];

export default function ChatInput({ onSend, sending }) {
  const [text, setText] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);

  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const emojiRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmoji(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    return () => {
      if (attachment?.preview) URL.revokeObjectURL(attachment.preview);
    };
  }, [attachment]);

  const resize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(el.scrollHeight, 130)}px`;
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (attachment?.preview) URL.revokeObjectURL(attachment.preview);
    setAttachment({ file, preview: URL.createObjectURL(file) });
    e.target.value = "";
  };

  const clearAttachment = () => {
    if (attachment?.preview) URL.revokeObjectURL(attachment.preview);
    setAttachment(null);
  };

  const insertEmoji = (emoji) => {
    setText((prev) => prev + emoji);
    setShowEmoji(false);
    textareaRef.current?.focus();
  };

  const handleSend = async () => {
    const trimmed = text.trim();
    if ((!trimmed && !attachment) || sending) return;

    const ok = await onSend?.({
      content: trimmed,
      file: attachment?.file || null,
    });
    if (ok !== false) {
      setText("");
      clearAttachment();
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    }
  };

  const canSend = Boolean(text.trim() || attachment) && !sending;

  return (
    <div className="shrink-0 border-t border-white/[0.08] bg-[#0C111D] p-3 sm:px-5 sm:py-3.5">
      {attachment && (
        <div className="mb-3 inline-flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2">
          <img
            src={attachment.preview}
            alt="Upload preview"
            className="h-16 w-16 rounded-lg object-cover"
          />
          <button
            type="button"
            onClick={clearAttachment}
            aria-label="Remove attachment"
            className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <div className="flex items-end gap-2">
        <div className="relative flex shrink-0 items-center gap-1.5" ref={emojiRef}>
          <button
            type="button"
            onClick={() => setShowEmoji((prev) => !prev)}
            aria-label="Insert emoji"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition hover:bg-white/[0.08] hover:text-slate-100"
          >
            <Smile size={18} />
          </button>

          {showEmoji && (
            <div className="absolute bottom-12 left-0 z-50 grid w-64 grid-cols-6 gap-1 rounded-2xl border border-white/[0.1] bg-[#141B2D] p-2.5 shadow-2xl">
              {EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => insertEmoji(emoji)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-lg transition hover:bg-white/10"
                >
                  {emoji}
                </button>
              ))}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Attach image"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition hover:bg-white/[0.08] hover:text-slate-100"
          >
            <ImagePlus size={18} />
          </button>
        </div>

        <div className="min-w-0 flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 transition focus-within:border-indigo-500/50 focus-within:bg-white/[0.05]">
          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              resize();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Write a message..."
            className="max-h-[130px] min-h-[22px] w-full resize-none bg-transparent text-sm leading-6 text-slate-100 placeholder:text-slate-500 outline-none"
          />
        </div>

        <button
          type="button"
          onClick={handleSend}
          disabled={!canSend}
          aria-label="Send message"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
            canSend
              ? "bg-indigo-600 text-white hover:bg-indigo-500"
              : "cursor-not-allowed bg-white/[0.05] text-slate-600"
          }`}
        >
          {sending ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          ) : (
            <SendHorizontal size={17} />
          )}
        </button>
      </div>
    </div>
  );
}
