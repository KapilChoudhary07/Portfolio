import { motion } from "framer-motion";
import { Mail, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const LINKS = [
  { label: "GitHub", href: "https://github.com/KapilChoudhary07", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kapil-choudhary-cs/", icon: FaLinkedin },
  { label: "Email", href: "mailto:kapilchoudhary9171@gmail.com", icon: Mail },
];
const SECTIONS = ["home", "about", "skills", "projects", "contact"];

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const Footer = () => (
  <footer className="relative overflow-hidden bg-[#080816] px-5 pt-14 pb-24 text-gray-400 sm:pb-10">
    {/* Upar chalti hui light wali line */}
    <div className="absolute inset-x-0 top-0 h-px overflow-hidden bg-white/10">
      <motion.div
        animate={{ x: ["-100%", "400%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="h-full w-1/4 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
      />
    </div>

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center"
    >
      <div>
        <p className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent">
          Kapil Choudhary
        </p>
        <p className="mt-2 text-sm">Full Stack Developer from Indore</p>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-7 gap-y-3">
        {SECTIONS.map((id) => (
          <button key={id} type="button" onClick={() => go(id)} className="group relative py-1 text-sm capitalize transition-colors hover:text-white">
            {id}
            <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-transform duration-300 group-hover:scale-x-100" />
          </button>
        ))}
      </nav>

      <div className="flex gap-3">
        {LINKS.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-purple-500 hover:bg-purple-600"
          >
            <Icon size={20} />
          </a>
        ))}
      </div>
    </motion.div>

    <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center gap-2 border-t border-white/10 pt-6 text-sm sm:flex-row sm:justify-between">
      <p>© {new Date().getFullYear()} Kapil Choudhary. All rights reserved.</p>
      <p className="flex items-center gap-1.5">
        Built with <Heart size={14} className="animate-pulse fill-purple-500 text-purple-500" /> using React
      </p>
    </div>
  </footer>
);

export default Footer;
