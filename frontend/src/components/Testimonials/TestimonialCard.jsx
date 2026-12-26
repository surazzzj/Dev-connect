import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function TestimonialCard({
  testimonial,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay,
      }}
      whileHover={{
        y: -10,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/[0.05]
        p-8
        backdrop-blur-3xl
        transition-all
        duration-500
      "
    >
      {/* Hover Border */}

      <div
        className="
          absolute
          inset-0
          rounded-[32px]
          border
          border-fuchsia-500/0
          transition-all
          duration-500
          group-hover:border-fuchsia-500/30
        "
      />

      {/* Glow */}

      <div
        className="
          absolute
          -right-20
          -top-20
          h-60
          w-60
          rounded-full
          bg-gradient-to-br
          from-fuchsia-500/20
          to-cyan-500/20
          blur-[120px]
          opacity-0
          transition-all
          duration-700
          group-hover:opacity-100
        "
      />

      <div className="relative z-10">

        {/* Quote */}

        <div className="flex items-center justify-between">

          <Quote
            size={34}
            className="text-fuchsia-400"
          />

          <div className="flex gap-1">

            {[...Array(testimonial.rating)].map((_, index) => (
              <Star
                key={index}
                size={18}
                fill="currentColor"
                className="text-yellow-400"
              />
            ))}

          </div>

        </div>

        {/* Review */}

        <p
          className="
            mt-8
            leading-8
            text-white/70
          "
        >
          "{testimonial.review}"
        </p>

        {/* Footer */}

        <div className="mt-10 flex items-center gap-4">

          <motion.img
            whileHover={{
              scale: 1.08,
            }}
            src={testimonial.image}
            alt={testimonial.name}
            className="
              h-16
              w-16
              rounded-full
              border-2
              border-fuchsia-500/30
              object-cover
            "
          />

          <div>

            <h4 className="font-semibold text-white">
              {testimonial.name}
            </h4>

            <p className="text-white/50">
              {testimonial.role}
            </p>

            <span className="text-sm text-fuchsia-300">
              {testimonial.company}
            </span>

          </div>

        </div>

      </div>
    </motion.div>
  );
}