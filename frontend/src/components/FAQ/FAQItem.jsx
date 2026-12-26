import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FAQItem({
  faq,
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        group
        overflow-hidden
        rounded-[28px]
        border
        border-white/10
        bg-white/[0.05]
        backdrop-blur-3xl
      "
    >
      {/* Question */}

      <button
        onClick={() => setOpen(!open)}
        className="
          flex
          w-full
          items-center
          justify-between
          p-5
sm:p-6
lg:p-7
          text-left
          transition
        "
      >

        <h3
          className="
            pr-8
            text-base
sm:text-lg
            font-semibold
            text-white
            transition
            group-hover:text-fuchsia-300
          "
        >
          {faq.question}
        </h3>

        <motion.div
          animate={{
            rotate: open ? 180 : 0,
          }}
          transition={{
            duration: .25,
          }}
          className="
            flex
            h-9
w-9
sm:h-10
sm:w-10
lg:h-11
lg:w-11
            items-center
            justify-center
            rounded-xl
            border
            border-white/10
            bg-white/5
          "
        >
          {open ? (
            <Minus
              size={18}
              className="text-fuchsia-300"
            />
          ) : (
            <Plus
              size={18}
              className="text-white/70"
            />
          )}
        </motion.div>

      </button>

      {/* Answer */}

      <AnimatePresence initial={false}>

        {open && (

          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: .35,
              ease: "easeInOut",
            }}
          >
            <div
              className="
                border-t
                border-white/10
               px-5
pb-5
pt-4
sm:px-6
sm:pb-6
sm:pt-5
lg:px-7
lg:pb-7
              "
            >
              <p
                className="
               leading-7
sm:leading-8
                  text-white/60
                "
              >
                {faq.answer}
              </p>
            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.div>
  );
}