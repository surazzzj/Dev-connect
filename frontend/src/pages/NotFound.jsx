import { Link } from "react-router-dom";
import { ArrowLeft, Rocket } from "lucide-react";
import AuroraBackground from "../components/ui/AuroraBackground";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#050816] px-6 text-center text-white">
      <AuroraBackground />
      <div className="relative z-10 max-w-md space-y-6 rounded-[32px] border border-white/10 bg-white/[0.04] p-10 backdrop-blur-3xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600">
          <Rocket size={28} />
        </div>
        <h1 className="text-6xl font-black tracking-tight text-transparent bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text">
          404
        </h1>
        <h2 className="text-2xl font-bold">Page not found</h2>
        <p className="text-sm text-white/60">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95"
        >
          <ArrowLeft size={16} />
          Back to DevConnect
        </Link>
      </div>
    </div>
  );
}
