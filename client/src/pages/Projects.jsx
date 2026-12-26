import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code2, FolderGit2, RotateCw } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import API from "../services/api";

const ProjectCard = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState(false);
  const long = project.description?.length > 130;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -8 }}
      onMouseMove={onMove}
      className="group relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111125] transition-colors hover:border-purple-500/60"
    >
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "radial-gradient(300px circle at var(--x) var(--y), rgba(168,85,247,0.15), transparent 70%)" }}
      />

      <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-purple-600/20 to-blue-600/20">
        {project.image && !broken ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setBroken(true)}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <Code2 size={60} className="text-purple-400" />
          </div>
        )}
        {project.featured && (
          <span className="absolute top-4 right-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-4 py-1 text-xs font-semibold">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-sm text-purple-400">{project.category}</span>
        <h3 className="mt-2 text-2xl font-bold transition-colors group-hover:text-purple-300">{project.title}</h3>
        <p className={`mt-3 text-sm leading-7 text-gray-400 ${open ? "" : "line-clamp-3"}`}>{project.description}</p>
        {long && (
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="relative z-20 mt-1 self-start py-1 text-sm text-blue-400 hover:underline">
            {open ? "Show less" : "Read more"}
          </button>
        )}

        <div className="mt-4 mb-6 flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span key={tech} className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-300">
              {tech}
            </span>
          ))}
        </div>

        <div className="relative z-20 mt-auto flex gap-3">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 py-3 text-sm transition-colors hover:border-purple-500 hover:bg-purple-600/20">
              <FaGithub size={17} /> GitHub
            </a>
          )}
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 py-3 text-sm font-semibold transition hover:brightness-110">
              <ExternalLink size={17} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState("All");

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await API.get("/projects");
      setProjects(response.data.projects || []);
    } catch (err) {
      console.error("Projects fetch error:", err);
      setError("Unable to load projects. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const shown = projects
    .filter((p) => active === "All" || p.category === active)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  const ready = !loading && !error;
  const grid = "grid gap-6 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute top-40 left-10 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-5xl font-bold md:text-7xl">
            My <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Explore some of my projects where I turn ideas into functional and user-friendly applications.
          </p>
        </div>

        {ready && projects.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-5 py-2.5 text-sm transition-colors ${active === c ? "border-transparent bg-gradient-to-r from-purple-600 to-blue-500 text-white" : "border-white/10 text-gray-400 hover:border-purple-500 hover:text-white"}`}
              >
                {c} ({c === "All" ? projects.length : projects.filter((p) => p.category === c).length})
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div role="status" aria-label="Loading projects" className={grid}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-96 animate-pulse rounded-3xl border border-white/10 bg-[#111125]" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div role="alert" className="py-16 text-center">
            <p className="text-red-400">{error}</p>
            <button type="button" onClick={fetchProjects} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 hover:border-purple-500">
              <RotateCw size={16} /> Try again
            </button>
          </div>
        )}

        {ready && projects.length === 0 && (
          <div className="py-20 text-center">
            <FolderGit2 size={55} className="mx-auto mb-5 text-purple-400" />
            <h3 className="text-2xl font-bold">No projects yet</h3>
            <p className="mt-3 text-gray-400">New work will appear here soon.</p>
          </div>
        )}

        {ready && shown.length > 0 && (
          <div className={grid}>
            {shown.map((project, index) => (
              <ProjectCard key={project._id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
