import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, useSpring } from "framer-motion";
import { ExternalLink, Code2, FolderGit2, RotateCw, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import API from "../services/api";

const ProjectCard = ({ project, index }) => {
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState(false);
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const long = project.description?.length > 130;

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    rx.set((0.5 - y / r.height) * 8);
    ry.set((x / r.width - 0.5) * 8);
  };

  return (
    // Bahar wala div filter animation ke liye, andar wala tilt ke liye
    <motion.div
      layout
      initial={{ opacity: 0, y: 60, scale: 0.85 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      exit={{ opacity: 0, scale: 0.7 }}
      transition={{ type: "spring", stiffness: 110, damping: 16, delay: (index % 3) * 0.1 }}
      className="flex min-w-0"
      style={{ perspective: 1000 }}
    >
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
        style={{ rotateX: rx, rotateY: ry }}
        whileHover={{ y: -10 }}
        className="group relative flex min-w-0 flex-1 overflow-hidden rounded-3xl bg-white/10 p-[2px] transition-shadow hover:shadow-2xl hover:shadow-purple-600/30"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[280%] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100"
        >
          <div
            className="h-full w-full animate-spin [animation-duration:4s] motion-reduce:animate-none"
            style={{ background: "conic-gradient(transparent 0 65%, #a855f7 80%, #3b82f6 92%, transparent)" }}
          />
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[22px] bg-[#111125]">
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
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-2"
              />
            ) : (
              <div className="grid h-full place-items-center">
                <Code2 size={60} className="text-purple-400 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12" />
              </div>
            )}
            {/* Shine jo hover pe image ke upar se guzarti hai */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#ffffff55] to-transparent transition-all duration-700 group-hover:left-[130%]"
            />
            {project.liveLink && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="absolute bottom-3 left-3 z-20 hidden translate-y-16 items-center gap-1 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-4 py-2 text-xs font-semibold text-white transition-transform duration-500 group-hover:translate-y-0 md:flex"
              >
                Open project <ArrowUpRight size={14} />
              </a>
            )}
            {project.featured && (
              <span className="absolute top-4 right-4 animate-pulse rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-4 py-1 text-xs font-semibold">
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
              {project.technologies?.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06, type: "spring" }}
                  whileHover={{ y: -4 }}
                  className="rounded-lg border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-300"
                >
                  {tech}
                </motion.span>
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
        </div>
      </motion.article>
    </motion.div>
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
      <div className="pointer-events-none absolute top-40 left-10 h-72 w-72 animate-pulse rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-72 w-72 animate-pulse rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <h2 className="text-5xl font-bold md:text-7xl">
            My <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Explore some of my projects where I turn ideas into functional and user-friendly applications.
          </p>
        </motion.div>

        {ready && projects.length > 0 && (
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => setActive(c)}
                className={`relative rounded-full border px-5 py-2.5 text-sm transition-colors ${active === c ? "border-transparent text-[#fff]" : "border-white/10 text-gray-400 hover:border-purple-500 hover:text-white"}`}
              >
                {active === c && (
                  <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-500" />
                )}
                <span className="relative">
                  {c} ({c === "All" ? projects.length : projects.filter((p) => p.category === c).length})
                </span>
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
          <motion.div layout className={grid}>
            <AnimatePresence mode="popLayout">
              {shown.map((project, index) => (
                <ProjectCard key={project._id} project={project} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
