import { motion } from "framer-motion";
import {
  GitBranch,
  FolderGit2,
  BookOpen,
  UserCircle2,
} from "lucide-react";

export default function ProfileActivity({
  profile,
}) {
  const icons = {
    Project: FolderGit2,
    GitHub: GitBranch,
    Learning: BookOpen,
    Profile: UserCircle2,
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.04]
        p-8
        backdrop-blur-3xl
      "
    >
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white">
          Recent Activity
        </h2>

        <p className="mt-2 text-white/60">
          Latest updates across projects and profile.
        </p>
      </div>

      <div className="relative">
        <div
          className="
            absolute
            left-[27px]
            top-0
            h-full
            w-px
            bg-white/10
          "
        />

        <div className="space-y-8">
          {profile.activity.map((item) => {
            const Icon =
              icons[item.type] ||
              FolderGit2;

            return (
              <motion.div
                key={item.id}
                whileHover={{ x: 5 }}
                className="
                  relative
                  flex
                  gap-6
                "
              >
                <div
                  className="
                    relative
                    z-10
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-fuchsia-500
                    to-violet-600
                  "
                >
                  <Icon
                    size={24}
                    className="text-white"
                  />
                </div>

                <div
                  className="
                    flex-1
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    p-6
                  "
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-white">
                      {item.title}
                    </h3>

                    <span className="text-sm text-white/50">
                      {item.time}
                    </span>
                  </div>

                  <p className="mt-3 text-cyan-400">
                    {item.type}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}