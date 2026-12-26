import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Database, Server, Wrench, Layers } from "lucide-react";
import { FaJava, FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiMongodb, SiExpress, SiTailwindcss, SiMysql, SiPostman, SiVite } from "react-icons/si";

const CATEGORIES = [
  { id: "frontend", tab: "Frontend", title: "Frontend Development", icon: Code2, skills: [
    ["HTML5", FaHtml5, 90], ["CSS3", FaCss3Alt, 85], ["JavaScript", FaJs, 85],
    ["React.js", FaReact, 85], ["Tailwind CSS", SiTailwindcss, 80],
  ] },
  { id: "backend", tab: "Backend", title: "Backend Development", icon: Server, skills: [
    ["Java", FaJava, 80],  ["Node.js", FaNodeJs, 85], ["Express.js", SiExpress, 80],
  ] },
  { id: "database", tab: "Database", title: "Database", icon: Database, skills: [
    ["MongoDB", SiMongodb, 85], ["MySQL", SiMysql, 75],
  ] },
  { id: "tools", tab: "Tools", title: "Tools & Technologies", icon: Wrench, skills: [
    ["Git", FaGitAlt, 85], ["GitHub", FaGithub, 90], ["Postman", SiPostman, 80], ["Vite", SiVite, 80],
  ] },
];

const EXPLORING = [
  "Generative AI", "LLM Integration", "REST APIs",
  "JWT Authentication", "Microservices", "AI Application Development",
];

const TABS = [{ id: "all", tab: "All" }, ...CATEGORIES];

const Skills = () => {
  const [active, setActive] = useState("all");
  const shown = CATEGORIES.filter((c) => active === "all" || c.id === active);

  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute top-40 left-10 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-5xl font-bold md:text-7xl">
            My <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Technologies and tools I use to build modern, scalable and user-friendly applications.
          </p>
        </div>

        <div className="mt-8 mb-10 flex flex-wrap justify-center gap-2">
          {TABS.map(({ id, tab }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              onClick={() => setActive(id)}
              className={`relative rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium transition-colors ${active === id ? "text-white" : "text-gray-400 hover:text-white"}`}
            >
              {active === id && (
                <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-500" />
              )}
              <span className="relative">{tab}</span>
            </button>
          ))}
        </div>

        <div className={`grid gap-6 ${active === "all" ? "md:grid-cols-2" : "mx-auto max-w-2xl"}`}>
          {shown.map(({ id, title, icon: CategoryIcon, skills }, index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="min-w-0 rounded-3xl border border-white/10 bg-[#111125] p-6 transition-colors hover:border-purple-500/50 sm:p-8"
            >
              <div className="mb-7 flex items-center gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-purple-600/20">
                  <CategoryIcon className="text-purple-400" size={25} />
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
              </div>

              <div className="space-y-6">
                {skills.map(([name, SkillIcon, level]) => (
                  <div key={name} className="group">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="flex items-center gap-3 font-medium text-gray-200">
                        <SkillIcon size={22} className="text-purple-400 transition-transform group-hover:scale-125" />
                        {name}
                      </span>
                      <span className="text-sm text-purple-300">{level}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-purple-600 to-blue-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-gradient-to-r from-purple-600/10 to-blue-600/10 p-6 sm:p-8">
          <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold">
            <Layers className="shrink-0 text-purple-400" size={28} />
            Currently Exploring
          </h3>
          <div className="flex flex-wrap gap-3">
            {EXPLORING.map((item) => (
              <motion.span
                key={item}
                whileHover={{ y: -4 }}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-gray-300 transition-colors hover:border-purple-500 hover:text-purple-300"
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
