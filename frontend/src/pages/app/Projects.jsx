import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  FolderGit2,
  Plus,
  Search,
  Heart,
  Eye,
  ExternalLink,
  Pencil,
  Trash2,
  X,
  Upload,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import toast from "react-hot-toast";

import { projectService } from "../../services/apiServices";
import { getErrorMessage } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import Avatar from "../../components/ui/Avatar";

const TECH_FILTERS = ["All", "Java", "Spring Boot", "React", "TypeScript", "MySQL", "Docker", "Python"];

export default function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [tab, setTab] = useState("discover");
  const [keyword, setKeyword] = useState("");
  const [tech, setTech] = useState("All");
  const [sort, setSort] = useState("trending");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const data =
        tab === "mine"
          ? await projectService.getMyProjects()
          : await projectService.getAll({ keyword: keyword.trim(), tech, sort });
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load projects"));
    } finally {
      setLoading(false);
    }
  }, [tab, keyword, tech, sort]);

  useEffect(() => {
    const timer = setTimeout(loadProjects, 200);
    return () => clearTimeout(timer);
  }, [loadProjects]);

  const handleToggleLike = async (project) => {
    try {
      const res = await projectService.toggleLike(project.id);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === project.id
            ? { ...p, likedByMe: res.liked, likesCount: res.likesCount }
            : p
        )
      );
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not update like"));
    }
  };

  const handleDelete = async (id) => {
    try {
      await projectService.remove(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      toast.success("Project deleted");
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not delete project"));
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#0F1522] p-6 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
              Project Showcase
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Publish what you&apos;re building and explore real projects from the community.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            <Plus size={16} /> Publish project
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
          <div className="flex gap-2">
            {[
              { id: "discover", label: "Discover" },
              { id: "mine", label: "My Projects" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  tab === t.id
                    ? "bg-indigo-600 text-white"
                    : "border border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "discover" && (
            <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 sm:w-64 sm:flex-none">
                <Search size={15} className="text-slate-500" />
                <input
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Search projects..."
                  className="w-full bg-transparent text-xs text-slate-100 placeholder:text-slate-500 outline-none sm:text-sm"
                />
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-xl border border-white/[0.08] bg-[#141B2D] px-3 py-2 text-xs font-medium text-slate-200 outline-none sm:text-sm"
              >
                <option value="trending">Trending</option>
                <option value="latest">Latest</option>
                <option value="likes">Most liked</option>
              </select>
            </div>
          )}
        </div>

        {tab === "discover" && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {TECH_FILTERS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTech(t)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                  tech === t
                    ? "bg-indigo-500/20 text-indigo-300 ring-1 ring-inset ring-indigo-500/40"
                    : "border border-white/[0.06] bg-white/[0.02] text-slate-400 hover:text-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Grid */}
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-2xl border border-white/[0.08] bg-[#0F1522]" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[#0F1522] px-6 py-16 text-center">
          <FolderGit2 size={36} className="mx-auto text-slate-500" />
          <h3 className="mt-4 font-heading text-lg font-bold text-slate-100">
            {tab === "mine" ? "You haven't published a project yet" : "No projects found"}
          </h3>
          <p className="mt-1.5 text-sm text-slate-400">
            Share your best work with GitHub links, tech tags, and a thumbnail.
          </p>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            <Plus size={15} /> Publish project
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const isOwner = project.isOwner || (user?.id != null && project.ownerId === user.id);
            return (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1522] transition hover:border-white/[0.16]"
              >
                {project.thumbnailUrl ? (
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full border-b border-white/[0.06] object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-white/[0.06] bg-[#141B2D] text-indigo-400">
                    <FolderGit2 size={36} />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-heading text-base font-bold text-slate-50">
                      {project.title}
                    </h2>
                    {isOwner && (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(project);
                            setModalOpen(true);
                          }}
                          aria-label="Edit project"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-white"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(project.id)}
                          aria-label="Delete project"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-400">
                    {project.description}
                  </p>

                  {project.techStack?.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-indigo-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/[0.08]"
                      >
                        <FaGithub size={13} /> GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1.5 text-xs font-medium text-indigo-200 hover:bg-indigo-500/20"
                      >
                        <ExternalLink size={12} /> Live Demo
                      </a>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                    <Link
                      to={`/profile/${project.ownerUsername || project.ownerId}`}
                      className="flex min-w-0 items-center gap-2"
                    >
                      <Avatar src={project.ownerAvatar} name={project.ownerName} size="xs" />
                      <span className="truncate text-xs font-medium text-slate-300 hover:text-white">
                        {project.ownerName}
                      </span>
                    </Link>

                    <div className="flex shrink-0 items-center gap-3 text-xs text-slate-400">
                      <button
                        type="button"
                        onClick={() => handleToggleLike(project)}
                        className={`inline-flex items-center gap-1 transition ${
                          project.likedByMe ? "text-rose-400" : "hover:text-slate-100"
                        }`}
                      >
                        <Heart
                          size={14}
                          className={project.likedByMe ? "fill-rose-500 text-rose-500" : ""}
                        />
                        {project.likesCount ?? 0}
                      </button>
                      <span className="inline-flex items-center gap-1">
                        <Eye size={14} /> {project.viewsCount ?? 0}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ProjectFormModal
        open={modalOpen}
        project={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSaved={() => {
          setModalOpen(false);
          setEditing(null);
          loadProjects();
        }}
      />
    </div>
  );
}

function ProjectFormModal({ open, project, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    techStack: "",
    githubUrl: "",
    liveUrl: "",
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setForm({
      title: project?.title || "",
      description: project?.description || "",
      techStack: Array.isArray(project?.techStack) ? project.techStack.join(", ") : "",
      githubUrl: project?.githubUrl || "",
      liveUrl: project?.liveUrl || "",
    });
    setThumbnail(null);
  }, [project, open]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      toast.error("Title and description are required");
      return;
    }

    setSaving(true);
    try {
      const stackArr = form.techStack
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      if (project) {
        await projectService.update(project.id, {
          title: form.title.trim(),
          description: form.description.trim(),
          techStack: stackArr,
          githubUrl: form.githubUrl.trim(),
          liveUrl: form.liveUrl.trim(),
        });
        toast.success("Project updated!");
      } else if (thumbnail) {
        await projectService.createMultipart({
          title: form.title.trim(),
          description: form.description.trim(),
          techStack: stackArr,
          githubUrl: form.githubUrl.trim(),
          liveUrl: form.liveUrl.trim(),
          thumbnail,
        });
        toast.success("Project published!");
      } else {
        await projectService.createJson({
          title: form.title.trim(),
          description: form.description.trim(),
          techStack: stackArr,
          githubUrl: form.githubUrl.trim(),
          liveUrl: form.liveUrl.trim(),
        });
        toast.success("Project published!");
      }
      onSaved?.();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to save project"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9998] flex items-center justify-center p-4">
      <div onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0F1522] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <h2 className="font-heading text-lg font-bold text-slate-50">
            {project ? "Edit project" : "Publish project"}
          </h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Title *</label>
            <input
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="DevConnect API Gateway"
              className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Description *</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Describe what it solves, architecture, and key features..."
              className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] p-3.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-400">Tech stack (comma-separated)</label>
            <input
              value={form.techStack}
              onChange={(e) => setForm((p) => ({ ...p, techStack: e.target.value }))}
              placeholder="Java, Spring Boot, React, MySQL"
              className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">GitHub URL</label>
              <input
                value={form.githubUrl}
                onChange={(e) => setForm((p) => ({ ...p, githubUrl: e.target.value }))}
                placeholder="https://github.com/..."
                className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">Live Demo URL</label>
              <input
                value={form.liveUrl}
                onChange={(e) => setForm((p) => ({ ...p, liveUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-500/60"
              />
            </div>
          </div>

          {!project && (
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/[0.15] bg-white/[0.02] px-4 py-4 text-xs font-medium text-slate-300 transition hover:border-indigo-500/40 hover:bg-indigo-500/[0.05]">
              <Upload size={15} />
              {thumbnail ? thumbnail.name : "Upload project thumbnail (optional)"}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          )}
        </div>

        <div className="flex justify-end gap-2.5 border-t border-white/[0.08] px-6 py-4">
          <button type="button" onClick={onClose} className="rounded-xl border border-white/[0.1] px-4 py-2 text-sm text-slate-300 hover:bg-white/[0.05]">
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            {saving ? "Saving..." : project ? "Save changes" : "Publish"}
          </button>
        </div>
      </form>
    </div>
  );
}
