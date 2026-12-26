import { motion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Heart,
  MessageCircle,
  Send,
} from "lucide-react";
import useCountUp from "../../hooks/useCountUp";
import heroDashboard from "../../assets/images/hero/ChatGPT Image Jul 31, 2026, 04_15_06 PM.webp";
import socialFeed from "../../assets/images/hero/Gemini_Generated_Image_113xev113xev113x.webp";

import avatar1 from "../../assets/images/avatars/Gemini_Generated_Image_6fvufe6fvufe6fvu.webp";
import avatar2 from "../../assets/images/avatars/Gemini_Generated_Image_8u0xib8u0xib8u0x.webp";
import avatar3 from "../../assets/images/avatars/Gemini_Generated_Image_y91rvxy91rvxy91r.webp";

export default function DashboardPreview() {

  const developers = useCountUp(12400);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{
        opacity: 1,
        y: [0, -8, 0]
      }}

      transition={{
        duration: 3,
        // repeat: Infinity,
        ease: "easeInOut"
      }}
      className="
        relative
        mx-auto
      w-full
max-w-[330px]
sm:max-w-[420px]
lg:max-w-[500px]
xl:max-w-[560px]
        px-2
sm:px-0
      "
    >
      {/* Floating notification */}

      <motion.div
        animate={{ y: [-6, 6, -6] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="
  absolute
  -top-10
  right-2
  z-30
  hidden
  items-center
  rounded-2xl
  border
  border-white/10
  bg-white/10
  px-4
  py-3
  backdrop-blur-3xl
  shadow-[0_20px_40px_rgba(0,0,0,.35)]
  lg:flex
"
      >
        <div className="flex items-center gap-3">
          <Bell size={18} className="text-fuchsia-400" />

          <div>
            <p className="text-sm font-medium text-white">New follower</p>

            <p className="text-xs text-white/60">Riya Sharma</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          -z-10
          h-[260px]
          w-[260px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-gradient-to-br
         from-fuchsia-500/30
via-violet-600/20
to-cyan-400/30
          blur-[120px]
          sm:h-[320px]
          sm:w-[320px]
          lg:h-[420px]
          lg:w-[420px]
        "
      />

      {/* Main dashboard */}

      <motion.div
        whileHover={
          window.innerWidth >= 1024
            ? {
              y: -8,
            }
            : {}
        }
        transition={{
          duration: 0.35
        }}
        className="
  relative
  z-10
  overflow-hidden
  rounded-[32px]
  border
  border-white/10
  bg-white/[0.06]
  p-4
  backdrop-blur-3xl
  sm:p-5
  lg:p-6

  shadow-[0_10px_30px_rgba(0,0,0,0.3)]
  transition-all
  duration-500
  ease-out

  hover:-translate-y-1
  hover:border-white/20
  hover:shadow-[0_30px_100px_-10px_rgba(0,0,0,0.7),0_15px_40px_-5px_rgba(168,85,247,0.3)]
"
      >
        {/* Top bar */}

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div
              className="
        relative
        h-11
        w-11
        overflow-hidden
        rounded-2xl
        border
        border-white/15
        sm:h-12
        sm:w-12
      "
            >
              <img
                src={socialFeed}
                alt="Profile"
                className="
          h-full
          w-full
          object-cover
        "
              />

              <div className="absolute inset-0 bg-black/10" />
            </div>

            <div>

              <div className="flex items-center gap-2">

                <p className="text-sm font-semibold text-white sm:text-base">
                  Suraj Rawat
                </p>

                <CheckCircle2
                  size={16}
                  className="text-cyan-400"
                />

              </div>

              <p className="text-xs text-white/50">
                @suraj
              </p>

            </div>

          </div>

          <motion.div
            animate={{
              scale: [1, 1.06, 1]
            }}

            transition={{
              repeat: Infinity,
              duration: 2
            }}

            className="
rounded-full
border
border-emerald-500/30
bg-emerald-500/10
px-3
py-1
text-xs
font-medium
text-emerald-300
"
          >
            Online
          </motion.div>

        </div>

        {/* Post card */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .35 }}
          className="
mt-5
rounded-[28px]
border
border-white/10
bg-white/[0.05]
p-4
"
        >
          <p className="text-sm leading-6 text-white/80">
            Building the next generation social platform with React 19, Spring
            Boot and Docker 🚀
          </p>

          <div
            className="
    group
    relative
    mt-4
    h-28
    overflow-hidden
    rounded-3xl
    border
    border-white/10
    sm:h-36
    lg:h-44
  "
          >
            <motion.img
              src={heroDashboard}
              alt="DevConnect Dashboard"
              animate={{
                scale: [1, 1.04, 1],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
      h-full
      w-full
      object-cover
      transition-transform
      duration-700
      group-hover:scale-110
"
            />

            <div
              className="
      absolute
      inset-0
      bg-gradient-to-t
      from-black/35
      via-transparent
      to-transparent
    "
            />

            <div
              className="
      absolute
      left-1/2
      top-1/2
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      border
      border-white/20
      bg-white/15
      px-5
      py-2.5
      text-xs
      font-semibold
      text-white
      backdrop-blur-xl
      sm:px-6
      sm:py-3
      sm:text-sm
    "
            >
              DevConnect
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Heart size={20} className="text-pink-400" />
              <MessageCircle size={20} className="text-white/70" />
              <Send size={20} className="text-white/70" />
            </div>

            <span className="text-sm text-white/60">❤ 1.2K</span>
          </div>
        </motion.div>

        {/* Bottom cards */}

        <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:gap-4 sm:grid-cols-2">
          <div className="rounded-[24px] border border-white/10 bg-white/[0.05] p-4">
            <p className="text-sm text-white/50">Followers</p>

            <p className="mt-2 text-xl font-bold text-white sm:text-2xl">
              2.4K
            </p>

            <div className="mt-3 flex -space-x-3">
              {[avatar1, avatar2, avatar3].map((avatar, index) => (
                <img
                  key={index}
                  src={avatar}
                  alt=""
                  className="
        h-9
        w-9
        rounded-full
        border-2
        border-[#181824]
        object-cover
      "
                />
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-white/10 bg-white/[0.05] p-4">
            <p className="text-sm text-white/50">Active now</p>

            <div className="mt-3 space-y-3">
              {["Emma", "Alex", "Ryan"].map((name) => (
                <div key={name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={
                        name === "Emma"
                          ? avatar1
                          : name === "Alex"
                            ? avatar2
                            : avatar3
                      }
                      alt=""
                      className="
        h-8
        w-8
        rounded-full
        object-cover
        transition-transform
duration-300
hover:scale-110
    "
                    />
                    <span className="text-sm text-white">{name}</span>
                  </div>

                  <span className="h-2 w-2 rounded-full bg-green-400" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .55 }}
          className="
mt-5
flex
flex-col
gap-4
sm:flex-row
sm:justify-between
rounded-2xl
border
border-white/10
bg-white/[0.05]
p-3
sm:p-4
"
        >
          <div>
            <p className="text-sm text-white/50">Active Developers</p>
            <p className="mt-1 text-xl font-bold text-white">
              {(developers / 1000).toFixed(1)}K
            </p>
            <p className="text-xs text-emerald-400">
              ↑ 18% this month
            </p>
          </div>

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
              to-cyan-500
              font-bold
              text-white
              sm:h-12
              sm:w-12
            "
          >
            +24%
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}