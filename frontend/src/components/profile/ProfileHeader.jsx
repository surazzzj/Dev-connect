import ProfileCover from "./ProfileCover";
import ProfileAvatar from "./ProfileAvatar";
import ProfileInfo from "./ProfileInfo";
import ProfileStats from "./ProfileStats";
import ProfileActions from "./ProfileActions";

export default function ProfileHeader({ profile }) {
  return (
    <section
      className="
        overflow-hidden
        rounded-[24px]
        sm:rounded-[28px]
        lg:rounded-[32px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-3xl
        shadow-[0_10px_60px_rgba(0,0,0,.25)]
      "
    >
      {/* Cover */}

      <ProfileCover image={profile.cover} />

      {/* Avatar */}

      <ProfileAvatar
        name={profile.name}
        image={profile.avatar}
        online={profile.online}
        verified={profile.verified}
      />

      {/* Info */}

      <div
        className="
          px-5
          sm:px-7
          lg:px-10
        "
      >
        <ProfileInfo profile={profile} />
      </div>

      {/* Stats */}

      <div
        className="
          mt-6
          px-5
          sm:px-7
          lg:px-10
        "
      >
        <ProfileStats profile={profile} />
      </div>

      {/* Buttons */}

      <div
        className="
          mt-6
          px-5
          sm:px-7
          lg:px-10
        "
      >
        <ProfileActions profile={profile} />
      </div>

      <div className="h-6 sm:h-8" />
    </section>
  );
}