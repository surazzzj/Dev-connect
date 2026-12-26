import { useEffect, useRef, useState } from "react";
import {
  MoreHorizontal,
  Pencil,
  Trash2,
  Link2,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function PostMenu({
  isOwner = false,
  onEdit,
  onDelete,
  onCopyLink,
  onViewProfile,
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenu = (callback) => {
    setOpen(false);
    callback?.();
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Post options"
        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-100"
      >
        <MoreHorizontal size={18} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 top-9 z-50 w-48 overflow-hidden rounded-xl border border-white/[0.1] bg-[#141B2D] p-1.5 shadow-2xl"
          >
            {isOwner && (
              <>
                <button
                  type="button"
                  onClick={() => closeMenu(onEdit)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/[0.06]"
                >
                  <Pencil size={14} />
                  Edit post
                </button>
                <button
                  type="button"
                  onClick={() => closeMenu(onDelete)}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-red-300 transition hover:bg-red-500/10"
                >
                  <Trash2 size={14} />
                  Delete post
                </button>
                <div className="my-1 border-t border-white/[0.08]" />
              </>
            )}

            <button
              type="button"
              onClick={() => closeMenu(onCopyLink)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/[0.06]"
            >
              <Link2 size={14} />
              Copy link
            </button>

            {!isOwner && onViewProfile && (
              <button
                type="button"
                onClick={() => closeMenu(onViewProfile)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-slate-200 transition hover:bg-white/[0.06]"
              >
                <User size={14} />
                View author
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
