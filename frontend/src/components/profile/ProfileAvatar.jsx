import { motion } from "framer-motion";
import Avatar from "../ui/Avatar";

export default function ProfileAvatar({
  name,
  image,
  online,
  verified,
}) {
  return (
    <div
      className="
        relative
        -mt-14
        sm:-mt-16
        lg:-mt-20
        px-5
        sm:px-7
        lg:px-10
      "
    >
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9,
          y: 20,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.45,
        }}
        whileHover={{
          y: -3,
          scale: 1.02,
        }}
        className="
          inline-flex
          rounded-full
          ring-4
          ring-[#050816]
          shadow-[0_0_60px_rgba(168,85,247,.25)]
        "
      >
        <Avatar
          name={name}
          image={image}
          size="2xl"
          online={online}
          verified={verified}
        />
      </motion.div>
    </div>
  );
}