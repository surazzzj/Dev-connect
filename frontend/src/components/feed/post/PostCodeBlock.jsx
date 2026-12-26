import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import toast from "react-hot-toast";

export default function PostCodeBlock({ language = "Java", code }) {
  const [copied, setCopied] = useState(false);

  if (!code) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast.success("Code copied");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Failed to copy code");
    }
  }

  return (
    <div className="mt-4 px-5 sm:px-6">
      <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B101B]">
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            {language || "Code"}
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-400 transition hover:bg-white/[0.06] hover:text-slate-100"
          >
            {copied ? (
              <>
                <Check size={13} className="text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy size={13} />
                Copy
              </>
            )}
          </button>
        </div>

        <SyntaxHighlighter
          language={(language || "javascript").toLowerCase()}
          style={oneDark}
          customStyle={{
            margin: 0,
            padding: "16px 18px",
            background: "#0B101B",
            fontSize: "13px",
            lineHeight: "1.6",
            borderRadius: 0,
          }}
          wrapLongLines
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
