export default function ProfileCover({ image }) {
  return (
    <div
      className="
        h-64
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
      "
    >
      <img
        src={image}
        alt="Cover"
        className="
          h-full
          w-full
          object-cover
        "
      />
    </div>
  );
}