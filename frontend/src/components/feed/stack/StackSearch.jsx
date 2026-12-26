export default function StackSearch({
    value,
    onChange,
}) {
    return (
        <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search technologies..."
            className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-4
                py-3
                text-white
                placeholder:text-white/40
                outline-none
                transition
                focus:border-fuchsia-500/40
            "
        />
    );
}