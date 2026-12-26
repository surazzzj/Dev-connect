import { AnimatePresence, motion } from "framer-motion";
import { Heart, ImageOff } from "lucide-react";
import { useState, useEffect } from "react";
import ImageLightbox from "./ImageLightbox";

export default function PostImage({ image, liked, onDoubleLike }) {
  const [showHeart, setShowHeart] = useState(false);
  const [openLightbox, setOpenLightbox] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [image]);

  if (!image) return null;

  const handleDoubleClick = () => {
    if (!liked) onDoubleLike?.();
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 700);
  };

  if (imgFailed) {
    return (
      <div className="mt-4 px-5 sm:px-6">
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-5 text-sm text-slate-400">
          <ImageOff size={18} className="shrink-0 text-slate-500" />
          <span>Image could not be loaded.</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mt-4 px-5 sm:px-6">
        <div
          onDoubleClick={handleDoubleClick}
          className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B101B]"
        >
          <img
            src={image}
            alt="Post attachment"
            loading="lazy"
            draggable={false}
            onError={() => setImgFailed(true)}
            onClick={() => setOpenLightbox(true)}
            className="block max-h-[480px] w-full cursor-zoom-in select-none object-cover transition-transform duration-300 hover:scale-[1.01]"
          />

          <AnimatePresence>
            {showHeart && (
              <motion.div
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <Heart
                  size={84}
                  className="fill-rose-500 text-rose-500 drop-shadow-[0_0_24px_rgba(244,63,94,.7)]"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ImageLightbox
        open={openLightbox}
        image={image}
        onClose={() => setOpenLightbox(false)}
      />
    </>
  );
}
