export default function NotificationSection({
    title,
    children,
}) {
    return (
        <section>

            <h2
                className="
          mb-5
          text-lg
          font-semibold
          text-white
        "
            >
                {title}
            </h2>

            <div className="space-y-4">
                {children}
            </div>

        </section>
    );
}