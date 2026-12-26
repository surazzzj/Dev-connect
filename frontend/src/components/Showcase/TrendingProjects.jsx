import { motion } from "framer-motion";
import {
  Star,
  GitFork,
  Eye,
  CheckCircle2,
} from "lucide-react";

import devconnectImg from "../../assets/images/hero/ChatGPT Image Jul 31, 2026, 04_15_06 PM.webp";
import aiPortfolioImg from "../../assets/images/features/ChatGPT Image Jul 31, 2026, 04_15_15 PM.webp";
import cloudDashboardImg from "../../assets/images/showcase/ChatGPT Image Aug 1, 2026, 01_55_25 PM.webp";

import avatar1 from "../../assets/images/avatars/Gemini_Generated_Image_6fvufe6fvufe6fvu.webp";
import avatar2 from "../../assets/images/avatars/Gemini_Generated_Image_8u0xib8u0xib8u0x.webp";
import avatar3 from "../../assets/images/avatars/Gemini_Generated_Image_y91rvxy91rvxy91r.webp";
import avatar4 from "../../assets/images/avatars/Gemini_Generated_Image_rfsnf4rfsnf4rfsn.webp";

const contributors = [
  avatar1,
  avatar2,
  avatar3,
  avatar4
];

const projects = [
  {
    name: "DevConnect",
    image: devconnectImg,
    description: "Next generation developer community platform.",
    progress: 92,
    stack: ["React", "Spring", "Docker"],
    color: "from-fuchsia-500 to-violet-600",
    stars: "2.3K",
    forks: "318",
    views: "24K",
  },
  {
    name: "AI Portfolio",
    image: aiPortfolioImg,
    description: "Interactive portfolio powered by AI.",
    progress: 81,
    stack: ["Next.js", "OpenAI", "Tailwind"],
    color: "from-cyan-500 to-blue-500",
    stars: "1.8K",
    forks: "212",
    views: "18K",
  },
  {
    name: "Cloud Dashboard",
    image: cloudDashboardImg,
    description: "Modern analytics dashboard.",
    progress: 97,
    stack: ["React", "Spring", "MongoDB"],
    color: "from-emerald-500 to-teal-500",
    stars: "3.4K",
    forks: "486",
    views: "39K",
  },
];

export default function TrendingProjects() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: .7,
      }}
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.05]
        p-8
        backdrop-blur-3xl
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -right-20
          top-0
          h-80
          w-80
          rounded-full
          bg-cyan-500/10
          blur-[140px]
        "
      />

      <div className="relative z-10">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-bold text-white">
              Trending Projects
            </h2>

            <p className="mt-2 text-white/60">
              Popular projects this week
            </p>

          </div>

          <div
            className="
              rounded-full
              border
              border-emerald-500/20
              bg-emerald-500/10
              px-4
              py-2
              text-sm
              text-emerald-300
            "
          >
            Live
          </div>

        </div>

        <div className="mt-10 space-y-6">

          {projects.map((project, index) => (

            <motion.div
              key={project.name}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * .15,
              }}
              whileHover={{
                y: -6,
              }}
              className="
             group
rounded-3xl
border
border-white/10
bg-white/5
p-6
transition-all
duration-500
hover:border-white/20
hover:bg-white/[0.07]
              "
            >

              <div className="flex items-start justify-between">

                <div>

                  <div className="flex items-center gap-3">

                    <div
                      className="
    relative
    h-16
    w-16
    overflow-hidden
    rounded-2xl
    border
    border-white/10
    shrink-0
  "
                    >
                      <img
                        src={project.image}
                        alt={project.name}
                        className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
        "
                      />

                      <div
                        className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/25
            to-transparent
        "
                      />
                    </div>

                    <div>

                      <h3 className="text-xl font-bold text-white">
                        {project.name}
                      </h3>

                      <p className="text-white/60">
                        {project.description}
                      </p>

                    </div>

                  </div>

                </div>

                <CheckCircle2
                  className="text-cyan-400"
                  size={22}
                />

              </div>

              {/* Progress */}

              <div className="mt-8">

                <div className="mb-3 flex justify-between text-sm">

                  <span className="text-white/60">
                    Progress
                  </span>

                  <span className="font-semibold text-white">
                    {project.progress}%
                  </span>

                </div>

                <div className="h-3 rounded-full bg-white/10">

                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    whileInView={{
                      width: `${project.progress}%`,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                    }}
                    className={`
                      h-full
                      rounded-full
                      bg-gradient-to-r
                      ${project.color}
                    `}
                  />

                </div>

              </div>

              {/* Stack */}

              <div className="mt-6 flex flex-wrap gap-3">

                {project.stack.map((tech) => (

                  <span
                    key={tech}
                    className="
                      rounded-full
                      border
                      border-white/10
                      bg-white/5
                      px-4
                      py-2
                      text-sm
                      text-white/70
                    "
                  >
                    {tech}
                  </span>

                ))}

              </div>

              {/* Bottom */}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-y-4">

                <div className="flex flex-wrap gap-4 sm:gap-6">

                  <div className="flex items-center gap-2 text-white/70">

                    <Star
                      size={18}
                      className="text-yellow-400"
                    />

                    {project.stars}

                  </div>

                  <div className="flex items-center gap-2 text-white/70">

                    <GitFork
                      size={18}
                      className="text-cyan-400"
                    />

                    {project.forks}

                  </div>

                  <div className="flex items-center gap-2 text-white/70">

                    <Eye
                      size={18}
                      className="text-fuchsia-400"
                    />

                    {project.views}

                  </div>

                </div>

                {/* Contributors */}

                <div className="flex -space-x-3">

                  {contributors.map((avatar, index) => (
                    <img
                      key={index}
                      src={avatar}
                      alt=""
                      className="
        h-10
        w-10
        rounded-full
        object-cover
        border-2
        border-[#050816]
        transition-transform
        duration-300
        hover:scale-110
    "
                    />
                  ))}

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.div>
  );
}