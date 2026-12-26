import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, X, ExternalLink, FolderKanban, LoaderCircle, Search } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import API from "../services/api";

const initialForm = {
  title: "", description: "", image: "", technologies: "",
  githubLink: "", liveLink: "", category: "MERN Stack", featured: false,
};
const CATEGORIES = ["MERN Stack", "Java Full Stack", "AI / GenAI", "React", "Other"];
const FIELDS = [
  ["title", "Project Title"], ["image", "Image URL"], ["githubLink", "GitHub URL"],
  ["liveLink", "Live Demo URL"], ["technologies", "Technologies (comma separated)"],
];
const input = "w-full rounded-xl border border-white/10 bg-[#080816] p-4 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20";
const primary = "flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3 font-semibold transition hover:brightness-110 disabled:opacity-60";
const getConfig = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` } });

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [query, setQuery] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const formRef = useRef(null);

  const fetchProjects = async () => {
    try {
      const response = await API.get("/projects");
      setProjects(response.data.projects || []);
    } catch (err) {
      setError("Unable to load projects.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  useEffect(() => {
    if (showForm) formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [showForm, editingId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((d) => ({ ...d, [name]: type === "checkbox" ? checked : value }));
  };

  const openForm = (project) => {
    setFormData(project ? {
      ...initialForm,
      ...Object.fromEntries(Object.keys(initialForm).map((k) => [k, project[k] || initialForm[k]])),
      technologies: project.technologies?.join(", ") || "",
    } : initialForm);
    setEditingId(project?._id || null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialForm);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const data = {
      ...formData,
      technologies: formData.technologies.split(",").map((t) => t.trim()).filter(Boolean),
    };
    try {
      if (editingId) await API.put(`/projects/${editingId}`, data, getConfig());
      else await API.post("/projects", data, getConfig());
      closeForm();
      setSuccess(editingId ? "Project updated." : "Project saved.");
      await fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save project.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    setSuccess("");
    try {
      await API.delete(`/projects/${id}`, getConfig());
      if (id === editingId) closeForm();
      setSuccess("Project deleted.");
      await fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete project.");
    } finally {
      setDeleteId(null);
    }
  };

  const q = query.toLowerCase();
  const shown = projects.filter((p) =>
    `${p.title} ${p.category} ${p.technologies?.join(" ")}`.toLowerCase().includes(q)
  );

  return (
    <section className="min-h-screen">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Manage <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="mt-2 text-gray-400">Add, edit and manage your portfolio projects.</p>
          </div>
          <button type="button" onClick={() => openForm()} className={primary}>
            <Plus size={20} /> Add Project
          </button>
        </div>

        {error && <p role="alert" className="mb-6 rounded-xl bg-red-500/10 p-4 text-red-400">{error}</p>}
        {success && <p role="status" className="mb-6 rounded-xl bg-green-500/10 p-4 text-green-400">{success}</p>}

        {showForm && (
          <motion.div ref={formRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 rounded-2xl border border-purple-500/30 bg-[#111125] p-5 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">{editingId ? "Edit Project" : "Add New Project"}</h2>
              <button type="button" onClick={closeForm} aria-label="Close form" className="rounded-lg p-2 hover:bg-white/10">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
              {FIELDS.map(([name, label]) => (
                <label key={name} className="block min-w-0 text-sm text-gray-300">
                  <span className="mb-2 block">{label}</span>
                  <input name={name} value={formData[name]} onChange={handleChange} required={name === "title"} placeholder={label} className={input} />
                </label>
              ))}
              <label className="block text-sm text-gray-300">
                <span className="mb-2 block">Category</span>
                <select name="category" value={formData.category} onChange={handleChange} className={input}>
                  {[...new Set([...CATEGORIES, formData.category])].map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              {formData.image && (
                <img key={formData.image} src={formData.image} alt="Preview" onError={(e) => (e.currentTarget.style.display = "none")} className="aspect-video w-full max-w-sm rounded-xl object-cover md:col-span-2" />
              )}
              <label className="block text-sm text-gray-300 md:col-span-2">
                <span className="mb-2 block">Description</span>
                <textarea name="description" value={formData.description} onChange={handleChange} required rows="4" placeholder="Describe your project..." className={`${input} resize-none`} />
              </label>
              <label className="flex items-center gap-3 text-gray-300 md:col-span-2">
                <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} className="h-4 w-4 accent-purple-500" />
                Mark as Featured Project
              </label>
              <div className="flex flex-col gap-3 sm:flex-row md:col-span-2">
                <button type="submit" disabled={saving} className={primary}>
                  {saving && <LoaderCircle className="animate-spin" size={19} />}
                  {editingId ? "Update Project" : "Save Project"}
                </button>
                <button type="button" onClick={closeForm} className="rounded-xl border border-white/10 px-7 py-3">Cancel</button>
              </div>
            </form>
          </motion.div>
        )}

        <label className="relative mb-6 block">
          <Search size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500" />
          <input aria-label="Search projects" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title, category or tech..." className={`${input} pl-12`} />
        </label>

        {loading ? (
          <div className="flex justify-center py-20">
            <LoaderCircle className="animate-spin text-purple-400" size={35} />
          </div>
        ) : shown.length === 0 ? (
          <div className="rounded-2xl bg-[#111125] py-20 text-center">
            <FolderKanban size={45} className="mx-auto mb-4 text-purple-400" />
            <h2 className="text-xl font-bold">{query ? "No matching projects" : "No projects yet"}</h2>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {shown.map((project) => (
              <motion.div key={project._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -5 }} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111125] transition-colors hover:border-purple-500/50">
                {project.image ? (
                  <img src={project.image} alt={project.title} loading="lazy" className="aspect-video w-full object-cover" />
                ) : (
                  <div className="grid aspect-video place-items-center bg-purple-500/10">
                    <FolderKanban size={50} className="text-purple-400" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-purple-400">{project.category}</span>
                    {project.featured && <span className="text-xs text-green-400">★ Featured</span>}
                  </div>
                  <h2 className="mt-3 text-xl font-bold break-words">{project.title}</h2>
                  <p className="mt-3 line-clamp-3 text-sm text-gray-400">{project.description}</p>
                  <div className="my-4 flex flex-wrap gap-2">
                    {project.technologies?.map((tech) => (
                      <span key={tech} className="rounded-lg bg-purple-500/10 px-3 py-1 text-xs text-purple-300">{tech}</span>
                    ))}
                  </div>
                  <div className="mt-auto mb-4 flex gap-4 text-sm text-gray-400">
                    {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white"><FaGithub /> Code</a>}
                    {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-white"><ExternalLink size={15} /> Live</a>}
                  </div>

                  {deleteId === project._id ? (
                    <div className="flex items-center gap-2">
                      <span className="flex-1 text-sm text-red-300">Delete this project?</span>
                      <button type="button" onClick={() => handleDelete(project._id)} className="rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold">Yes</button>
                      <button type="button" onClick={() => setDeleteId(null)} className="rounded-xl border border-white/10 px-4 py-3 text-sm">No</button>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <button type="button" onClick={() => openForm(project)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600/20 py-3 text-purple-300 transition-colors hover:bg-purple-600 hover:text-white">
                        <Pencil size={17} /> Edit
                      </button>
                      <button type="button" onClick={() => setDeleteId(project._id)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500/10 py-3 text-red-400 transition-colors hover:bg-red-500 hover:text-white">
                        <Trash2 size={17} /> Delete
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminProjects;
