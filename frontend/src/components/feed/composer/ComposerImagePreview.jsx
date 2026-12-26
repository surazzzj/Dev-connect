import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function ComposerImagePreview({
  image,
  onRemove,
}) {
  return (
    <AnimatePresence>

      {image && (

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 0.96,
          }}
          transition={{
            duration: 0.25,
          }}
          className="
            relative
            mt-6
            overflow-hidden
            rounded-3xl
            border
            border-white/10
          "
        >

          <img
            src={image.preview}
            alt="Preview"
            className="
              max-h-[420px]
              w-full
              object-cover
            "
          />

          {/* Remove */}

          <button
            onClick={onRemove}
            className="
              absolute
              right-4
              top-4
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-black/60
              text-white
              backdrop-blur-xl
              transition
              hover:bg-red-500
            "
          >
            <X size={18} />
          </button>

        </motion.div>

      )}

    </AnimatePresence>
  );
}