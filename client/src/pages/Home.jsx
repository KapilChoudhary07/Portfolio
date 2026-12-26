// import { useEffect, useState } from "react";
// import {
//   motion, AnimatePresence, MotionConfig, useMotionValue, useSpring,
//   useTransform, useScroll, useReducedMotion,
// } from "framer-motion";
// import { Download, ArrowRight, ArrowUp, Copy, Check, MapPin, Play } from "lucide-react";
// import { FaGithub, FaLinkedin } from "react-icons/fa";
// import About from "./About";
// import Skills from "./Skills";
// import Projects from "./Projects";
// import Contact from "./Contact";

// const ROLES = ["Full Stack Developer", "MERN Stack Developer", "AI Enthusiast"];
// const TECH = ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS", "Redux Toolkit", "JavaScript", "Java"];
// const EMAIL = "kapilchoudhary9171@gmail.com";

// const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
// const item = {
//   hidden: { opacity: 0, y: 16 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
// };

// const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400";
// const social = `grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-purple-500 hover:bg-purple-600 ${focus}`;

// const scrollToId = (id) =>
//   document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// const Letters = ({ text, delay = 0, className = "" }) => (
//   <span className="block" aria-hidden="true">
//     {text.split("").map((ch, i) => (
//       <motion.span
//         key={i}
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: delay + i * 0.04, type: "spring", stiffness: 220, damping: 16 }}
//         whileHover={{ y: -8 }}
//         className={`inline-block ${className}`}
//       >
//         {ch}
//       </motion.span>
//     ))}
//   </span>
// );

// const Typewriter = () => {
//   const reduce = useReducedMotion();
//   const [index, setIndex] = useState(0);
//   const [length, setLength] = useState(0);
//   const [deleting, setDeleting] = useState(false);
//   const word = ROLES[index];

//   useEffect(() => {
//     if (reduce) return;
//     const full = !deleting && length === word.length;
//     const timer = setTimeout(() => {
//       if (full) setDeleting(true);
//       else if (deleting && length === 0) {
//         setDeleting(false);
//         setIndex((i) => (i + 1) % ROLES.length);
//       } else setLength((l) => l + (deleting ? -1 : 1));
//     }, full ? 1600 : deleting ? 35 : 70);
//     return () => clearTimeout(timer);
//   }, [length, deleting, word, reduce]);

//   return (
//     <>
//       <span className="sr-only">{ROLES[0]}</span>
//       <span aria-hidden="true">
//         {reduce ? ROLES[0] : word.slice(0, length)}
//         <span className="ml-1 animate-pulse text-blue-400">|</span>
//       </span>
//     </>
//   );
// };

// const K = ({ children }) => <span className="text-purple-400">{children}</span>;
// const S = ({ children }) => <span className="text-emerald-300">{children}</span>;

// // Tilt hone wala editor, "Run" dabane par output dikhata hai
// const CodeCard = () => {
//   const [ran, setRan] = useState(false);
//   const px = useMotionValue(0);
//   const py = useMotionValue(0);
//   const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 18 });
//   const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 18 });

//   const onMove = (e) => {
//     if (e.pointerType !== "mouse") return;
//     const r = e.currentTarget.getBoundingClientRect();
//     px.set((e.clientX - r.left) / r.width - 0.5);
//     py.set((e.clientY - r.top) / r.height - 0.5);
//   };

