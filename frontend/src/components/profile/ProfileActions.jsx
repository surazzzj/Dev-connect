import { useContext } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Share2,
  Check,
  UserPlus,
  Edit3,
} from "lucide-react";
import toast from "react-hot-toast";

import { AppContext } from "../../context/AppContext";

export default function ProfileActions({
  profile,
}) {
  const {
    currentUser,
    toggleFollow,
    isFollowing,
  } = useContext(AppContext);

  const isOwnProfile =
    currentUser.username === profile.username;

  const following = isFollowing(
    profile.username
  );

  function handleFollow() {
    if (isOwnProfile) return;

    toggleFollow(profile.username);
  }

  async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: profile.name,
          text: `Check out ${profile.name}'s profile on DevConnect`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success("Profile link copied");
      }
    } catch { /* empty */ }
  }

  return (
    <section
      className="
        mt-8
        px-5
        sm:px-7
        lg:px-10
      "
    >
      <div
        className="
          flex
          flex-col
          gap-3
          sm:flex-row
          sm:flex-wrap
        "
      >
        {/* Primary Button */}

        {isOwnProfile ? (
          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: .96,
            }}
            className="
              flex
              h-12
              items-center
              justify-center
              gap-2
              rounded-2xl
              bg-gradient-to-r
              from-fuchsia-500
              to-violet-600
              px-8
              font-semibold
              text-white
              shadow-lg
              shadow-fuchsia-500/20
            "
          >
            <Edit3 size={18} />
            Edit Profile
          </motion.button>
        ) : (
          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: .96,
            }}
            onClick={handleFollow}
            className={`
              flex
              h-12
              items-center
              justify-center
              gap-2
              rounded-2xl
              px-8
              font-semibold
              transition-all

              ${following
                ? `
                    border
                    border-emerald-500/30
                    bg-emerald-500/10
                    text-emerald-300
                  `
                : `
                    bg-gradient-to-r
                    from-fuchsia-500
                    to-violet-600
                    text-white
                    shadow-lg
                    shadow-fuchsia-500/20
                  `
              }
            `}
          >
            {following ? (
              <>
                <Check size={18} />
                Following
              </>
            ) : (
              <>
                <UserPlus size={18} />
                Follow
              </>
            )}
          </motion.button>
        )}

        {/* Message */}

        <motion.button
          whileHover={{
            scale: 1.03,
          }}
          whileTap={{
            scale: .96,
          }}
          className="
            flex
            h-12
            items-center
            justify-center
            gap-2
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-6
            text-white
            transition
            hover:bg-white/10
          "
        >
          <MessageCircle size={18} />
          Message
        </motion.button>

        {/* Share */}

        <motion.button
          whileHover={{
            scale: 1.03,
          }}
          whileTap={{
            scale: .96,
          }}
          onClick={handleShare}
          className="
            flex
            h-12
            items-center
            justify-center
            gap-2
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-6
            text-white
            transition
            hover:bg-white/10
          "
        >
          <Share2 size={18} />
          Share
        </motion.button>
      </div>
    </section>
  );
}