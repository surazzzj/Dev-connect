import {
  Brain,
  Rocket,
  Users,
  ShieldCheck,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import FeatureCard from "./FeatureCard";

import aiMatchingImage from "../../assets/images/features/ChatGPT Image Jul 31, 2026, 04_15_15 PM.webp";
import portfolioImage from "../../assets/images/features/portfolio_showcase_browser_illustration.webp";
import communityImage from "../../assets/images/features/developer_community_avatars_illustration.webp";
import chatImage from "../../assets/images/features/ChatGPT Image Aug 1, 2026, 12_15_23 PM.webp";
import securityImage from "../../assets/images/features/secure_platform_shield_illustration.webp";
import modernUIImage from "../../assets/images/features/modern_experience_glass_panels_illustration.webp";

const features = [
  {
    icon: Brain,
    title: "AI Matching",
    description:
      "Find developers with similar skills and interests using intelligent recommendations.",
    color: "from-fuchsia-500 to-violet-600",
    size: "large",
    image: aiMatchingImage,
  },
  {
    icon: Rocket,
    title: "Portfolio Showcase",
    description:
      "Present your projects with stunning layouts and interactive previews.",
    color: "from-cyan-500 to-blue-500",
    size: "normal",
     image: portfolioImage,
  },
  {
    icon: Users,
    title: "Developer Community",
    description:
      "Connect with developers, collaborate on projects and expand your network.",
    color: "from-violet-500 to-indigo-600",
    size: "normal",
     image: communityImage,
  },
  {
    icon: MessageCircle,
    title: "Real-Time Chat",
    description:
      "Enjoy fast conversations with modern messaging built for developers.",
    color: "from-emerald-500 to-teal-500",
    size: "large",
     image: chatImage,
  },
  {
    icon: ShieldCheck,
    title: "Secure Platform",
    description:
      "Authentication, privacy and protected interactions powered by modern security.",
    color: "from-pink-500 to-rose-500",
    size: "normal",
     image: securityImage,
  },
  {
    icon: Sparkles,
    title: "Modern Experience",
    description:
      "Smooth animations, premium UI and delightful interactions across the platform.",
    color: "from-amber-500 to-orange-500",
    size: "normal",
     image: modernUIImage,
  },
];

export default function Features() {
  return (
    <section className="relative py-32">

      {/* Background Blur */}

      <div
        className="
          absolute
          left-1/2
          top-32
          h-[500px]
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-fuchsia-500/10
          blur-[140px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="mx-auto max-w-3xl text-center">

          <span
            className="
              rounded-full
              border
              border-fuchsia-500/20
              bg-fuchsia-500/10
              px-5
              py-2
              text-sm
              text-fuchsia-300
            "
          >
            WHY DEVCONNECT
          </span>

          <h2 className="mt-8 text-5xl font-bold text-white">
            Everything a Developer Needs.
          </h2>

          <p className="mt-6 text-lg leading-8 text-white/60">
            Build your professional network, showcase your work,
            collaborate with developers and grow your career —
            all from one beautifully crafted platform.
          </p>

        </div>

        <div
          className="
    mt-20
    grid
    gap-6
    md:grid-cols-2
    xl:grid-cols-4
  "
        >
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              delay={index * 0.08}
              className={
                feature.size === "large"
                  ? "xl:col-span-2"
                  : ""
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
}