//   return (
//     <div
//       onPointerMove={onMove}
//       onPointerLeave={() => { px.set(0); py.set(0); }}
//       className="mx-auto w-full max-w-md"
//       style={{ perspective: 1200 }}
//     >
//       <motion.div
//         style={{ rotateX, rotateY }}
//         className="overflow-hidden rounded-2xl border border-white/10 bg-[#12122a] shadow-2xl shadow-black/60"
//       >
//         <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
//           <span className="h-3 w-3 rounded-full bg-red-400/80" />
//           <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
//           <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
//           <span className="ml-3 font-mono text-xs text-gray-400">kapil.js</span>
//           <button
//             type="button"
//             onClick={() => setRan((v) => !v)}
//             className={`ml-auto flex items-center gap-1 rounded-full bg-purple-500/20 px-3 py-1.5 text-xs font-semibold text-purple-200 hover:bg-purple-500/35 ${focus}`}
//           >
//             <Play size={12} /> {ran ? "Clear" : "Run"}
//           </button>
//         </div>
//         <pre className="overflow-x-auto p-4 font-mono text-xs leading-7 text-gray-100 sm:p-5 sm:text-sm">
//           <code>
//             <K>const</K> developer = {"{\n  "}name: <S>"Kapil Choudhary"</S>,
//             {"\n  "}role: <S>"Full Stack Developer"</S>,
//             {"\n  "}stack: [<S>"MongoDB"</S>, <S>"Express"</S>,
//             {"\n          "}<S>"React"</S>, <S>"Node.js"</S>],
//             {"\n  "}focus: <S>"Clean UI, secure APIs"</S>,
//             {"\n  "}goal: <S>"Build useful products"</S>,
//             {"\n};"}
//           </code>
//         </pre>
//         <div aria-live="polite" className="min-h-12 border-t border-white/10 bg-black/30 px-5 py-3 font-mono text-xs text-gray-400">
//           {ran ? (
//             <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-emerald-300">
//               &gt; Turning ideas into reality 🚀
//             </motion.p>
//           ) : (
//             <p>&gt; Press Run</p>
//           )}
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// const Home = () => {
//   const [copied, setCopied] = useState(false);
//   const [showTop, setShowTop] = useState(false);
//   const { scrollYProgress } = useScroll();

//   useEffect(() => {
//     const onScroll = () => setShowTop(window.scrollY > 600);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const copyEmail = async () => {
//     try {
//       await navigator.clipboard.writeText(EMAIL);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     } catch {
//       window.location.href = `mailto:${EMAIL}`;
//     }
//   };

//   return (
//     <MotionConfig reducedMotion="user">
//       <motion.div
//         style={{ scaleX: scrollYProgress }}
//         className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-purple-500 to-blue-400"
//       />

//       <section
//         id="home"
//         onMouseMove={(e) => {
//           const r = e.currentTarget.getBoundingClientRect();
//           e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
//           e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
//         }}
//         className="relative flex min-h-svh flex-col overflow-hidden"
//       >
//         <div className="pointer-events-none absolute inset-0">
//           <div
//             className="absolute inset-0"
//             style={{
//               backgroundImage: "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
//               backgroundSize: "48px 48px",
//               maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
//             }}
//           />
//           <motion.div
//             animate={{ x: [0, 200, 0], y: [0, 120, 0], scale: [1, 1.3, 1] }}
//             transition={{ duration: 10, repeat: Infinity }}
//             className="absolute top-10 -left-20 h-96 w-96 rounded-full bg-fuchsia-600/40 blur-[110px]"
//           />
//           <motion.div
//             animate={{ x: [0, -220, 0], y: [0, -100, 0], scale: [1.2, 1, 1.2] }}
//             transition={{ duration: 12, repeat: Infinity }}
//             className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-cyan-500/35 blur-[110px]"
//           />
//           <div
//             className="absolute inset-0"
//             style={{ background: "radial-gradient(500px circle at var(--mx, 70%) var(--my, 35%), rgba(168,85,247,0.25), transparent 70%)" }}
//           />
//         </div>

//         <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-12 px-5 pt-28 pb-14 sm:px-6 lg:grid-cols-2">
//           <motion.div variants={container} initial="hidden" animate="show" className="min-w-0 text-center lg:text-left">
//             <motion.p variants={item} className="mb-4 inline-flex items-center gap-2 text-sm text-gray-400">
//               <MapPin size={16} className="text-blue-400" /> Indore, India
//             </motion.p>

//             <motion.h1 variants={item} className="text-[clamp(2.75rem,13vw,4.5rem)] font-bold leading-[1.05] tracking-tight">
//               <span className="sr-only">Kapil Choudhary</span>
//               <Letters text="Kapil" />
//               <Letters text="Choudhary" delay={0.2} className="bg-gradient-to-b from-fuchsia-400 to-cyan-400 bg-clip-text pb-2 text-transparent" />
//             </motion.h1>

//             <motion.h2 variants={item} className="mt-3 min-h-8 text-xl font-medium text-gray-200 md:text-2xl">
//               <Typewriter />
//             </motion.h2>

//             <motion.p variants={item} className="mx-auto mt-5 max-w-xl leading-8 text-gray-400 lg:mx-0">
//               I build fast, user-friendly web apps with the MERN stack: secure
//               authentication, REST APIs and responsive interfaces. I’m also
//               into AI integration and exploring Java Full Stack development.
//             </motion.p>

