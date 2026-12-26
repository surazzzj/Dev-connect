import { motion } from "framer-motion";
import {
  Building2,
  CalendarDays,
  MapPin,
} from "lucide-react";

export default function ExperienceCard({
  experience,
}) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      className="
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-white/10
        bg-white/[0.04]
        p-7
        backdrop-blur-3xl
      "
    >
      {/* Timeline Dot */}

      <div
        className="
          absolute
          left-0
          top-8
          h-4
          w-4
          -translate-x-1/2
          rounded-full
          bg-fuchsia-500
          shadow-[0_0_25px_rgba(217,70,239,.8)]
        "
      />

      <h3 className="text-xl font-bold text-white">
        {experience.role}
      </h3>

      <div className="mt-2 flex flex-wrap gap-5 text-sm text-white/60">

        <div className="flex items-center gap-2">
          <Building2 size={16} />
          {experience.company}
        </div>

        <div className="flex items-center gap-2">
          <CalendarDays size={16} />
          {experience.duration}
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={16} />
          {experience.location}
        </div>

      </div>

      <p className="mt-5 leading-7 text-white/75">
        {experience.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">

        {experience.technologies.map((tech) => (
          <span
            key={tech}
            className="
              rounded-full
              border
              border-fuchsia-500/20
              bg-fuchsia-500/10
              px-3
              py-1
              text-xs
              text-fuchsia-300
            "
          >
            {tech}
          </span>
        ))}

      </div>
    </motion.article>
  );
}