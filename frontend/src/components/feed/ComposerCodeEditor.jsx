import { motion, AnimatePresence } from "framer-motion";

import LanguageDropdown from "./LanguageDropdown";

export default function ComposerCodeEditor({
  open,
  language,
  code,
  setLanguage,
  setCode,
}) {
  return (
    <AnimatePresence>

      {open && (

        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 15,
          }}
          className="
            mt-6
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-[#111827]
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              border-b
              border-white/10
              p-4
            "
          >

            <LanguageDropdown
              value={language}
              onChange={setLanguage}
            />

          </div>

          <textarea
            value={code}
            onChange={(e) =>
              setCode(e.target.value)
            }
            spellCheck={false}
            placeholder="Write your code..."
            className="
              h-72
              w-full
              resize-none
              bg-transparent
              p-6
              font-mono
              text-sm
              text-white
              outline-none
            "
          />

        </motion.div>

      )}

    </AnimatePresence>
  );
}