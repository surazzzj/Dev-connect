import { Globe, ExternalLink } from "lucide-react";
import { FaGithub, FaYoutube, FaLinkedin } from "react-icons/fa";

function getHostname(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function LinkPreviewCard({ link }) {
  if (!link) return null;

  const lower = link.toLowerCase();
  let icon = <Globe size={19} />;
  let title = getHostname(link);
  let description = link;

  if (lower.includes("github.com")) {
    icon = <FaGithub size={19} />;
    title = "GitHub Repository";
    description = getHostname(link) + link.replace(/^https?:\/\/(www\.)?github\.com/i, "");
  } else if (lower.includes("youtube.com") || lower.includes("youtu.be")) {
    icon = <FaYoutube size={19} />;
    title = "YouTube Video";
    description = getHostname(link);
  } else if (lower.includes("linkedin.com")) {
    icon = <FaLinkedin size={19} />;
    title = "LinkedIn";
    description = getHostname(link);
  }

  return (
    <div className="mt-4 px-5 sm:px-6">
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 transition hover:border-indigo-500/35 hover:bg-white/[0.05]"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
            {icon}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-100">
              {title}
            </h3>
            <p className="truncate text-xs text-slate-400">{description}</p>
          </div>
        </div>
        <ExternalLink size={16} className="shrink-0 text-slate-500" />
      </a>
    </div>
  );
}
