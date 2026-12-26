import { Mail, MapPin, Briefcase } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function UserInfoPanel({ chat }) {
  if (!chat) return null;

  return (
    <aside
      className="
    flex
    h-full
    w-full
    min-w-0
    flex-col
    gap-6
    overflow-y-auto
    border-l
    border-white/10
    bg-white/[0.02]
    p-6
  "
    >
      {/* Avatar + name */}

      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <img
            src={chat.avatar}
            alt={chat.name}
            className="h-20 w-20 rounded-full object-cover"
          />

          {chat.online && (
            <span
              className="
                absolute
                bottom-1
                right-1
                h-4
                w-4
                rounded-full
                border-2
                border-[#0B1020]
                bg-emerald-400
              "
            />
          )}
        </div>

        <h3 className="mt-4 text-lg font-semibold text-white">
          {chat.name}
        </h3>

        <p className="mt-1 text-sm text-white/50">
          {chat.online ? "Online" : chat.lastSeen}
        </p>
      </div>

      {/* Details */}

      <div className="space-y-4 border-t border-white/10 pt-6">
        {chat.role && (
          <div className="flex items-center gap-3 text-sm text-white/70">
            <Briefcase size={16} className="shrink-0 text-fuchsia-400" />
            <span className="truncate">{chat.role}</span>
          </div>
        )}

        {chat.location && (
          <div className="flex items-center gap-3 text-sm text-white/70">
            <MapPin size={16} className="shrink-0 text-cyan-400" />
            <span className="truncate">{chat.location}</span>
          </div>
        )}

        {chat.email && (
          <div className="flex items-center gap-3 text-sm text-white/70">
            <Mail size={16} className="shrink-0 text-yellow-400" />
            <span className="truncate">{chat.email}</span>
          </div>
        )}
      </div>

      {/* Socials */}

      <div className="flex gap-3 border-t border-white/10 pt-4">
        {chat.github && (
          <a
            href={chat.github}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-white/5
              text-white/70
              transition
              hover:bg-white/10
              hover:text-white
            "
          >
            <FaGithub size={16} />
          </a>
        )}

        {chat.linkedin && (
          <a
            href={chat.linkedin}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-white/10
              bg-white/5
              text-white/70
              transition
              hover:bg-white/10
              hover:text-white
            "
          >
            <FaLinkedin size={16} />
          </a>
        )}
      </div>
    </aside>
  );
}