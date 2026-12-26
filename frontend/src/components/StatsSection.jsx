import { motion } from "framer-motion";
import Container from "./Container";

const stats = [
  {
    number: "10K+",
    label: "Developers",
  },
  {
    number: "500K+",
    label: "Posts Shared",
  },
  {
    number: "99.99%",
    label: "Server Uptime",
  },
  {
    number: "150+",
    label: "Countries",
  },
];

export default function StatsSection() {
  return (
    <section className="relative py-32">

      <Container>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="
            grid
            gap-8
            md:grid-cols-2
            xl:grid-cols-4
          "
        >
          {stats.map((stat, index) => (

            <motion.div
              key={stat.label}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * .1,
              }}
              className="
                relative
                overflow-hidden
                rounded-[30px]
                border
                border-white/10
                bg-white/[0.03]
                p-10
                backdrop-blur-3xl
              "
            >
              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-br
                  from-fuchsia-500/10
                  to-cyan-500/10
                  opacity-0
                  transition
                  duration-500
                  hover:opacity-100
                "
              />

              <h2 className="relative text-5xl font-black text-white">
                {stat.number}
              </h2>

              <p className="relative mt-4 text-white/60">
                {stat.label}
              </p>

            </motion.div>

          ))}
        </motion.div>

      </Container>

    </section>
  );
}