import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  image,
  large = false,
  color,
  delay = 0,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={
        window.innerWidth >= 1024
          ? {
            y: -8,
            rotateX: 2,
            scale: 1.015,
          }
          : {}
      }
      className={`
        group
        relative
        flex
        h-full
        flex-col
        overflow-hidden
       rounded-[28px]
sm:rounded-[32px]
        border
        border-white/10
        bg-white/[0.04]
        p-5
sm:p-6
lg:p-8
        backdrop-blur-3xl
        transition-all
        duration-500
        ${className}
      `}
    >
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

      <div
        className={`
          absolute
          -right-20
          -top-20
          h-52
          w-52
          rounded-full
          bg-gradient-to-br
          ${color}
          opacity-20
          blur-3xl
          transition-all
          duration-700
          group-hover:scale-125
        `}
      />

      <div className="relative z-10 flex h-full flex-col">

        <motion.div
          whileHover={{ rotate: 8, scale: 1.1 }}
          className={`
            flex
           h-14
w-14
sm:h-16
sm:w-16
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            ${color}
            shadow-lg
          `}
        >
          <Icon
            className="text-white"
            size={window.innerWidth < 640 ? 24 : 30}
          />
        </motion.div>

        <h3 className="mt-8 text-xl
sm:text-2xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-4 text-sm
leading-6
sm:text-base
sm:leading-7 text-white/60">
          {description}
        </p>

        <div
          className={`
        group/image
    relative
    mt-6
    w-full
    overflow-hidden
    rounded-[24px]
    border
    border-white/10
    bg-black/20
     ${large ? "h-72" : "h-56"} 
  `}
        >
          <img
            src={image}
            alt={title}
            className="
    h-full
    w-full
    object-cover
    object-center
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
        </div>

        <motion.div
          whileHover={{ x: 6 }}
          className="
            mt-auto
            flex
            items-center
            gap-2
            pt-6
sm:pt-8
            font-medium
           text-fuchsia-300
group-hover:text-white
transition-colors
          "
        >
          Learn More
          <ArrowRight size={18} />
        </motion.div>

      </div>
    </motion.div>
  );
}