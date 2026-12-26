import { motion } from "framer-motion";
import { Users, Star, Globe } from "lucide-react";

import Container from "../Container";
import TestimonialCard from "./TestimonialCard";
import testimonials from "./testimonialsData";

const metrics = [
  {
    icon: Users,
    value: "10K+",
    label: "Developers",
    color: "from-fuchsia-500 to-violet-500",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Average Rating",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Globe,
    value: "50+",
    label: "Countries",
    color: "from-cyan-500 to-blue-500",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-32">

      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-24
          h-[600px]
          w-[600px]
          -translate-x-1/2
          rounded-full
          bg-fuchsia-500/10
          blur-[180px]
        "
      />

      <div
        className="
          absolute
          -right-40
          bottom-0
          h-[420px]
          w-[420px]
          rounded-full
          bg-cyan-500/10
          blur-[150px]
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
          viewport={{ once: true }}
          transition={{
            duration: .7,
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
            TESTIMONIALS
          </span>

          <h2
            className="
              mt-8
              text-4xl
              font-black
              leading-tight
              text-white
              md:text-5xl
              xl:text-6xl
            "
          >
            Loved by Developers
            <br />
            Around the World.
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
            Thousands of developers use DevConnect to build
            meaningful connections, showcase their work,
            and collaborate on exciting projects.
          </p>

        </motion.div>

        {/* Testimonials */}

        <div
          className="
            mt-20
            grid
            gap-8
            md:grid-cols-2
          "
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              delay={index * 0.12}
            />
          ))}
        </div>

        {/* Metrics */}

        <div
          className="
            mt-20
            grid
            gap-6
            md:grid-cols-3
          "
        >
          {metrics.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{
                  opacity: 0,
                  y: 30,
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
                  y: -8,
                }}
                className="
                  rounded-[28px]
                  border
                  border-white/10
                  bg-white/[0.05]
                  p-8
                  text-center
                  backdrop-blur-3xl
                "
              >

                <div
                  className={`
                    mx-auto
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    ${item.color}
                  `}
                >
                  <Icon
                    className="text-white"
                    size={28}
                  />
                </div>

                <h3 className="mt-6 text-4xl font-black text-white">
                  {item.value}
                </h3>

                <p className="mt-3 text-white/60">
                  {item.label}
                </p>

              </motion.div>
            );

          })}
        </div>

      </Container>

    </section>
  );
}