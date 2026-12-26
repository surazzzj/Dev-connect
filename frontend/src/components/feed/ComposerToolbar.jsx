import {
    Image,
    Code2,
    Link2,
} from "lucide-react";

import ComposerEmojiPicker from "./ComposerEmojiPicker";

export default function ComposerToolbar({
    fileInputRef,
    onImageSelect,
    onEmojiSelect,
    onCodeClick,
    onLinkClick,
}) {
    const actions = [
        {
            icon: Image,
            label: "Image",
            color: "hover:border-fuchsia-500/30",
            onClick: () => fileInputRef.current?.click(),
        },
        {
            icon: Code2,
            label: "Code",
            color: "hover:border-cyan-500/30",
            onClick: onCodeClick,
        },
        {
            icon: Link2,
            label: "Link",
            color: "hover:border-emerald-500/30",
            onClick: onLinkClick,
        },
    ];

    return (
        <>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={onImageSelect}
            />

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <ComposerEmojiPicker
                    onSelect={onEmojiSelect}
                />

                {actions.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.label}
                            type="button"
                            onClick={item.onClick}
                            className={`
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-white/10
                bg-white/5
                px-4
                py-2
                text-sm
                text-white/70
                transition-all
                duration-300
                hover:text-white
                ${item.color}
              `}
                        >
                            <Icon size={18} />
                            {item.label}
                        </button>
                    );
                })}
            </div>
        </>
    );
}