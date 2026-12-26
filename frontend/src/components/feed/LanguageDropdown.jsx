import codeLanguages from "../../data/codeLanguages";

export default function LanguageDropdown({
    value,
    onChange,
}) {
    return (
        <select
            value={value}
            onChange={(e) =>
                onChange(e.target.value)
            }
            className="
        rounded-xl
        border
        border-white/10
        bg-[#1f2937]
        px-4
        py-2
        text-white
        outline-none
      "
        >
            {codeLanguages.map((language) => (
                <option
                    key={language}
                    value={language}
                >
                    {language}
                </option>
            ))}
        </select>
    );
}