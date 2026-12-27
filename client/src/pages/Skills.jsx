import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Database, Server, Wrench, Layers } from "lucide-react";
import { FaJava, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiMongodb, SiExpress, SiTailwindcss, SiMysql, SiPostman, SiVite } from "react-icons/si";

// [naam, icon, brand color] - color na ho to theme ka text color
const CATEGORIES = [
  { id: "frontend", tab: "Frontend", title: "Frontend Development", icon: Code2, skills: [
    ["HTML5", FaHtml5, "#E34F26"], ["CSS3", FaCss3Alt, "#1572B6"], ["JavaScript", FaJs, "#d9ad00"],
    ["React.js", FaReact, "#22b8d6"], ["Tailwind CSS", SiTailwindcss, "#06B6D4"],
  ] },
  { id: "backend", tab: "Backend", title: "Backend Development", icon: Server, skills: [
    ["Java", FaJava, "#f89820"], ["Node.js", FaNodeJs, "#5FA04E"], ["Express.js", SiExpress],
  ] },
  { id: "database", tab: "Database", title: "Database", icon: Database, skills: [
    ["MongoDB", SiMongodb, "#47A248"], ["MySQL", SiMysql, "#4479A1"],
  ] },
  { id: "tools", tab: "Tools", title: "Tools & Technologies", icon: Wrench, skills: [
    ["Git", FaGitAlt, "#F05032"], ["GitHub", FaGithub], ["Postman", SiPostman, "#FF6C37"], ["Vite", SiVite, "#646CFF"],
  ] },
];

const EXPLORING = [
  "Generative AI", "LLM Integration", "REST APIs",
  "JWT Authentication", "Microservices", "AI Application Development",
];

const TABS = [{ id: "all", tab: "All" }, ...CATEGORIES];
const ALL = CATEGORIES.flatMap((c) => c.skills);

// Lagataar chalne wali tech patti
const Marquee = ({ items, reverse }) => (
  <div
    aria-hidden="true"
    className="overflow-hidden py-2"
    style={{
      maskImage: "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)",
      WebkitMaskImage: "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)",
    }}
  >
    <motion.div
      animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      className="flex w-max"
    >
      {[...items, ...items, ...items, ...items].map(([name, Icon, color], i) => (
        <span key={i} className="mr-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 whitespace-nowrap">
          <Icon size={22} style={{ color }} /> <span className="text-sm font-medium text-gray-300">{name}</span>
        </span>
      ))}
    </motion.div>
  </div>
);

const Skills = () => {
  const [active, setActive] = useState("all");
  const shown = CATEGORIES.filter((c) => active === "all" || c.id === active);

  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute top-40 left-10 h-72 w-72 rounded-full bg-purple-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-72 w-72 rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            My <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Technologies and tools I use to build modern, scalable and user-friendly applications.
          </p>
        </div>

        <div className="mt-10">
          <Marquee items={ALL.slice(0, 7)} />
          <Marquee items={ALL.slice(7)} reverse />
        </div>

        <div className="my-10 flex flex-wrap justify-center gap-2">
          {TABS.map(({ id, tab }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              onClick={() => setActive(id)}
              className={`relative rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium ${active === id ? "text-[#fff]" : "text-gray-400 hover:text-white"}`}
            >
              {active === id && (
                <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-500" />
              )}
              <span className="relative">{tab}</span>
            </button>
          ))}
        </div>

        <motion.div layout className={`grid gap-5 ${active === "all" ? "lg:grid-cols-2" : "mx-auto max-w-2xl"}`}>
          <AnimatePresence mode="popLayout">
            {shown.map(({ id, title, icon: CategoryIcon, skills }, index) => (
              <motion.div
                layout
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="min-w-0 rounded-3xl border border-white/10 bg-[#111125] p-5 transition-colors hover:border-purple-500/50 sm:p-7"
              >
                <div className="mb-6 flex items-center gap-4 border-b border-white/10 pb-5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-purple-600/20">
                    <CategoryIcon className="text-purple-400" size={22} />
                  </div>
                  <h3 className="text-lg font-bold sm:text-xl">{title}</h3>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {skills.map(([name, Icon, color], i) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07, type: "spring", stiffness: 220 }}
                      whileHover={{ y: -6 }}
                      className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-2 py-5 text-center transition-colors hover:border-purple-500/60 hover:bg-purple-500/10"
                    >
                      <Icon size={32} style={{ color }} className="transition-transform duration-300 group-hover:scale-125" />
                      <span className="text-sm font-medium text-gray-200">{name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-6 sm:p-8">
          <h3 className="mb-6 flex items-center gap-3 text-xl font-bold sm:text-2xl">
            <Layers className="shrink-0 text-purple-400" size={26} />
            Currently Exploring
          </h3>
          <div className="flex flex-wrap gap-3">
            {EXPLORING.map((item, i) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 transition-colors hover:border-purple-500 hover:text-purple-300"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
