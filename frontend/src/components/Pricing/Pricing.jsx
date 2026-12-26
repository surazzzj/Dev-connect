import { motion } from "framer-motion";

import Container from "../Container";
import PricingCard from "./PricingCard";
import pricing from "./pricingData";

export default function Pricing() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">

      {/* Left Glow */}

      <div
        className="
          absolute
          -left-40
          top-24
          h-[600px]
          w-[600px]
          rounded-full
          bg-fuchsia-500/10
          blur-[170px]
        "
      />

      {/* Right Glow */}

      <div
        className="
          absolute
          -right-40
          bottom-0
          h-[600px]
          w-[600px]
          rounded-full
          bg-cyan-500/10
          blur-[170px]
        "
      />

      <Container>

        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <span
            className="
              inline-flex
              items-center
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
            PRICING
          </span>

          <h2
            className="
    mt-6
    text-3xl
    font-black
    leading-tight
    text-white
    sm:text-4xl
    lg:text-5xl
    xl:text-6xl
  "
          >
            Simple Pricing.
            <br />
            Powerful Features.
          </h2>

          <p
            className="
  mx-auto
  mt-5
  max-w-2xl
  text-base
  leading-7
  text-white/60
  sm:mt-6
  sm:text-lg
  sm:leading-8
"
          >
            Whether you're an individual developer, a freelancer,
            or a growing engineering team, DevConnect scales with
            your journey.
          </p>

        </motion.div>

        {/* Pricing Cards */}

        <div
          className="
           mt-12
sm:mt-16
lg:mt-20
            grid
            gap-6
            lg:grid-cols-3
          "
        >
          {pricing.map((plan, index) => (
            <PricingCard
              key={plan.title}
              plan={plan}
              delay={index * 0.12}
            />
          ))}
        </div>

        {/* Bottom Trust */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.4,
          }}
          className="mt-10 sm:mt-14 lg:mt-16 text-center"
        >

          <p className="text-base sm:text-lg text-white/60">
            🚀 No credit card required.
          </p>

          <p className="mt-2 sm:mt-3 text-white/40">
            Join thousands of developers building the future together.
          </p>

        </motion.div>

      </Container>

    </section>
  );
}