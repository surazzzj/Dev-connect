import { motion } from "framer-motion";
import {
  FileText,
  Users,
  UserPlus,
} from "lucide-react";

export default function ProfileStats({
  profile,
}) {
  const stats = [
    {
      label: "Posts",
      value: profile.posts,
      icon: FileText,
      color: "text-fuchsia-400",
    },
    {
      label: "Followers",
      value: profile.followers,
      icon: Users,
      color: "text-cyan-400",
    },
    {
      label: "Following",
      value: profile.following,
      icon: UserPlus,
      color: "text-emerald-400",
    },
  ];

  return (
    <section
      className="
        mt-8
        px-5
        sm:px-7
        lg:px-10
      "
    >
      <div
        className="
          grid
          grid-cols-3
          gap-3
          sm:gap-5
        "
      >
        {stats.map((item, index) => {

          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -4,
                scale: 1.02,
              }}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                p-4
                sm:p-5
                backdrop-blur-xl
              "
            >
              <div className="flex items-center gap-2">
                <Icon
                  size={18}
                  className={item.color}
                />

                <span
                  className="
                    text-xs
                    sm:text-sm
                    text-white/55
                  "
                >
                  {item.label}
                </span>
              </div>

              <h3
                className="
                  mt-3
                  text-xl
                  sm:text-3xl
                  font-bold
                  text-white
                "
              >
                {item.value.toLocaleString()}
              </h3>
            </motion.div>
          );

        })}
      </div>
    </section>
  );
}