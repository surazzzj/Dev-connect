import { Globe } from "lucide-react";

export default function PostLinkPreview({
  link,
}) {
  if (!link) return null;

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className="
        mt-5
        flex
        items-center
        gap-4
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-5
        transition
        hover:bg-white/10
      "
    >
      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-cyan-500/10
        "
      >
        <Globe className="text-cyan-400" />
      </div>

      <div>
        <h3 className="font-semibold text-white">
          Attached Link
        </h3>

        <p className="text-sm text-white/60">
          {link}
        </p>
      </div>
    </a>
  );
}