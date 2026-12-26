import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Upload } from "lucide-react";
import toast from "react-hot-toast";

import { userService } from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import Avatar from "../ui/Avatar";

export default function EditProfileModal({ open, profile, onClose, onSaved }) {
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    role: "",
    company: "",
    location: "",
    bio: "",
    skills: "",
    githubUrl: "",
    linkedinUrl: "",
    portfolioUrl: "",
    website: "",
    availableForWork: true,
    profileImage: "",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!profile || !open) return;
    setForm({
      fullName: profile.fullName || "",
      username: profile.username || "",
      role: profile.role || "",
      company: profile.company || "",
      location: profile.location || "",
      bio: profile.bio || "",
      skills: Array.isArray(profile.skills) ? profile.skills.join(", ") : "",
      githubUrl: profile.githubUrl || "",
      linkedinUrl: profile.linkedinUrl || "",
      portfolioUrl: profile.portfolioUrl || "",
      website: profile.website || "",
      availableForWork: Boolean(profile.availableForWork ?? true),
      profileImage: profile.profileImage || "",
    });
  }, [profile, open]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const updated = await userService.uploadAvatar(file);
      setForm((prev) => ({ ...prev, profileImage: updated.profileImage || "" }));
      toast.success("Profile picture updated!");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to upload image"));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      toast.error("Full name is required");
      return;
    }

    setSaving(true);
    try {
      const skillsArray = form.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const updated = await userService.updateMe({
        fullName: form.fullName.trim(),
        username: form.username.trim() || undefined,
        role: form.role.trim(),
        company: form.company.trim(),
        location: form.location.trim(),
        bio: form.bio.trim(),
        skills: skillsArray,
        githubUrl: form.githubUrl.trim(),
        linkedinUrl: form.linkedinUrl.trim(),
        portfolioUrl: form.portfolioUrl.trim(),
        website: form.website.trim(),
        profileImage: form.profileImage.trim(),
        availableForWork: form.availableForWork,
      });

      toast.success("Profile updated!");
      onSaved?.(updated);
      onClose?.();
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not save profile"));
    } finally {
      setSaving(false);
    }
  };

  const field = (label, key, placeholder = "", type = "text") => (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-white/65">
        {label}
      </label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-fuchsia-500/60"
      />
    </div>
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            className="fixed left-1/2 top-1/2 z-[9999] flex max-h-[90dvh] w-[94%] max-w-2xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[32px] border border-white/10 bg-[#0B1020] shadow-[0_40px_120px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-bold text-white">Edit Profile</h2>
              <button
                onClick={onClose}
                className="rounded-xl p-2 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex-1 space-y-5 overflow-y-auto p-6"
            >
              {/* Avatar */}
              <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Avatar src={form.profileImage} name={form.fullName} size="xl" />
                <div className="flex-1 space-y-2">
                  <p className="text-sm font-medium text-white">Profile Picture</p>
                  <div className="flex flex-wrap gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/20">
                      <Upload size={14} />
                      {uploading ? "Uploading..." : "Upload Photo"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                      />
                    </label>
                    {form.profileImage && (
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, profileImage: "" }))}
                        className="rounded-xl border border-white/10 px-3 py-2 text-xs text-white/60 hover:bg-white/10"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {field("Full Name *", "fullName", "Alex Morgan")}
                {field("Username", "username", "alex_morgan")}
                {field("Role / Headline", "role", "Java Full Stack Developer")}
                {field("Company", "company", "Acme Labs")}
                {field("Location", "location", "Bengaluru, India")}
                {field("Profile Image URL", "profileImage", "https://...")}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-white/65">
                  Bio
                </label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
                  placeholder="Tell other developers what you build and care about..."
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-fuchsia-500/60"
                />
              </div>

              {field(
                "Skills (comma-separated)",
                "skills",
                "Java, Spring Boot, React, MySQL, Docker"
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                {field("GitHub URL", "githubUrl", "https://github.com/username")}
                {field("LinkedIn URL", "linkedinUrl", "https://linkedin.com/in/username")}
                {field("Portfolio URL", "portfolioUrl", "https://yourportfolio.dev")}
                {field("Website URL", "website", "https://example.com")}
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/80">
                <input
                  type="checkbox"
                  checked={form.availableForWork}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      availableForWork: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-fuchsia-500"
                />
                Open to new opportunities & collaborations
              </label>

              <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/10 px-5 py-2.5 text-sm text-white/70 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
