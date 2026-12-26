import {
  Briefcase,
  MapPin,
  Globe,
  Mail,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function ProfileAbout({
  profile,
}) {
  const info = [
    {
      icon: Briefcase,
      label: "Role",
      value: profile.role,
      color: "text-fuchsia-400",
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.location,
      color: "text-cyan-400",
    },
    {
      icon: Globe,
      label: "Website",
      value: profile.website,
      color: "text-emerald-400",
      link: true,
    },
    {
      icon: Mail,
      label: "Email",
      value: profile.email,
      color: "text-yellow-400",
    },
  ];

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: .35,
      }}
      className="
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-3xl
        p-5
        sm:p-6
        lg:p-8
      "
    >
      {/* Heading */}

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-white/40">
            Developer Profile
          </p>

          <h2 className="mt-1 text-2xl font-bold text-white">
            About
          </h2>

        </div>

        <div
          className="
            rounded-full
            border
            border-emerald-500/20
            bg-emerald-500/10
            px-3
            py-1
            text-xs
            font-medium
            text-emerald-300
          "
        >
          Available for work
        </div>

      </div>

      {/* About */}

      <p
        className="
          mt-6
          max-w-4xl
          leading-8
          text-white/75
        "
      >
        {profile.about}
      </p>

      {/* Information */}

      <div
        className="
          mt-8
          grid
          gap-4
          sm:grid-cols-2
        "
      >
        {info.map((item) => {

          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              whileHover={{
                y: -3,
              }}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                p-4
                transition
                hover:bg-white/[0.05]
              "
            >
              <div className="flex items-start gap-4">

                <div
                  className="
                    rounded-xl
                    bg-white/5
                    p-3
                  "
                >
                  <Icon
                    size={20}
                    className={item.color}
                  />
                </div>

                <div className="min-w-0">

                  <p className="text-xs text-white/40">
                    {item.label}
                  </p>

                  {item.link ? (
                    <a
                      href={item.value}
                      target="_blank"
                      rel="noreferrer"
                      className="
                        mt-1
                        block
                        truncate
                        text-cyan-400
                        transition
                        hover:text-cyan-300
                      "
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-white/80">
                      {item.value}
                    </p>
                  )}

                </div>

              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Social */}

      <div className="mt-10">

        <p className="mb-4 text-sm text-white/45">
          Connect
        </p>

        <div className="flex flex-wrap gap-4">

          <motion.a
            whileHover={{
              y: -4,
              scale: 1.05,
            }}
            whileTap={{
              scale: .95,
            }}
            href={profile.github}
            target="_blank"
            rel="noreferrer"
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
              hover:bg-white/10
            "
          >
            <FaGithub size={20} />
            <span>GitHub</span>
          </motion.a>

          <motion.a
            whileHover={{
              y: -4,
              scale: 1.05,
            }}
            whileTap={{
              scale: .95,
            }}
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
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
              hover:bg-white/10
            "
          >
            <FaLinkedin size={20} />
            <span>LinkedIn</span>
          </motion.a>

        </div>

      </div>

    </motion.section>
  );
}