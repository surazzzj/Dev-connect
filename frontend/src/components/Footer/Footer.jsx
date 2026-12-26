import { motion } from "framer-motion";
import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaInstagram,
} from "react-icons/fa";

import Container from "../Container";
import FooterColumn from "./FooterColumn";
import footerData from "./footerData";

export default function Footer() {
    return (
        <footer className="relative overflow-hidden pt-20
pb-8
sm:pt-24
sm:pb-10
lg:pt-28">

            {/* Background */}

            <div
                className="
          absolute
          inset-0
          bg-gradient-to-t
          from-fuchsia-500/5
          via-transparent
          to-transparent
        "
            />

            <Container>

                <div
                    className="
            rounded-[28px]
sm:rounded-[34px]
lg:rounded-[40px]
p-6
sm:p-8
lg:p-10
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-3xl
          "
                >

                    <div
                        className="
              grid
              gap-10
lg:gap-12
              lg:grid-cols-[1.2fr_2fr]
            "
                    >

                        {/* Brand */}

                        <motion.div
                            initial={{
                                opacity: 0,
                                x: -30,
                            }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            viewport={{
                                once: true,
                            }}
                        >

                            <h2 className="text-3xl
sm:text-4xl font-black text-white">
                                DevConnect
                            </h2>

                            <p
                                className="
                 mt-5
sm:mt-6
leading-7
sm:leading-8
                  max-w-md
                  text-white/60
                "
                            >
                                A premium social platform where developers
                                connect, collaborate, showcase projects and
                                grow together.
                            </p>

                            <div className="mt-8 flex gap-4">

                                {[FaGithub, FaLinkedin, FaTwitter, FaInstagram].map(
                                    (Icon, index) => (
                                        <motion.button
                                            key={index}
                                            whileHover={{
                                                y: -5,
                                                scale: 1.08,
                                            }}
                                            className="
                        flex
                      h-10
w-10
sm:h-11
sm:w-11
lg:h-12
lg:w-12
                        items-center
                        justify-center
                        rounded-xl
                        border
                        border-white/10
                        bg-white/5
                        text-white/70
                        transition
                        hover:text-fuchsia-300
                      "
                                        >
                                            <Icon size={18} />
                                        </motion.button>
                                    )
                                )}

                            </div>

                        </motion.div>

                        {/* Links */}

                        <div
                            className="
                grid
               gap-8
sm:gap-10
                sm:grid-cols-2
                lg:grid-cols-3
              "
                        >
                            {footerData.map((section, index) => (
                                <FooterColumn
                                    key={section.title}
                                    {...section}
                                    delay={index * 0.1}
                                />
                            ))}
                        </div>

                    </div>

                    {/* Bottom */}

                    <div
                        className="
              mt-10
pt-6
sm:mt-12
sm:pt-8
              border-t
              border-white/10
              text-center
              text-sm
              text-white/40
            "
                    >
                        © 2026 DevConnect. Crafted with ❤️ using React &
                        Spring Boot.
                    </div>

                </div>

            </Container>

        </footer>
    );
}