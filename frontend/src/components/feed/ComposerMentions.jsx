import { motion, AnimatePresence } from "framer-motion";

import Avatar from "../../components/ui/Avatar";

export default function ComposerMentions({
  users,
  onSelect,
  visible,
}) {
  return (
    <AnimatePresence>

      {visible && users.length > 0 && (

        <motion.div
          initial={{
            opacity: 0,
            y: 8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 8,
          }}
          className="
            absolute
            left-0
            right-0
            top-full
            z-50
            mt-3
            overflow-hidden
            rounded-2xl
            border
            border-white/10
            bg-[#111827]
            shadow-2xl
          "
        >

          {users.map((user) => (

            <button
              key={user.id}
              type="button"
              onClick={() => onSelect(user)}
              className="
                flex
                w-full
                items-center
                gap-3
                px-4
                py-3
                text-left
                transition
                hover:bg-white/5
              "
            >

              <Avatar
                name={user.name}
                verified={user.verified}
              />

              <div>

                <p className="font-medium text-white">
                  {user.name}
                </p>

                <p className="text-sm text-white/50">
                  @{user.username}
                </p>

              </div>

            </button>

          ))}

        </motion.div>

      )}

    </AnimatePresence>
  );
}