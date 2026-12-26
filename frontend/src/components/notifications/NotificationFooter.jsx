export default function NotificationFooter({
    onSave,
}) {
    return (
        <div
            className="
        mt-8
        flex
        justify-end
        border-t
        border-white/10
        pt-6
      "
        >
            <button
                onClick={onSave}
                className="
          rounded-xl
          bg-gradient-to-r
          from-fuchsia-500
          to-violet-600
          px-6
          py-3
          font-medium
          text-white
          transition
          hover:scale-[1.02]
        "
            >
                Save Preferences
            </button>
        </div>
    );
}