//             <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
//               <button
//                 type="button"
//                 onClick={() => scrollToId("projects")}
//                 className={`group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-7 py-3 font-semibold text-white shadow-lg shadow-purple-600/30 transition-transform hover:-translate-y-0.5 ${focus}`}
//               >
//                 View projects
//                 <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
//               </button>
//               <a
//                 href="/Kapil-Choudhary-Resume.pdf"
//                 download
//                 className={`flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3 font-medium transition-colors hover:border-purple-500 hover:text-purple-300 ${focus}`}
//               >
//                 Download CV <Download size={18} />
//               </a>
//             </motion.div>

//             <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
//               <a href="https://github.com/KapilChoudhary07" target="_blank" rel="noreferrer" aria-label="GitHub" className={social}>
//                 <FaGithub size={20} />
//               </a>
//               <a href="https://www.linkedin.com/in/kapil-choudhary-cs/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={social}>
//                 <FaLinkedin size={20} />
//               </a>
//               <button type="button" onClick={copyEmail} className={`flex min-h-11 items-center gap-2 text-sm text-gray-400 hover:text-white ${focus}`}>
//                 {copied ? <Check size={16} className="text-emerald-300" /> : <Copy size={16} />}
//                 <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
//               </button>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7, delay: 0.3 }}
//             className="min-w-0"
//           >
//             <CodeCard />
//           </motion.div>
//         </div>

//         <div className="relative overflow-hidden border-y border-white/10 bg-white/5 py-4" aria-hidden="true">
//           <motion.div
//             animate={{ x: ["0%", "-50%"] }}
//             transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
//             className="flex w-max"
//           >
//             {[...TECH, ...TECH, ...TECH, ...TECH].map((t, i) => (
//               <span key={i} className="flex items-center gap-8 pr-8 font-semibold whitespace-nowrap text-gray-300 sm:text-lg">
//                 {t} <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
//               </span>
//             ))}
//           </motion.div>
//         </div>
//       </section>


//       <div id="about" className="scroll-mt-24"><About /></div>
//       <div id="skills" className="scroll-mt-24"><Skills /></div>
//       <div id="projects" className="scroll-mt-24"><Projects /></div>
//       <div id="contact" className="scroll-mt-24"><Contact /></div>

//       <AnimatePresence>
//         {showTop && (
//           <motion.button
//             type="button"
//             aria-label="Back to top"
//             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//             initial={{ opacity: 0, scale: 0.6 }}
//             animate={{ opacity: 1, scale: 1 }}
//             exit={{ opacity: 0, scale: 0.6 }}
//             className={`fixed right-5 bottom-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-purple-600 text-white shadow-lg shadow-purple-600/40 ${focus}`}
//           >
//             <ArrowUp size={20} />
//           </motion.button>
//         )}
//       </AnimatePresence>
//     </MotionConfig>
//   );
// };

// export default Home;


import { useEffect, useState } from "react";
import {
  motion, AnimatePresence, MotionConfig, useMotionValue, useMotionValueEvent,
  useSpring, useTransform, useScroll, useReducedMotion,
} from "framer-motion";
import {
  Download, ArrowRight, ArrowUp, ArrowDown, Copy, Check, MapPin, Play, RotateCcw,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Contact from "./Contact";

/* ---------- Content ---------- */

const ROLES = ["Full Stack Developer", "MERN Stack Developer", "AI Enthusiast"];
const TECH = ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS", "Redux Toolkit", "JavaScript", "Java"];
const EMAIL = "kapilchoudhary9171@gmail.com";
const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = SECTIONS.map((s) => s.id);

/* ---------- Motion presets ---------- */

const EASE = [0.22, 1, 0.36, 1];
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/* ---------- Shared class strings ---------- */

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400";
const gradient = "bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400";
const btn = `group flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold transition-all duration-300 active:scale-[0.98] ${focus}`;
const social = `grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-600/30 ${focus}`;

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/* ---------- Small pieces ---------- */

const Letters = ({ text, delay = 0, className = "" }) => (
  <span className="block" aria-hidden="true">
    {text.split("").map((ch, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + i * 0.04, type: "spring", stiffness: 220, damping: 16 }}
        whileHover={{ y: -8 }}
        className={`inline-block ${className}`}
      >
        {ch}
      </motion.span>
    ))}
  </span>
);

