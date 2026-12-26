import { motion } from "framer-motion";
import { CheckCircle2, Users, Image, Heart } from "lucide-react";
import useCountUp from "../../../../hooks/useCountUp";

export default function ProfileCard() {

  const followers = useCountUp(2400);
  const posts = useCountUp(86);
  const likes = useCountUp(18000);

  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      transition={{ duration: 0.3 }}
      className="
        rounded-[28px]
        border
        border-white/10
        bg-white/5
        p-6
        backdrop-blur-3xl
      "
    >
      {/* Cover */}

      <div
        className="
          relative
          h-28
          rounded-2xl
          bg-gradient-to-r
          from-fuchsia-500
          via-violet-500
          to-cyan-400
        "
      />

      {/* Avatar */}

      <div className="-mt-10 flex justify-center">

        <div
          className="
            relative
            h-20
            w-20
            rounded-full
            border-4
            border-[#07070A]
            bg-gradient-to-br
            from-fuchsia-500
            to-cyan-400
          "
        >
          <span
            className="
              absolute
              bottom-1
              right-1
              h-4
              w-4
              rounded-full
              border-2
              border-[#07070A]
              bg-green-400
            "
          />
        </div>

      </div>

      {/* User */}

      <div className="mt-5 text-center">

        <div className="flex items-center justify-center gap-2">

          <h3 className="text-xl font-bold text-white">
            Suraj Rawat
          </h3>

          <CheckCircle2
            size={18}
            className="text-cyan-400"
          />

        </div>

        <p className="mt-1 text-white/50">
          Full Stack Developer
        </p>

      </div>

      {/* Stats */}

      <div className="mt-8 grid grid-cols-3 gap-3">

        <StatCard
          icon={<Users size={18} />}
          value={`${(followers / 1000).toFixed(1)}K`}
          label="Followers"
        />

        <StatCard
          icon={<Image size={18} />}
          value={posts}
          label="Posts"
        />

        <StatCard
          icon={<Heart size={18} />}
          value={`${Math.floor(likes / 1000)}K`}
          label="Likes"
        />

      </div>
    </motion.div>
  );
}

function StatCard({ icon, value, label }) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-white/5
        py-4
        text-center
      "
    >
      <div className="flex justify-center text-fuchsia-400">
        {icon}
      </div>

      <h4 className="mt-3 text-lg font-bold text-white">
        {value}
      </h4>

      <p className="mt-1 text-xs text-white/50">
        {label}
      </p>
    </div>
  );
}