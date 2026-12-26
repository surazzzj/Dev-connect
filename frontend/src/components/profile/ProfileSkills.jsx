import { motion } from "framer-motion";

import technologies from "../feed/stack/technologies";

export default function ProfileSkills({
  skills,
}) {
  return (
    <section
      className="
        mt-8
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.04]
        p-8
        backdrop-blur-3xl
      "
    >
      <h2 className="text-2xl font-bold text-white">
        Skills
      </h2>

      <div className="mt-6 flex flex-wrap gap-4">

        {skills.map((skill) => {

          const tech = technologies[skill];

          return (
            <motion.div
              key={skill}
              whileHover={{
                y: -4,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-5
                py-3
                transition
                hover:border-fuchsia-500/30
              "
            >
              {tech && (
                <img
                  src={tech.logo}
                  alt={skill}
                  className="h-6 w-6"
                />
              )}

              <span className="font-medium text-white">
                {skill}
              </span>

            </motion.div>
          );

        })}

      </div>
    </section>
  );
}