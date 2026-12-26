import { useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import Avatar from "../ui/Avatar";

export default function ComposerTextarea({ value, onChange }) {
  const { user } = useAuth();
  const textareaRef = useRef(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.max(88, Math.min(textarea.scrollHeight, 320))}px`;
  }, [value]);

  return (
    <div className="flex items-start gap-3.5">
      <Avatar
        src={user?.profileImage}
        name={user?.fullName || "Developer"}
        size="md"
        className="mt-1"
      />

      <textarea
        ref={textareaRef}
        value={value}
        maxLength={2000}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        placeholder="Share a technical update, code snippet, or project milestone..."
        className="min-h-[88px] flex-1 resize-none overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[15px] leading-relaxed text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-indigo-500/50 focus:bg-white/[0.05]"
      />
    </div>
  );
}
