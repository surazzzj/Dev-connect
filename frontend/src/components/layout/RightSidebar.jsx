import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Check, UserPlus, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

import { AppContext } from "../../context/AppContext";
import { connectionService } from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import Avatar from "../ui/Avatar";

const popularTopics = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "Docker",
  "MySQL",
  "System Design",
];

export default function RightSidebar() {
  const { suggestedDevelopers, refreshSuggestions } = useContext(AppContext);
  const [busyId, setBusyId] = useState(null);

  const handleConnect = async (dev) => {
    setBusyId(dev.id);
    try {
      await connectionService.sendRequest(dev.id);
      toast.success(`Request sent to ${dev.fullName}`);
      refreshSuggestions?.();
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not send request"));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <aside className="sticky top-24 hidden w-[290px] shrink-0 self-start 2xl:block">
      <div className="space-y-5">
        {/* Suggested Developers */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#0F1522] p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-sm font-bold text-slate-50">
              Suggested developers
            </h2>
            <Link
              to="/explore"
              className="flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300"
            >
              See all <ArrowRight size={12} />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {suggestedDevelopers.length === 0 ? (
              <p className="py-4 text-center text-xs text-slate-500">
                No suggestions right now.
              </p>
            ) : (
              suggestedDevelopers.slice(0, 5).map((dev) => {
                const status = dev.connectionStatus || "NONE";
                return (
                  <div
                    key={dev.id}
                    className="flex items-center justify-between gap-2.5 rounded-xl p-1.5 transition hover:bg-white/[0.03]"
                  >
                    <Link
                      to={`/profile/${dev.username || dev.id}`}
                      className="flex min-w-0 flex-1 items-center gap-2.5"
                    >
                      <Avatar src={dev.profileImage} name={dev.fullName} size="sm" />
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-slate-100">
                          {dev.fullName}
                        </h3>
                        <p className="truncate text-xs text-slate-500">
                          {dev.role || "Developer"}
                        </p>
                      </div>
                    </Link>

                    {status === "CONNECTED" ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-500/10 px-2 py-1 text-[11px] font-medium text-emerald-300">
                        <Check size={11} /> Connected
                      </span>
                    ) : status === "PENDING_SENT" ? (
                      <span className="shrink-0 rounded-lg bg-white/[0.06] px-2.5 py-1 text-[11px] text-slate-400">
                        Pending
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === dev.id}
                        onClick={() => handleConnect(dev)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
                      >
                        <UserPlus size={11} /> Connect
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Topics */}
        <section className="rounded-2xl border border-white/[0.08] bg-[#0F1522] p-5">
          <h2 className="font-heading text-sm font-bold text-slate-50">
            Browse topics
          </h2>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {popularTopics.map((topic) => (
              <Link
                key={topic}
                to={`/search?q=${encodeURIComponent(topic)}`}
                className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-indigo-500/35 hover:bg-indigo-500/10 hover:text-white"
              >
                #{topic}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
