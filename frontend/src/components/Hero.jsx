import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import AnimatedGrid from "./ui/AnimatedGrid";
import { useAuth } from "../context/AuthContext";

import DashboardPreview from "./Hero/DashboardPreview";
import FloatingReactionBubbles from "./Hero/widgets/FloatingReactionBubbles";
import AuroraBackground from "./ui/AuroraBackground";
import MouseSpotlight from "./ui/MouseSpotlight";

import GlowButton from "./ui/GlowButton";
import GlassCard from "./ui/GlassCard";
import Container from "./Container";
import ScrollIndicator from "./ui/ScrollIndicator";

export default function Hero() {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    return (
        <section
            className="
    relative
    overflow-x-hidden
    pt-28
    pb-20
    lg:min-h-[760px]
    flex
    items-center
  "
        >
            <AuroraBackground />
            <AnimatedGrid />
            <MouseSpotlight />
            <Container className="relative z-10">
                <FloatingReactionBubbles />
                <GlassCard
                    className="
            relative
            overflow-hidden
            rounded-[42px]
            border
            border-white/10
            bg-white/[0.04]
            backdrop-blur-3xl
            shadow-[0_0_100px_rgba(140,69,255,.12)]
          "
                >
                    {/* Left Glow */}

                    <div
                        className="
              absolute
              -left-24
lg:-left-44
              top-1/2
              -translate-y-1/2
              h-[420px]
              w-[420px]
              rounded-full
              bg-fuchsia-500/20
              blur-[140px]
            "
                    />

                    {/* Right Glow */}

                    <div
                        className="
              absolute
              -right-24
lg:-right-40
              top-1/2
              -translate-y-1/2
              h-[420px]
              w-[420px]
              rounded-full
              bg-cyan-500/15
              blur-[150px]
            "
                    />

                    <div
                        className="
relative
z-10
grid
items-center
gap-12
sm:gap-16
lg:gap-20
xl:gap-28
px-5
py-10
sm:px-8
sm:py-12
lg:px-16
lg:py-16
lg:grid-cols-2
"
                    >
                        {/* LEFT */}

                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div
                                className="
                  inline-flex
                  items-center
                  rounded-full
                  border
                  border-fuchsia-500/30
                  bg-fuchsia-500/10
                  px-5
                  py-2
                  text-sm
                  text-fuchsia-300
                "
                            >
                                ✨ The Future of Developer Networking
                            </div>

                            <h1
                                className="
mt-8
text-4xl
leading-[0.95]
font-black
tracking-tight
text-white
sm:text-5xl
md:text-6xl
xl:text-7xl
"
                            >
                                Connect.
                                <br />
                                Create.
                                <br />
                                <span
                                    className="
    bg-gradient-to-r
    from-fuchsia-400
    via-violet-300
    to-cyan-400
    bg-clip-text
    text-transparent
    animate-gradient-x
  "
                                >
                                    Inspire.
                                </span>
                            </h1>

                            <p
                                className="
                  mt-8
                  max-w-xl
                  text-base
leading-7
sm:text-lg
sm:leading-8
                  text-white/65
                "
                            >
                                Connect with developers, showcase your projects, collaborate in real time and build meaningful
                                opportunities through one modern platform.
                            </p>

                            <div className="   mt-10
    flex
    flex-col
    gap-3
    sm:mt-12
    sm:flex-row
    sm:flex-wrap
    sm:gap-5">
                                <GlowButton onClick={() => navigate(isAuthenticated ? "/dashboard" : "/register")}>
                                    {isAuthenticated ? "Open Dashboard" : "Get Started"}
                                </GlowButton>

                                <a
                                    href="#showcase"
                                    className="
flex
items-center
justify-center
gap-2
rounded-full
border
border-white/10
bg-white/5
px-5
py-3
text-sm
sm:px-6
sm:py-3.5
sm:text-[15px]
lg:px-8
lg:py-4
lg:text-base
text-white
backdrop-blur-xl
transition
hover:bg-white/10
whitespace-nowrap
"
                                >
                                    <Play size={18} />

                                    Live Preview

                                    <ArrowRight size={18} />
                                </a>
                            </div>
                        </motion.div>

                        {/* RIGHT */}

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="
                relative
                flex
                items-center
                justify-center
              "
                        >
                            {/* Glow Behind Dashboard */}

                            <div
                                className="
absolute
h-[260px]
w-[260px]
sm:h-[320px]
sm:w-[320px]
lg:h-[380px]
lg:w-[380px]
rounded-full
bg-gradient-to-br
from-fuchsia-500/40
via-violet-500/30
to-cyan-500/40
blur-[120px]
"
                            />

                            <DashboardPreview />
                        </motion.div>
                    </div>
                </GlassCard>
                <ScrollIndicator />
            </Container>
        </section>
    );
}