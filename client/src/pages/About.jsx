import { motion, useSpring } from "framer-motion";
import { GraduationCap, Code2, Laptop, Rocket, Briefcase, MapPin, Sparkles } from "lucide-react";

/* ---------- Content ---------- */

const highlights = [
  { icon: Code2, tone: "bg-violet-500/15 text-violet-300", title: "Full Stack Development", description: "Building responsive and scalable web applications." },
  { icon: Laptop, tone: "bg-cyan-500/15 text-cyan-300", title: "Problem Solving", description: "Learning new technologies and improving coding skills." },
  { icon: Rocket, tone: "bg-fuchsia-500/15 text-fuchsia-300", title: "AI Integration", description: "Exploring AI-powered applications and GenAI solutions." },
];

const goals = [
  { icon: Briefcase, tone: "text-violet-300", title: "My Goal", text: "To become a skilled Full Stack Developer and build innovative applications by combining modern development technologies with AI." },
  { icon: Rocket, tone: "text-cyan-300", title: "My Approach", text: "I believe in learning by building projects, experimenting with technologies and continuously improving my development skills." },
];

const focusAreas = ["MERN Stack", "Java", "Generative AI"];

// Degree progress (assumes Aug 2024 to Jun 2028)
const START = new Date(2024, 7, 1);
const END = new Date(2028, 5, 30);
const progress = Math.round(Math.min(1, Math.max(0, (Date.now() - START) / (END - START))) * 100);

/* ---------- Motion presets ---------- */

const EASE = [0.22, 1, 0.36, 1];
const viewport = { once: true, amount: 0.15 };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const gradientText = "bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent";
const gradientBar = "bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400";

/* ---------- Card: tilt, cursor glow and a border that spins on hover ---------- */

const Card = ({ children, className = "", inner = "bg-[#111125]", delay = 0 }) => {
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--x", `${x}px`);
    el.style.setProperty("--y", `${y}px`);
    rx.set((0.5 - y / r.height) * 4);
    ry.set((x / r.width - 0.5) * 4);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={`flex min-w-0 ${className}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
        style={{ rotateX: rx, rotateY: ry }}
        className="group relative flex min-w-0 flex-1 overflow-hidden rounded-3xl bg-white/10 p-px shadow-xl shadow-black/40 transition-shadow duration-300 hover:shadow-2xl hover:shadow-violet-600/25"
      >
        {/* Spinning border: paused until hover, so idle cards cost nothing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[250%] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <div
            className="h-full w-full animate-spin [animation-duration:5s] [animation-play-state:paused] group-hover:[animation-play-state:running] motion-reduce:animate-none"
            style={{ background: "conic-gradient(transparent 0 65%, #a78bfa 80%, #22d3ee 92%, transparent)" }}
          />
        </div>

        <div className={`relative min-w-0 flex-1 rounded-[23px] p-6 sm:p-8 ${inner}`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[23px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(139,92,246,0.18), transparent 70%)" }}
          />
          <div className="relative">{children}</div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* ---------- Section ---------- */

const About = () => (
  <section aria-labelledby="about-title" className="relative overflow-hidden px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
    {/* Soft background colour */}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-violet-600/20 blur-[120px] sm:h-80 sm:w-80" />
      <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-cyan-600/20 blur-[120px] sm:h-80 sm:w-80" />
    </div>

    <div className="relative z-10 mx-auto max-w-6xl">
      {/* Heading */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="mb-12 text-center lg:mb-14 lg:text-left"
      >
        <motion.p
          variants={item}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-violet-300 uppercase"
        >
          <Sparkles size={14} /> Who I am
        </motion.p>
        <motion.h2
          id="about-title"
          variants={item}
          className="mt-3 text-[clamp(2.25rem,8vw,4rem)] font-bold leading-[1.05] tracking-tight"
        >
          About <span className={gradientText}>Me</span>
        </motion.h2>
        <motion.div
          variants={{
            hidden: { scaleX: 0 },
            show: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
          }}
          className={`mx-auto mt-4 h-1 w-20 origin-center rounded-full lg:mx-0 lg:origin-left ${gradientBar}`}
        />
        <motion.p variants={item} className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400 md:text-lg lg:mx-0">
          A passionate developer focused on creating meaningful digital experiences through technology.
        </motion.p>
      </motion.div>

      {/* Bento grid */}
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
        {/* Intro */}
        <Card className="md:col-span-2 lg:col-span-4">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Hello, I’m Kapil!{" "}
            <motion.span
              aria-hidden="true"
              initial={{ rotate: 0 }}
              whileInView={{ rotate: [0, 18, -8, 18, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="inline-block origin-[70%_70%]"
            >
              👋
            </motion.span>
          </h3>
          <p className="mt-5 leading-8 text-gray-300">
            I’m a B.Tech Computer Science student at Chameli Devi Group of Institutions, Indore. I enjoy
            building modern web applications and solving real-world problems through programming.
          </p>
          <p className="mt-4 leading-8 text-gray-400">
            I have worked on projects using the MERN stack and I’m currently expanding my knowledge in
            Java, Full Stack Development and Generative AI.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {focusAreas.map((f) => (
              <motion.li
                key={f}
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-gray-200 transition-colors duration-200 hover:border-violet-400/60 hover:bg-violet-500/10 hover:text-white"
              >
                {f}
              </motion.li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-gray-300 sm:text-base">
            <MapPin size={18} className="shrink-0 text-cyan-400" /> Indore, Madhya Pradesh, India
          </p>
        </Card>

        {/* Education */}
        <Card delay={0.1} className="md:col-span-2 lg:col-span-2" inner="bg-gradient-to-br from-[#26144a] via-[#151130] to-[#111125]">
          <div className="flex items-center justify-between gap-3">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-violet-500/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              <GraduationCap size={30} className="text-violet-200" />
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-gray-300">
              Education
            </span>
          </div>
          <p className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">2024 – 2028</p>
          <h3 className="mt-4 text-lg font-semibold sm:text-xl">B.Tech - Computer Science & Engineering</h3>
          <p className="mt-3 text-gray-300">Chameli Devi Group of Institutions</p>
          <p className="mt-1 text-gray-400">Indore, Madhya Pradesh</p>

          <div className="mt-6 flex justify-between text-sm text-gray-300">
            <span id="degree-progress-label">Degree progress</span>
            <span className="font-mono">~{progress}%</span>
          </div>
          <div
            role="progressbar"
            aria-labelledby="degree-progress-label"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
              className={`h-full rounded-full ${gradientBar}`}
            />
          </div>
        </Card>

        {/* Highlights */}
        {highlights.map(({ icon: Icon, tone, title, description }, i) => (
          <Card key={title} delay={i * 0.08} className={`lg:col-span-2 ${i === 2 ? "md:col-span-2" : ""}`}>
            <div className={`grid h-14 w-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${tone}`}>
              <Icon size={28} />
            </div>
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="mt-2 leading-7 text-gray-400">{description}</p>
          </Card>
        ))}

        {/* Goal and approach */}
        {goals.map(({ icon: Icon, tone, title, text }, i) => (
          <Card key={title} delay={i * 0.08} className="lg:col-span-3">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
                <Icon size={22} className={tone} />
              </span>
              <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
            </div>
            <p className="mt-4 leading-7 text-gray-400">{text}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default About;