import { AnimatePresence, motion } from "framer-motion";
import { Globe, X } from "lucide-react";

export default function ComposerLinkPreview({
  link,
  onRemove,
}) {
  return (
    <AnimatePresence>

      {link && (

        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 12,
          }}
          className="
            mt-6
            flex
            items-center
            justify-between
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-5
          "
        >

          <div className="flex items-center gap-4">

            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-cyan-500/10
              "
            >
              <Globe className="text-cyan-400" />
            </div>

            <div>

              <h4 className="font-semibold text-white">
                Attached Link
              </h4>

              <p className="text-sm text-white/60">
                {link}
              </p>

            </div>

          </div>

          <button
            onClick={onRemove}
            className="
              rounded-xl
              p-2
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