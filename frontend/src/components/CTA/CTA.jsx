import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

import Container from "../Container";
import GlowButton from "../ui/GlowButton";
import FloatingStats from "./FloatingStats";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-32">

      {/* Background */}

      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-transparent
          via-fuchsia-500/5
          to-transparent
        "
      />

      <div
        className="
          absolute
          left-1/2
          top-1/2
          h-[700px]
          w-[700px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-fuchsia-500/10
          blur-[220px]
        "
      />

      <Container>

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
            relative
            overflow-hidden
            rounded-[42px]
            border
            border-white/10
            bg-white/[0.05]
            px-8
            py-20
            text-center
            backdrop-blur-3xl
            shadow-[0_0_80px_rgba(168,85,247,.18)]
            md:px-14
          "
        >

          {/* Decorative Glow */}

          <motion.div
            animate={{
              scale: [1, 1.12, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
            }}
            className="
              absolute
              -top-40
              left-1/2
              h-[420px]
              w-[420px]
              -translate-x-1/2
              rounded-full
              bg-gradient-to-br
              from-fuchsia-500/30
              via-violet-500/20
              to-cyan-500/30
              blur-[140px]
            "
          />

          <div className="relative z-10">

            <span
              className="
                inline-flex
                rounded-full
                border
                border-fuchsia-500/20
                bg-fuchsia-500/10
                px-5
                py-2
                text-sm
                font-medium
                text-fuchsia-300
              "
            >
              START TODAY
            </span>

            <h2
              className="
                mx-auto
                mt-8
                max-w-4xl
                text-4xl
                font-black
                leading-tight
                text-white
                md:text-6xl
              "
            >
              Build Your Developer
              <br />
              Network Today.
            </h2>

            <p
              className="
                mx-auto
                mt-8
                max-w-2xl
                text-lg
                leading-8
                text-white/60
              "
            >
              Join thousands of developers showcasing projects,
              discovering opportunities and building meaningful
              connections across the globe.
            </p>

            <div
              className="
                mt-12
                flex
                flex-wrap
                justify-center
                gap-5
              "
            >

              <GlowButton>
                Get Started
              </GlowButton>

              <button
                className="
                  flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  px-8
                  py-4
                  text-white
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:bg-white/10
                "
              >
                <Play size={18} />

                Watch Demo

                <ArrowRight size={18} />
              </button>

            </div>

            <FloatingStats />

          </div>

        </motion.div>

      </Container>

    </section>
  );
}