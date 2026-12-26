import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Link2 } from "lucide-react";

export default function ComposerLinkModal({ open, onClose, onAttach }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleClose = () => {
    setUrl("");
    setError("");
    onClose?.();
  };

  const handleAttach = (e) => {
    e?.preventDefault();
    const value = url.trim();
    if (!value) {
      setError("Please enter a URL.");
      return;
    }

    const normalized = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    try {
      new URL(normalized);
      onAttach?.(normalized);
      handleClose();
    } catch {
      setError("Please enter a valid URL (e.g., https://github.com/user/repo).");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.form
            onSubmit={handleAttach}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-white/[0.1] bg-[#0F1522] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                  <Link2 size={17} />
                </div>
                <h2 className="font-heading text-lg font-bold text-slate-50">
                  Attach Link
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-medium text-slate-400">
                URL
              </label>
              <input
                type="text"
                autoFocus
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError("");
                }}
                placeholder="https://github.com/username/project"
                className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition ${
                  error
                    ? "border-red-500/60 focus:border-red-400"
                    : "border-white/[0.1] focus:border-indigo-500/60"
                }`}
              />
              {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl border border-white/[0.1] px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/[0.05]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Attach
              </button>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  );
}
