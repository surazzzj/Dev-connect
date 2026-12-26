import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

export default function PricingCard({
  plan,
  delay = 0,
}) {
  const Icon = plan.icon;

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
      whileHover={
        window.innerWidth >= 1024
          ? {
            y: -12,
            scale: 1.02,
          }
          : {}
      }
      className={`
        group
        relative
        overflow-hidden
        rounded-[26px] sm:rounded-[30px] lg:rounded-[34px]
        border
        backdrop-blur-3xl
        transition-all
        duration-500
        ${plan.popular
          ? "border-fuchsia-500/40 bg-white/[0.07] shadow-[0_0_80px_rgba(168,85,247,.25)]"
          : "border-white/10 bg-white/[0.05]"
        }
      `}
    >

      {/* Popular Badge */}

      {plan.popular && (
        <div
          className="
            absolute
            right-6
            top-6
            rounded-full
            bg-gradient-to-r
            from-fuchsia-500
            to-violet-600
            px-4
            py-2
            text-xs
            font-semibold
            text-white
            shadow-lg
          "
        >
          MOST POPULAR
        </div>
      )}

      {/* Background Glow */}

      <div
        className={`
          absolute
          -right-24
          -top-24
          h-64
          w-64
          rounded-full
          bg-gradient-to-br
          ${plan.color}
          opacity-20
          blur-[120px]
          transition-all
          duration-700
          group-hover:scale-125
        `}
      />

      <div
        className="
    relative
    z-10
    p-6
    sm:p-7
    lg:p-8
  "
      >

        {/* Icon */}

        <motion.div
          whileHover={{
            rotate: 8,
            scale: 1.1,
          }}
          className={`
            flex
         h-14
w-14
rounded-xl
sm:h-16
sm:w-16
sm:rounded-2xl
            items-center
            justify-center
            bg-gradient-to-br
            ${plan.color}
            shadow-xl
          `}
        >
          <Icon
            className="text-white"
            size={26}
          />
        </motion.div>

        {/* Plan */}

        <h3 className="mt-8 text-2xl
sm:text-[30px]
lg:text-3xl font-black text-white">
          {plan.title}
        </h3>

        <p className="mt-2 sm:mt-3 text-white/60">
          {plan.description}
        </p>

        {/* Price */}

        <div className="mt-7 sm:mt-9 lg:mt-10">

          <span className="text-4xl
sm:text-5xl font-black text-white">
            {plan.price}
          </span>

          {plan.price !== "Free" &&
            plan.price !== "Custom" && (
              <span className="ml-2 text-white/50">
                /month
              </span>
            )}

        </div>

        {/* Divider */}

        <div className="my-7 sm:my-9 lg:my-10 h-px bg-white/10" />

        {/* Features */}

        <div className="space-y-4 sm:space-y-5">

          {plan.features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3"
            >

              <div
                className="
                  flex
               h-5
w-5
sm:h-6
sm:w-6
                  items-center
                  justify-center
                  rounded-full
                  bg-fuchsia-500/20
                "
              >
                <Check
                  size={12}
                  className="text-fuchsia-300"
                />
              </div>

              <span className="text-sm sm:text-base text-white/70">
                {feature}
              </span>

            </div>
          ))}

        </div>

        {/* Button */}

        <motion.button
          whileHover={{
            scale: 1.03,
          }}
          whileTap={{
            scale: .97,
          }}
          className={`
           mt-8 sm:mt-10 lg:mt-12
            flex
            w-full
            items-center
            justify-center
            gap-3
           rounded-xl sm:rounded-2xl
           px-5 sm:px-6
            py-3.5 sm:py-4
            font-semibold
            transition-all
            duration-300
            ${plan.popular
              ? "bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white shadow-lg"
              : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
            }
          `}
        >
          Get Started

          <ArrowRight size={18} />
        </motion.button>

      </div>

    </motion.div>
  );
}