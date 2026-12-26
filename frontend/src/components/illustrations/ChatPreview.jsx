import { motion } from "framer-motion";

const messages = [
  {
    text: "Hey! Want to collaborate?",
    left: true,
  },
  {
    text: "Absolutely 🚀",
    left: false,
  },
  {
    text: "Let's build DevConnect!",
    left: true,
  },
];

export default function ChatPreview() {
  return (
    <div className="w-full space-y-2">

      {messages.map((msg, index) => (

        <motion.div
          key={index}
          initial={{
            opacity: 0,
            x: msg.left ? -30 : 30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            delay: index * 0.25,
          }}
          className={`flex ${msg.left ? "justify-start" : "justify-end"}`}
        >

          <div
            className={`
              max-w-[80%]
              rounded-2xl
              px-4
              py-3
              text-sm
              ${
                msg.left
                  ? "bg-white/10 text-white"
                  : "bg-fuchsia-500 text-white"
              }
            `}
          >
            {msg.text}
          </div>

        </motion.div>

      ))}

    </div>
  );
}