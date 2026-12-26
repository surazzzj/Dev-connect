import { motion } from "framer-motion";

import Container from "../Container";
import FAQItem from "./FAQItem";
import faqs from "./faqData";

export default function FAQ() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-32">

      {/* Background Glow */}

      <div
        className="
          absolute
          left-1/2
          top-20
          h-[650px]
          w-[650px]
          -translate-x-1/2
          rounded-full
          bg-fuchsia-500/10
          blur-[180px]
        "
      />

      <div
        className="
          absolute
          -left-32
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
            FAQ
          </span>

          <h2
            className="
           text-3xl
sm:text-4xl
md:text-5xl
xl:text-6xl
font-black
leading-tight
            "
          >
            Frequently Asked
            <br />
            Questions
          </h2>

          <p
            className="
              mx-auto
              mt-8
              max-w-2xl
              text-base
sm:text-lg
leading-7
sm:leading-8
              text-white/60
            "
          >
            Everything you need to know about DevConnect.
            Still have questions? We're always here to help.
          </p>

        </motion.div>

        {/* FAQ Grid */}

        <div
          className="
            mt-12
sm:mt-16
lg:mt-20
            grid
            gap-6
            lg:grid-cols-2
          "
        >
          {faqs.map((faq) => (
            <FAQItem
              key={faq.question}
              faq={faq}
            />
          ))}
        </div>

      </Container>

    </section>
  );
}