const Typewriter = () => {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = ROLES[index];

  useEffect(() => {
    if (reduce) return;
    const full = !deleting && length === word.length;
    const timer = setTimeout(() => {
      if (full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % ROLES.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, full ? 1600 : deleting ? 35 : 70);
    return () => clearTimeout(timer);
  }, [length, deleting, word, reduce]);

  return (
    <>
      <span className="sr-only">{ROLES[0]}</span>
      <span aria-hidden="true">
        {reduce ? ROLES[0] : word.slice(0, length)}
        <span className="ml-1 animate-pulse text-cyan-400">|</span>
      </span>
    </>
  );
};

const K = ({ children }) => <span className="text-violet-400">{children}</span>;
const S = ({ children }) => <span className="text-emerald-300">{children}</span>;

// Tilting editor card; "Run" reveals the output line.
const CodeCard = () => {
  const [ran, setRan] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 18 });

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => { px.set(0); py.set(0); }}
      className="relative mx-auto w-full max-w-md"
      style={{ perspective: 1200 }}
    >
      {/* soft glow behind the card */}
      <div aria-hidden="true" className={`absolute -inset-4 rounded-[2rem] opacity-25 blur-3xl ${gradient}`} />

      <motion.div
        style={{ rotateX, rotateY }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f24] text-gray-100 shadow-2xl shadow-black/60"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
          <span className="h-3 w-3 shrink-0 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 shrink-0 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 shrink-0 rounded-full bg-emerald-400/80" />
          <span className="ml-3 min-w-0 truncate font-mono text-xs text-gray-400">kapil.js</span>
          <button
            type="button"
            onClick={() => setRan((v) => !v)}
            className={`ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-violet-500/20 px-3 py-1.5 text-xs font-semibold text-violet-200 transition-colors hover:bg-violet-500/40 ${focus}`}
          >
            {ran ? <RotateCcw size={12} /> : <Play size={12} />} {ran ? "Clear" : "Run"}
          </button>
        </div>

        <pre className="overflow-x-auto p-4 font-mono text-xs leading-7 sm:p-5 sm:text-sm">
          <code>
            <K>const</K> developer = {"{\n  "}name: <S>"Kapil Choudhary"</S>,
            {"\n  "}role: <S>"Full Stack Developer"</S>,
            {"\n  "}stack: [<S>"MongoDB"</S>, <S>"Express"</S>,
            {"\n          "}<S>"React"</S>, <S>"Node.js"</S>],
            {"\n  "}focus: <S>"Clean UI, secure APIs"</S>,
            {"\n  "}goal: <S>"Build useful products"</S>,
            {"\n};"}
          </code>
        </pre>

        <div aria-live="polite" className="min-h-12 border-t border-white/10 bg-black/30 px-5 py-3 font-mono text-xs text-gray-400">
          {ran ? (
            <motion.p initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="text-emerald-300">
              &gt; Turning ideas into reality 🚀
            </motion.p>
          ) : (
            <p>&gt; Press Run</p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

// Tracks which section sits in the middle of the screen.
const useActiveSection = (ids) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

// Dot navigation on wide screens: shows where you are and jumps between sections.
const SectionDots = () => {
  const active = useActiveSection(SECTION_IDS);

  return (
    <nav
      aria-label="Sections"
      className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-1 xl:flex"
    >
      {SECTIONS.map(({ id, label }) => {
        const current = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToId(id)}
            aria-label={`Go to ${label}`}
            aria-current={current ? "true" : undefined}
            className={`group flex h-7 items-center gap-3 ${focus}`}
          >
            <span className="pointer-events-none translate-x-2 text-xs text-gray-300 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                current
                  ? "h-6 w-1.5 bg-gradient-to-b from-fuchsia-400 to-cyan-400"
                  : "h-1.5 w-1.5 bg-white/25 group-hover:bg-violet-400"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
};

/* ---------- Page ---------- */

const Home = () => {
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  // Re-renders only when the threshold is crossed, not on every scroll frame.
  useMotionValueEvent(scrollY, "change", (y) => setShowTop(y > 600));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const trackPointer = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={`fixed inset-x-0 top-0 z-[60] h-0.5 origin-left sm:h-1 ${gradient}`}
      />

      <SectionDots />

      <section
        id="home"
        onPointerMove={trackPointer}
        className="relative flex min-h-svh flex-col overflow-hidden"
      >
        {/* Background: grid, drifting colour, cursor spotlight */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            }}
          />
          <motion.div
            animate={{ x: [0, 160, 0], y: [0, 100, 0], scale: [1, 1.25, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 -left-24 h-72 w-72 rounded-full bg-fuchsia-600/40 blur-[110px] will-change-transform sm:h-96 sm:w-96"
          />
          <motion.div
            animate={{ x: [0, -180, 0], y: [0, -90, 0], scale: [1.2, 1, 1.2] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan-500/35 blur-[110px] will-change-transform sm:h-96 sm:w-96"
          />
          <div
            className="absolute inset-0 hidden md:block"
            style={{ background: "radial-gradient(500px circle at var(--mx, 70%) var(--my, 35%), rgba(139,92,246,0.22), transparent 70%)" }}
          />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-12 px-5 pt-28 pb-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <motion.div variants={container} initial="hidden" animate="show" className="min-w-0 text-center lg:text-left">
            <motion.p
              variants={item}
              className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[13px] text-gray-300 backdrop-blur-sm"
            >
              <MapPin size={14} className="shrink-0 text-cyan-400" /> Indore, India
            </motion.p>

            <motion.h1 variants={item} className="text-[clamp(2.75rem,13vw,4.75rem)] font-bold leading-[1.02] tracking-tight">
              <span className="sr-only">Kapil Choudhary</span>
              <Letters text="Kapil" />
              <Letters
                text="Choudhary"
                delay={0.2}
                className="bg-gradient-to-b from-fuchsia-400 to-cyan-400 bg-clip-text pb-2 text-transparent"
              />
            </motion.h1>

            <motion.h2 variants={item} className="mt-3 min-h-8 text-xl font-medium text-gray-200 md:text-2xl">
              <Typewriter />
            </motion.h2>

            <motion.p variants={item} className="mx-auto mt-5 max-w-xl leading-8 text-gray-400 md:text-lg md:leading-8 lg:mx-0">
              I build fast, user-friendly web apps with the MERN stack: secure
              authentication, REST APIs and responsive interfaces. I’m also
              into AI integration and exploring Java Full Stack development.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => scrollToId("projects")}
                className={`${btn} ${gradient} text-white shadow-lg shadow-violet-600/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-600/40`}
              >
                View projects
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href="/Kapil-Choudhary-Resume.pdf"
                download
                className={`${btn} border border-white/20 bg-white/5 hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-300`}
              >
                Download CV
                <Download size={18} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a href="https://github.com/KapilChoudhary07" target="_blank" rel="noreferrer" aria-label="GitHub" className={social}>
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/kapil-choudhary-cs/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={social}>
                <FaLinkedin size={20} />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className={`flex min-h-11 items-center gap-2 text-sm text-gray-400 transition-colors hover:text-white ${focus}`}
              >
                {copied ? <Check size={16} className="text-emerald-300" /> : <Copy size={16} />}
                <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="min-w-0"
          >
            <CodeCard />
          </motion.div>
        </div>

        {/* Scroll cue (tall screens only, so it never crowds the content) */}
        <motion.button
          type="button"
          onClick={() => scrollToId("about")}
          aria-label="Scroll to About"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className={`relative z-10 mx-auto mb-5 hidden h-10 w-10 place-items-center rounded-full border border-white/15 text-gray-400 transition-colors hover:border-violet-400 hover:text-white lg:grid [@media(max-height:760px)]:hidden ${focus}`}
        >
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="grid place-items-center"
          >
            <ArrowDown size={16} />
          </motion.span>
        </motion.button>

        {/* Tech marquee */}
        <div
          aria-hidden="true"
          className="relative z-10 overflow-hidden border-y border-white/10 bg-white/5 py-4 backdrop-blur-md"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex w-max"
          >
            {[...TECH, ...TECH, ...TECH, ...TECH].map((t, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 font-semibold whitespace-nowrap text-gray-300 sm:text-lg">
                {t} <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-400" />
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      <div id="about" className="scroll-mt-24"><About /></div>
      <div id="skills" className="scroll-mt-24"><Skills /></div>
      <div id="projects" className="scroll-mt-24"><Projects /></div>
      <div id="contact" className="scroll-mt-24"><Contact /></div>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.6, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 12 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            className={`fixed right-5 bottom-5 z-50 grid h-12 w-12 place-items-center rounded-full text-white shadow-lg shadow-violet-600/40 ${gradient} ${focus}`}
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
};

export default Home;