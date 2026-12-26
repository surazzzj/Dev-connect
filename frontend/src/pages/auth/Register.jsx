import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Rocket,
  User,
  Mail,
  Lock,
  Briefcase,
  MapPin,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { getErrorMessage } from "../../api/client";
import AuroraBackground from "../../components/ui/AuroraBackground";
import FloatingParticles from "../../components/ui/FloatingParticles";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "",
    location: "",
    skills: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = "Full name must be at least 2 characters";
    }
    if (!form.email.trim()) {
      next.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Enter a valid email address";
    }
    if (!form.password || form.password.length < 6) {
      next.password = "Password must be at least 6 characters";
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
      await register({
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        role: form.role.trim() || "Software Developer",
        location: form.location.trim() || undefined,
        skills: form.skills.trim() || undefined,
      });
      toast.success("Account created! Welcome to DevConnect.");
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setApiError(getErrorMessage(err, "Registration failed. Please try again."));
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] px-4 py-12 text-white">
      <AuroraBackground />
      <FloatingParticles />

      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] shadow-[0_30px_100px_rgba(0,0,0,0.55)] backdrop-blur-3xl lg:grid-cols-5">
        {/* Left Panel */}
        <div className="hidden flex-col justify-between border-r border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-violet-500/10 to-cyan-500/10 p-10 lg:col-span-2 lg:flex">
          <Link to="/welcome" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 shadow-[0_0_30px_rgba(168,85,247,.45)]">
              <Rocket size={20} className="text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight">DevConnect</span>
          </Link>

          <div className="space-y-6">
            <h1 className="text-3xl font-black leading-tight tracking-tight">
              Launch your developer profile in seconds.
            </h1>

            <ul className="space-y-4 text-sm text-white/75">
              {[
                "Showcase your stack, projects, and links",
                "Share technical updates and code snippets",
                "Connect directly with fellow builders",
                "Real-time notifications on every interaction",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-white/40">
            Already have an account?{" "}
            <Link to="/login" className="text-fuchsia-300 hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Right Form Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-7 sm:p-10 lg:col-span-3"
        >
          <Link to="/welcome" className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600">
              <Rocket size={18} className="text-white" />
            </div>
            <span className="text-xl font-black tracking-tight">DevConnect</span>
          </Link>

          <h2 className="text-3xl font-bold tracking-tight">Create your account</h2>
          <p className="mt-2 text-sm text-white/60">
            Join developers sharing ideas, code, and opportunities.
          </p>

          {apiError && (
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
              <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-400" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="reg-name" className="mb-1.5 block text-sm font-medium text-white/75">
                Full name *
              </label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="reg-name"
                  type="text"
                  value={form.fullName}
                  onChange={updateField("fullName")}
                  placeholder="Alex Morgan"
                  className={`w-full rounded-2xl border bg-white/[0.04] py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:bg-white/[0.07] ${
                    errors.fullName ? "border-red-500/60" : "border-white/10 focus:border-fuchsia-500/60"
                  }`}
                />
              </div>
              {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-sm font-medium text-white/75">
                Email address *
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="reg-email"
                  type="email"
                  value={form.email}
                  onChange={updateField("email")}
                  placeholder="alex@devconnect.io"
                  className={`w-full rounded-2xl border bg-white/[0.04] py-3 pl-12 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:bg-white/[0.07] ${
                    errors.email ? "border-red-500/60" : "border-white/10 focus:border-fuchsia-500/60"
                  }`}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="reg-password" className="mb-1.5 block text-sm font-medium text-white/75">
                Password *
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={updateField("password")}
                  placeholder="At least 6 characters"
                  className={`w-full rounded-2xl border bg-white/[0.04] py-3 pl-12 pr-12 text-sm text-white placeholder:text-white/35 outline-none transition focus:bg-white/[0.07] ${
                    errors.password ? "border-red-500/60" : "border-white/10 focus:border-fuchsia-500/60"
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
              {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-role" className="mb-1.5 block text-sm font-medium text-white/75">
                  Role / Headline
                </label>
                <div className="relative">
                  <Briefcase size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    id="reg-role"
                    type="text"
                    value={form.role}
                    onChange={updateField("role")}
                    placeholder="Full Stack Developer"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-fuchsia-500/60 focus:bg-white/[0.07]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-location" className="mb-1.5 block text-sm font-medium text-white/75">
                  Location
                </label>
                <div className="relative">
                  <MapPin size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                  <input
                    id="reg-location"
                    type="text"
                    value={form.location}
                    onChange={updateField("location")}
                    placeholder="Bengaluru, India"
                    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-fuchsia-500/60 focus:bg-white/[0.07]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="reg-skills" className="mb-1.5 block text-sm font-medium text-white/75">
                Skills <span className="text-white/40">(comma-separated)</span>
              </label>
              <input
                id="reg-skills"
                type="text"
                value={form.skills}
                onChange={updateField("skills")}
                placeholder="Java, Spring Boot, React, MySQL, TypeScript"
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-fuchsia-500/60 focus:bg-white/[0.07]"
              />
            </div>

            <motion.button
              whileHover={{ scale: submitting ? 1 : 1.01 }}
              whileTap={{ scale: submitting ? 1 : 0.98 }}
              disabled={submitting}
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={17} />
                </>
              )}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-sm text-white/55">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-fuchsia-400 transition hover:text-fuchsia-300"
            >
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
