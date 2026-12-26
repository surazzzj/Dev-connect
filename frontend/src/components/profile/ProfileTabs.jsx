import { motion } from "framer-motion";

const tabs = [
  "About",
  "Projects",
  "Experience",
  "Education",
  "Achievements",
  "GitHub",
  "Activity",
];

export default function ProfileTabs({
  activeTab,
  setActiveTab,
}) {
  return (
    <section
      className="
        rounded-[30px]
        border
        border-white/10
        bg-white/[0.04]
        p-3
        backdrop-blur-3xl
      "
    >
      <div className="flex flex-wrap gap-2">

        {tabs.map((tab) => {

          const active = activeTab === tab;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="
                relative
                overflow-hidden
                rounded-2xl
                px-5
                py-3
                text-sm
                font-medium
                transition
              "
            >
              {active && (
                <motion.div
                  layoutId="profileTab"
                  className="
                    absolute
                    inset-0
                    rounded-2xl
                    bg-gradient-to-r
                    from-fuchsia-500
                    to-violet-600
                  "
                />
              )}

              <span
                className={`relative z-10 ${
                  active
                    ? "text-white"
                    : "text-white/60"
                }`}
              >
                {tab}
              </span>
            </button>
          );

        })}

      </div>
    </section>
  );
}