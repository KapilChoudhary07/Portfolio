import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Code2,
  LoaderCircle
} from "lucide-react";
import API from "../services/api";

const initialForm = {
  name: "",
  category: "Frontend",
  level: 80,
  icon: ""
};

export default function AdminSkills() {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("adminToken")}`
    }
  });

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const response = await API.get("/skills");
      setSkills(response.data.skills || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load skills.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const data = {
        ...form,
        level: Number(form.level)
      };

      if (editingId) {
        await API.put(`/skills/${editingId}`, data, getConfig());
      } else {
        await API.post("/skills", data, getConfig());
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);
      fetchSkills();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (skill) => {
    setForm({
      name: skill.name,
      category: skill.category,
      level: skill.level,
      icon: skill.icon || ""
    });

    setEditingId(skill._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this skill?")) {
      return;
    }

    try {
      await API.delete(`/skills/${id}`, getConfig());
      fetchSkills();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete skill.");
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#080816] px-5 pb-16 pt-28 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
              Portfolio Administration
            </p>

            <h1 className="text-3xl font-bold md:text-4xl">
              Manage Skills
            </h1>

            <p className="mt-2 text-gray-400">
              Add, update and manage your technical skills.
            </p>
          </div>

          <button
            onClick={() => {
              setEditingId(null);
              setForm(initialForm);
              setError("");
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold transition hover:bg-purple-700"
          >
            <Plus size={19} />
            Add Skill
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 rounded-2xl border border-white/10 bg-[#111126] p-6"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {editingId ? "Edit Skill" : "Add New Skill"}
              </h2>

              <button onClick={closeForm}>
                <X className="text-gray-400 hover:text-white" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Skill Name
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. React.js"
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#080816] px-4 py-3 outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Category
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-[#080816] px-4 py-3 outline-none focus:border-purple-500"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Database">Database</option>
                  <option value="Tools">Tools</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Skill Level: {form.level}%
                </label>

                <input
                  type="range"
                  name="level"
                  min="0"
                  max="100"
                  value={form.level}
                  onChange={handleChange}
                  className="w-full accent-purple-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Icon Name (Optional)
                </label>

                <input
                  name="icon"
                  value={form.icon}
                  onChange={handleChange}
                  placeholder="e.g. FaReact"
                  className="w-full rounded-xl border border-white/10 bg-[#080816] px-4 py-3 outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex gap-3 md:col-span-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold hover:bg-purple-700 disabled:opacity-60"
                >
                  {saving ? (
                    <LoaderCircle className="animate-spin" size={18} />
                  ) : (
                    <Plus size={18} />
                  )}

                  {editingId ? "Update Skill" : "Save Skill"}
                </button>

                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-white/10 px-6 py-3 text-gray-300 hover:bg-white/5"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <LoaderCircle className="animate-spin text-purple-500" size={35} />
          </div>
        ) : skills.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111126] py-16 text-center">
            <Code2 className="mx-auto mb-4 text-purple-400" size={40} />
            <h3 className="text-xl font-semibold">No Skills Found</h3>
            <p className="mt-2 text-gray-400">
              Click Add Skill to add your first skill.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <motion.div
                key={skill._id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-white/10 bg-[#111126] p-6 transition hover:border-purple-500/40"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                    <Code2 size={24} />
                  </div>

                  <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                    {skill.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{skill.name}</h3>

                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-gray-400">Proficiency</span>
                    <span className="text-purple-400">{skill.level}%</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 flex gap-3 border-t border-white/10 pt-5">
                  <button
                    onClick={() => handleEdit(skill)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-500/10 py-2 text-blue-400 hover:bg-blue-500/20"
                  >
                    <Pencil size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(skill._id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500/10 py-2 text-red-400 hover:bg-red-500/20"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}