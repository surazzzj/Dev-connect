import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Save, User, Upload } from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";
import { userService } from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import Avatar from "../../components/ui/Avatar";

export default function Settings() {
  const { user, updateUserState, logout } = useAuth();
  const navigate = useNavigate();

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
    profileImage: "",
    availableForWork: true,
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm({
      fullName: user.fullName || "",
      username: user.username || "",
      role: user.role || "",
      company: user.company || "",
      location: user.location || "",
      bio: user.bio || "",
      skills: Array.isArray(user.skills) ? user.skills.join(", ") : "",
      githubUrl: user.githubUrl || "",
      linkedinUrl: user.linkedinUrl || "",
      portfolioUrl: user.portfolioUrl || "",
      website: user.website || "",
      profileImage: user.profileImage || "",
      availableForWork: Boolean(user.availableForWork ?? true),
    });
  }, [user]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const updated = await userService.uploadAvatar(file);
      updateUserState(updated);
      setForm((prev) => ({ ...prev, profileImage: updated.profileImage || "" }));
      toast.success("Avatar updated!");
    } catch (err) {
      toast.error(getErrorMessage(err, "Upload failed"));
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await userService.updateMe({
        fullName: form.fullName.trim(),
        username: form.username.trim() || undefined,
        role: form.role.trim(),
        company: form.company.trim(),
        location: form.location.trim(),
        bio: form.bio.trim(),
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        githubUrl: form.githubUrl.trim(),
        linkedinUrl: form.linkedinUrl.trim(),
        portfolioUrl: form.portfolioUrl.trim(),
        website: form.website.trim(),
        profileImage: form.profileImage.trim(),
        availableForWork: form.availableForWork,
      });
      updateUserState(updated);
      toast.success("Settings saved!");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to save settings"));
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Signed out");
    navigate("/login");
  };

  const input = (label, key, placeholder = "") => (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-white/65">
        {label}
      </label>
      <input
        value={form[key]}
        onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-fuchsia-500/60"
      />
    </div>
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-3xl sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-300">
            <User size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">Settings</h1>
            <p className="text-sm text-white/55">Manage your developer profile and account preferences.</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-7 space-y-5">
          <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <Avatar src={form.profileImage} name={form.fullName} size="xl" />
            <div className="space-y-2">
              <p className="text-sm font-medium text-white">{user?.email}</p>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/20">
                <Upload size={14} />
                {uploading ? "Uploading..." : "Change Profile Picture"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {input("Full Name", "fullName", "Your name")}
            {input("Username", "username", "username")}
            {input("Role / Headline", "role", "Full Stack Developer")}
            {input("Company", "company", "Company name")}
            {input("Location", "location", "City, Country")}
            {input("Skills (comma-separated)", "skills", "Java, Spring Boot, React")}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/65">Bio</label>
            <textarea
              rows={3}
              value={form.bio}
              onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
              placeholder="Write a short bio..."
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-fuchsia-500/60"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {input("GitHub URL", "githubUrl", "https://github.com/...")}
            {input("LinkedIn URL", "linkedinUrl", "https://linkedin.com/in/...")}
            {input("Portfolio URL", "portfolioUrl", "https://...")}
            {input("Website URL", "website", "https://...")}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-2xl border border-red-500/25 bg-red-500/10 px-5 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
            >
              <LogOut size={16} /> Sign Out
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
            >
              <Save size={16} /> {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
