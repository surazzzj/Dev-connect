import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Rocket,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Code2,
  Users,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../api/client";
import AuroraBackground from "../../components/ui/AuroraBackground";
import FloatingParticles from "../../components/ui/FloatingParticles";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address";
    }
    if (!form.password) {
      next.password = "Password is required";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });
      toast.success("Welcome back to DevConnect!");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setApiError(getErrorMessage(err, "Invalid email or password"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-4 py-12 text-white">
      <AuroraBackground />
      <FloatingParticles />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-[0_30px_100px_rgba(0,0,0,0.55)] backdrop-blur-3xl lg:grid-cols-2">
        {/* Left Brand Panel */}
        <div className="hidden flex-col justify-between border-r border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-violet-500/10 to-cyan-500/10 p-10 lg:flex">
          <Link to="/welcome" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-[0_0_30px_rgba(168,85,247,.45)]">
              <Rocket size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight">DevConnect</span>
          </Link>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/25 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-medium text-fuchsia-300">
              <Sparkles size={14} />
              Developer Network Platform
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight">
              Build your network.
              <br />
              <span className="bg-gradient-to-r from-fuchsia-400 via-violet-300 to-cyan-400 bg-clip-text text-transparent">
                Ship together.
              </span>
            </h1>

            <p className="text-sm leading-7 text-white/65">
              Sign in to share technical posts, showcase code snippets, connect with engineers worldwide, and stay on top of your developer community.
            </p>

            <div className="space-y-3 pt-2 text-sm text-white/75">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-fuchsia-300">
                  <Code2 size={17} />
                </div>
                Share code snippets, images & technical posts
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                  <Users size={17} />
                </div>
                Discover developers & build real connections
              </div>
            </div>
          </div>

          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} DevConnect. Built for engineers.
          </p>
        </div>

        {/* Right Form Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-center p-7 sm:p-10 lg:p-12"
        >
          <Link to="/welcome" className="mb-8 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600">
              <Rocket size={18} className="text-white" />
            </div>
            <span className="text-xl font-black tracking-tight">DevConnect</span>
          </Link>

          <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-white/60">
            Sign in with your account to continue to DevConnect.
          </p>

          {apiError && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-400" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
            <div>
              <label htmlFor="login-email" className="mb-2 block text-sm font-medium text-white/75">
                Email address
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  placeholder="you@example.com"
                  className={`w-full rounded-2xl border bg-white/[0.04] py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:bg-white/[0.07] ${
                    errors.email
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-white/10 focus:border-fuchsia-500/60"
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="login-password" className="mb-2 block text-sm font-medium text-white/75">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, password: e.target.value }));
                    if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
                  }}
                  placeholder="Enter your password"
                  className={`w-full rounded-2xl border bg-white/[0.04] py-3.5 pl-12 pr-12 text-sm text-white placeholder:text-white/35 outline-none transition focus:bg-white/[0.07] ${
                    errors.password
                      ? "border-red-500/60 focus:border-red-400"
                      : "border-white/10 focus:border-fuchsia-500/60"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-white/80"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>
              )}
            </div>

            <motion.button
              whileHover={{ scale: submitting ? 1 : 1.01 }}
              whileTap={{ scale: submitting ? 1 : 0.98 }}
              disabled={submitting}
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight size={17} />
                </>
              )}
            </motion.button>
          </form>

          <p className="mt-8 text-center text-sm text-white/55">
            New to DevConnect?{" "}
            <Link
              to="/register"
              className="font-semibold text-fuchsia-400 transition hover:text-fuchsia-300"
            >
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
