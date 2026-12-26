import { motion } from "framer-motion";
import { Bell, Heart, MessageCircle } from "lucide-react";

export default function NotificationCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="
        absolute
        -top-6
        -right-6
        z-20
        w-72
        rounded-3xl
        border
        border-white/10
        bg-white/10
        p-5
        backdrop-blur-3xl
        shadow-[0_20px_80px_rgba(0,0,0,.35)]
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              bg-gradient-to-br
              from-fuchsia-500
              to-cyan-400
            "
          >
            <Bell size={20} className="text-white" />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              Live Activity
            </h3>

            <p className="text-sm text-white/50">
              Just now
            </p>
          </div>

        </div>

        <motion.span
          animate={{
            scale: [1, 1.3, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
            h-3
            w-3
            rounded-full
            bg-green-400
          "
        />

      </div>

      {/* Notifications */}

      <div className="mt-5 space-y-3">

        <NotificationItem
          icon={<Heart size={16} />}
          color="text-pink-400"
          title="Alex liked your post"
        />

        <NotificationItem
          icon={<MessageCircle size={16} />}
          color="text-cyan-400"
          title="Emma commented on DevConnect"
        />

      </div>

    </motion.div>
  );
}

function NotificationItem({ icon, title, color }) {
  return (
    <motion.div
      whileHover={{
        x: 4,
      }}
      className="
        flex
        items-center
        gap-3
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-3
      "
    >
      <div className={color}>
        {icon}
      </div>

      <span className="text-sm text-white/75">
        {title}
      </span>
    </motion.div>
  );
}










