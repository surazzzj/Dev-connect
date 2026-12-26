import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  ExternalLink,
  Eye,
  Flame,
  FolderGit2,
  Heart,
  MessageSquare,
  ShieldCheck,
  Terminal,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import LandingNavbar from "../components/LandingNavbar";
import Avatar from "../components/ui/Avatar";
import { publicService } from "../services/apiServices";
import formatTimeAgo from "../utils/formatTimeAgo";

import heroImg from "../assets/images/hero/ChatGPT Image Jul 31, 2026, 04_15_06 PM.webp";
import matchingImg from "../assets/images/features/ai_matching_neural_network_illustration.webp";
import portfolioImg from "../assets/images/features/portfolio_showcase_browser_illustration.webp";
import communityImg from "../assets/images/features/developer_community_avatars_illustration.webp";
import chatImg from "../assets/images/features/realtime_chat_bubbles_illustration.webp";
import securityImg from "../assets/images/features/secure_platform_shield_illustration.webp";
import modernImg from "../assets/images/features/modern_experience_glass_panels_illustration.webp";

const GITHUB_REPO = "https://github.com/surazzzj/Dev-connect";

const FEATURES = [
  {
    title: "Skill-Based Matching",
    description:
      "Discover developers with overlapping technical skills, roles, and stacks through transparent skill-overlap recommendations.",
    image: matchingImg,
    to: "/explore",
    cta: "Explore developers",
  },
  {
    title: "Portfolio Showcase",
    description:
      "Present your projects with clean thumbnails, technology tags, descriptions, GitHub links, and live demos.",
    image: portfolioImg,
    to: "/projects",
    cta: "Browse projects",
  },
  {
    title: "Developer Community",
    description:
      "Send connection requests, follow builders, share code updates, and build a genuine engineering network.",
    image: communityImg,
    to: "/connections",
    cta: "Build network",
  },
  {
    title: "Real-Time Chat",
    description:
      "Communicate directly with persistent MySQL messaging, WebSocket updates, image attachments, and read receipts.",
    image: chatImg,
    to: "/messages",
    cta: "Open inbox",
  },
  {
    title: "Secure Platform",
    description:
      "BCrypt password hashing, stateless JWT authentication with token refresh, and strict ownership authorization.",
    image: securityImg,
    to: "/register",
    cta: "Create account",
  },
  {
    title: "Modern Experience",
    description:
      "A crisp, responsive interface crafted with Manrope & Inter typography across desktop, tablet, and mobile.",
    image: modernImg,
    to: "/feed",
    cta: "View feed",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "Free",
    note: "Forever free for individual developers",
    popular: false,
    ctaLabel: "Get started free",
    ctaTo: "/register",
    features: [
      "Developer Profile",
      "Project Showcase",
      "Community Feed",
      "Real-Time Messaging",
      "Developer Discovery",
    ],
  },
  {
    name: "Pro",
    price: "$12",
    period: "/month",
    note: "Proposed pricing · Coming soon",
    popular: true,
    ctaLabel: "Coming soon",
    comingSoon: true,
    features: [
      "Unlimited Projects",
      "Priority Profile Placement",
      "Advanced Messaging Tools",
      "Extended Analytics",
      "Custom Portfolio Themes",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "For engineering teams & communities",
    popular: false,
    ctaLabel: "Contact on GitHub",
    externalHref: GITHUB_REPO,
    features: [
      "Team Workspace",
      "Team Activity Analytics",
      "Dedicated Support",
      "Custom Branding",
      "API Access & SSO",
    ],
  },
];

export default function Home() {
  const [stats, setStats] = useState(null);
  const [trending, setTrending] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loadingPublic, setLoadingPublic] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const [statsRes, projectsRes, activityRes] = await Promise.allSettled([
          publicService.getStats(),
          publicService.getTrendingProjects(6),
          publicService.getActivity(8),
        ]);
        if (!mounted) return;
        if (statsRes.status === "fulfilled") setStats(statsRes.value);
        if (projectsRes.status === "fulfilled") {
          setTrending(Array.isArray(projectsRes.value) ? projectsRes.value : []);
        }
        if (activityRes.status === "fulfilled") {
          setActivity(Array.isArray(activityRes.value) ? activityRes.value : []);
        }
      } finally {
        if (mounted) setLoadingPublic(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const monthlyGrowth = stats?.monthlyGrowth || [];
  const maxBar = Math.max(
    1,
    ...monthlyGrowth.map((m) => (m.developers || 0) + (m.posts || 0) + (m.projects || 0))
  );

  return (
    <div id="home" className="min-h-screen bg-[#090d16] text-slate-50">
      <LandingNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_65%_55%_at_50%_-10%,rgba(99,102,241,0.22),transparent_70%)]"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-300">
              <Code2 size={14} />
              Built for modern software engineers
            </div>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              Where Developers{" "}
              <span className="text-indigo-400">Connect, Create</span> &amp; Grow.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Build your professional network, showcase your projects, discover talented
              developers, collaborate in real time, and grow your career with one
              developer-first platform.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0F1522] px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-white/25 hover:bg-[#141B2D]"
              >
                <Compass size={16} />
                Explore Developers
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0F1522] shadow-2xl shadow-black/40">
              <img
                src={heroImg}
                alt="DevConnect developer workspace preview"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why DevConnect */}
      <section id="features" className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Why DevConnect
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Everything a Developer Needs.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Build your professional network, showcase your work, collaborate with
              developers and grow your career — all from one beautifully crafted platform.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1522] transition hover:border-indigo-500/35"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.06] bg-[#0B101B]">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-lg font-bold text-slate-50">
                    {feature.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">
                    {feature.description}
                  </p>
                  <Link
                    to={feature.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 transition hover:text-indigo-300"
                  >
                    {feature.cta}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Showcase (Live Backend Stats) */}
      <section id="showcase" className="border-t border-white/[0.06] bg-[#0C111D]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Platform Metrics
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Everything Developers Need In One Place.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Live statistics directly from the DevConnect database — no simulated numbers.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Registered Developers", value: stats?.developersCount, icon: Users },
              { label: "Published Projects", value: stats?.projectsCount, icon: FolderGit2 },
              { label: "Messages Sent", value: stats?.messagesCount, icon: MessageSquare },
              { label: "Total Likes", value: stats?.likesCount, icon: Heart },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/[0.08] bg-[#0F1522] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                    <Icon size={19} />
                  </div>
                  <p className="mt-5 font-heading text-3xl font-extrabold text-slate-50">
                    {loadingPublic ? "—" : (item.value ?? 0).toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{item.label}</p>
                </div>
              );
            })}
          </div>

          {/* Monthly Growth Chart (SVG/Flex Bars from real DB data) */}
          <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0F1522] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-heading text-lg font-bold text-slate-50">
                  Monthly Platform Activity
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Last 6 months of registrations, posts, and published projects
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-indigo-500" />
                  Activity volume
                </span>
                <TrendingUp size={15} className="text-indigo-400" />
              </div>
            </div>

            {monthlyGrowth.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">
                Connect to the backend API to view live monthly activity.
              </p>
            ) : (
              <div className="mt-8 grid grid-cols-6 items-end gap-3 sm:gap-5">
                {monthlyGrowth.map((m) => {
                  const total = (m.developers || 0) + (m.posts || 0) + (m.projects || 0);
                  const pct = total === 0 ? 6 : Math.max(12, Math.round((total / maxBar) * 100));
                  return (
                    <div key={m.month} className="flex flex-col items-center gap-2">
                      <span className="text-xs font-semibold text-slate-300">{total}</span>
                      <div className="flex h-36 w-full max-w-[56px] items-end rounded-lg bg-white/[0.04] p-1">
                        <div
                          style={{ height: `${pct}%` }}
                          className={`w-full rounded-md transition-all duration-500 ${
                            total > 0 ? "bg-indigo-500" : "bg-white/[0.08]"
                          }`}
                          title={`${m.developers} devs, ${m.posts} posts, ${m.projects} projects`}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{m.month}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trending Projects */}
      <section id="projects" className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Showcase
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
                Trending Projects
              </h2>
              <p className="mt-2 text-base text-slate-400">
                Popular projects derived from real community likes and views.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400 hover:text-indigo-300"
            >
              View all projects <ArrowRight size={15} />
            </Link>
          </div>

          {trending.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#0F1522] px-6 py-16 text-center">
              <FolderGit2 size={32} className="mx-auto text-slate-500" />
              <h3 className="mt-4 font-heading text-lg font-bold text-slate-100">
                Be the first to showcase a project
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                Once developers publish projects, the most engaged builds appear right here automatically.
              </p>
              <Link
                to="/register"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Publish a project <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {trending.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1522] transition hover:border-indigo-500/35"
                >
                  {project.thumbnailUrl ? (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#141B2D] text-indigo-400">
                      <FolderGit2 size={36} />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-bold text-slate-50">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-400">
                      {project.description}
                    </p>
                    {project.techStack?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-slate-400">
                      <span className="truncate font-medium text-slate-300">
                        {project.ownerName}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Heart size={13} /> {project.likesCount ?? 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Eye size={13} /> {project.viewsCount ?? 0}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Live Activity + Developer Journey */}
      <section id="activity" className="border-t border-white/[0.06] bg-[#0C111D]/60 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Live Activity */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0F1522] p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-2xl font-bold text-slate-50">
                  Live Activity
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Recent public developer updates.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Live
              </span>
            </div>

            {activity.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                No public activity yet. Register to kick off the stream!
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {activity.slice(0, 6).map((item) => (
                  <Link
                    key={item.id}
                    to={item.targetPath || "/feed"}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition hover:border-white/[0.12] hover:bg-white/[0.04]"
                  >
                    <Avatar src={item.actorAvatar} name={item.actorName} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-slate-200">
                        <span className="font-semibold text-white">{item.actorName}</span>{" "}
                        <span className="text-slate-400">{item.description}</span>
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-400">{item.title}</p>
                    </div>
                    <span className="shrink-0 text-[11px] text-slate-500">
                      {formatTimeAgo(item.createdAt)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Developer Journey */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0F1522] p-6 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
                <Flame size={13} />
                Developer Journey
              </div>
              <h2 className="mt-4 font-heading text-2xl font-bold text-slate-50 sm:text-3xl">
                Stay Consistent. Keep Shipping.
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Consistency beats intensity. Every contribution makes your developer profile
                stronger. Track your real streak, active days, published projects, and earned
                milestones inside your personal dashboard.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  "84-day activity heatmap",
                  "Real shipping streaks",
                  "Published project milestones",
                  "Connection achievements",
                ].map((label) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 text-xs font-medium text-slate-200"
                  >
                    <Check size={14} className="shrink-0 text-emerald-400" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-5">
              <p className="font-heading text-base font-bold text-white">Keep Building</p>
              <p className="mt-1 text-xs leading-5 text-slate-300">
                Sign in to see your personal contribution heatmap and achievement progress.
              </p>
              <Link
                to="/dashboard"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-white"
              >
                Open your journey <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
              Pricing
            </p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Simple Pricing. Powerful Features.
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Whether you&apos;re an individual developer, a freelancer, or a growing engineering
              team, DevConnect scales with your journey.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-2xl border p-7 ${
                  plan.popular
                    ? "border-indigo-500/50 bg-[#141B2D] ring-1 ring-indigo-500/25"
                    : "border-white/[0.08] bg-[#0F1522]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-xl font-bold text-slate-50">{plan.name}</h3>
                  {plan.popular && (
                    <span className="rounded-full bg-indigo-500/20 px-3 py-1 text-[11px] font-semibold text-indigo-300">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-extrabold text-slate-50">
                    {plan.price}
                  </span>
                  {plan.period && <span className="text-sm text-slate-400">{plan.period}</span>}
                </div>
                <p className="mt-1.5 text-xs text-slate-400">{plan.note}</p>

                <ul className="mt-6 flex-1 space-y-3 text-sm text-slate-300">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <Check size={15} className="shrink-0 text-indigo-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {plan.comingSoon ? (
                    <button
                      type="button"
                      disabled
                      className="w-full cursor-not-allowed rounded-xl border border-indigo-500/30 bg-indigo-500/10 py-3 text-sm font-semibold text-indigo-200 opacity-80"
                    >
                      {plan.ctaLabel}
                    </button>
                  ) : plan.externalHref ? (
                    <a
                      href={plan.externalHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/[0.08]"
                    >
                      {plan.ctaLabel} <ExternalLink size={14} />
                    </a>
                  ) : (
                    <Link
                      to={plan.ctaTo}
                      className="block w-full rounded-xl bg-indigo-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-500"
                    >
                      {plan.ctaLabel}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-white/[0.06] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-indigo-500/25 bg-gradient-to-b from-indigo-500/15 to-[#0F1522] p-10 sm:p-14">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Your Developer Journey Starts Here.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
              Join a growing community of developers, share what you&apos;re building, and
              connect with people who inspire you.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                <UserPlus size={16} />
                Get Started
              </Link>
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/[0.08]"
              >
                <FaGithub size={16} />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0C111D] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div className="max-w-sm">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <Terminal size={16} />
                </div>
                <span className="font-heading text-lg font-extrabold text-slate-50">
                  DevConnect
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                A full-stack developer networking platform built with React 19, Spring Boot,
                MySQL, JWT authentication, and WebSocket messaging.
              </p>
            </div>

            <div className="flex flex-wrap gap-10 text-sm">
              <div className="space-y-2.5">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-slate-200">
                  Platform
                </p>
                <div className="flex flex-col gap-2 text-slate-400">
                  <a href="#features" className="hover:text-white">Features</a>
                  <a href="#projects" className="hover:text-white">Projects</a>
                  <a href="#pricing" className="hover:text-white">Pricing</a>
                </div>
              </div>
              <div className="space-y-2.5">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-slate-200">
                  App
                </p>
                <div className="flex flex-col gap-2 text-slate-400">
                  <Link to="/login" className="hover:text-white">Login</Link>
                  <Link to="/register" className="hover:text-white">Register</Link>
                  <Link to="/explore" className="hover:text-white">Discover</Link>
                </div>
              </div>
              <div className="space-y-2.5">
                <p className="font-heading text-xs font-bold uppercase tracking-wider text-slate-200">
                  Source
                </p>
                <div className="flex flex-col gap-2 text-slate-400">
                  <a
                    href={GITHUB_REPO}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white"
                  >
                    <FaGithub size={14} /> GitHub Repository
                  </a>
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <ShieldCheck size={14} /> JWT + BCrypt Secured
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/[0.06] pt-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} DevConnect. Built with React &amp; Spring Boot.
          </div>
        </div>
      </footer>
    </div>
  );
}
