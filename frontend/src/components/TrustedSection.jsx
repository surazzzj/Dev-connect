import { motion } from "framer-motion";
import Container from "./Container";

const companies = [
  "Google",
  "Microsoft",
  "GitHub",
  "Docker",
  "Spring",
  "React",
  "MongoDB",
  "Cloudinary",
];

export default function TrustedSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">

      <Container>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="
text-center
text-[11px]
sm:text-sm
uppercase
tracking-[0.28em]
sm:tracking-[0.35em]
text-white/40
"
        >
          Built With Modern Technologies
        </motion.p>

        <div className="relative mt-16 w-full overflow-hidden">

          <motion.div
            animate={{
              x: ["0%", "-50%"]
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "linear"
            }}
            className="
flex
w-max
gap-4
sm:gap-6
lg:gap-8
"
          >

            {[...companies, ...companies].map((company, index) => (

              <div
                key={index}
                className="
rounded-full
border
border-white/10
bg-white/5

px-5
sm:px-7
lg:px-8

py-3
sm:py-4

text-sm
sm:text-base
lg:text-lg

font-semibold
text-white/70

backdrop-blur-xl
transition-all
duration-300

hover:border-fuchsia-500/40
hover:bg-white/8
hover:text-white
"
              >
                {company}
              </div>

            ))}

          </motion.div>

        </div>

      </Container>

    </section>
  );
}