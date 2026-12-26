import {
  MapPin,
  Globe,
  Briefcase,
  CalendarDays,
  Link as LinkIcon,
} from "lucide-react";

export default function ProfileInfo({ profile }) {
  return (
    <section
      className="
        mt-6
        px-5
        sm:px-7
        lg:px-10
      "
    >
      {/* Name */}

      <div className="flex flex-wrap items-center gap-3">
        <h1
          className="
            text-2xl
            sm:text-3xl
            lg:text-4xl
            font-bold
            tracking-tight
            text-white
          "
        >
          {profile.name}
        </h1>

        {profile.verified && (
          <span
            className="
              rounded-full
              border
              border-sky-400/30
              bg-sky-500/10
              px-3
              py-1
              text-xs
              font-semibold
              text-sky-300
            "
          >
            Verified Developer
          </span>
        )}
      </div>

      {/* Username */}

      <p
        className="
          mt-2
          text-sm
          sm:text-base
          text-white/50
        "
      >
        @{profile.username}
      </p>

      {/* Bio */}

      <p
        className="
          mt-6
          max-w-3xl
          text-sm
          sm:text-base
          leading-7
          sm:leading-8
          text-white/80
        "
      >
        {profile.bio}
      </p>

      {/* Information */}

      <div
        className="
          mt-7
          flex
          flex-wrap
          gap-x-8
          gap-y-4
          text-sm
        "
      >
        {profile.location && (
          <div className="flex items-center gap-2 text-white/65">
            <MapPin
              size={17}
              className="text-fuchsia-400"
            />
            <span>{profile.location}</span>
          </div>
        )}

        {profile.company && (
          <div className="flex items-center gap-2 text-white/65">
            <Briefcase
              size={17}
              className="text-cyan-400"
            />
            <span>{profile.company}</span>
          </div>
        )}

        {profile.joined && (
          <div className="flex items-center gap-2 text-white/65">
            <CalendarDays
              size={17}
              className="text-emerald-400"
            />
            <span>Joined {profile.joined}</span>
          </div>
        )}

        {profile.website && (
          <a
            href={profile.website}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              gap-2
              text-cyan-400
              transition
              hover:text-cyan-300
            "
          >
            <Globe size={17} />
            Website
          </a>
        )}

        {profile.portfolio && (
          <a
            href={profile.portfolio}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              gap-2
              text-fuchsia-400
              transition
              hover:text-fuchsia-300
            "
          >
            <LinkIcon size={17} />
            Portfolio
          </a>
        )}
      </div>
    </section>
  );
}