import { Mail, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const LINKS = [
  { label: "GitHub", href: "https://github.com/KapilChoudhary07", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kapil-choudhary-cs/", icon: FaLinkedin },
  { label: "Email", href: "mailto:kapilchoudhary9171@gmail.com", icon: Mail },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#080816] px-5 py-10 text-gray-400">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-2xl font-bold text-transparent">
            Kapil Choudhary
          </p>
          <p className="mt-1 text-sm">Full Stack Developer from Indore</p>
        </div>

        <div className="flex gap-3">
          {LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-purple-500 hover:bg-purple-600 hover:text-white"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center gap-2 border-t border-white/10 pt-6 text-sm sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Kapil Choudhary. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Built with <Heart size={14} className="animate-pulse fill-purple-500 text-purple-500" /> using React
        </p>
      </div>
    </footer>
  );
};

export default Footer;
