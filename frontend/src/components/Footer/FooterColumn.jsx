import { motion } from "framer-motion";

export default function FooterColumn({
    title,
    links,
    delay = 0,
}) {
    return (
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
                delay,
            }}
        >
            <h3 className="font-bold text-white">
                {title}
            </h3>

            <div className="mt-6 space-y-4">

                {links.map((link) => (
                    <button
                        key={link}
                        className="
              block
              text-left
              text-white/55
              transition
              hover:text-fuchsia-300
            "
                    >
                        {link}
                    </button>
                ))}

            </div>
        </motion.div>
    );
}