// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X, Code2 } from "lucide-react";

// const navLinks = [
//   { name: "Home", id: "home" },
//   { name: "About", id: "about" },
//   { name: "Skills", id: "skills" },
//   { name: "Projects", id: "projects" },
//   { name: "Contact", id: "contact" },
// ];

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [active, setActive] = useState("home");
//   const [scrolled, setScrolled] = useState(false);

//   // Scroll ke hisab se active section
//   useEffect(() => {
//     const onScroll = () => {
//       setScrolled(window.scrollY > 30);
//       let current = "home";
//       navLinks.forEach(({ id }) => {
//         const el = document.getElementById(id);
//         if (el && el.getBoundingClientRect().top <= 150) current = id;
//       });
//       const atBottom =
//         window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
//       setActive(atBottom && window.scrollY > 0 ? "contact" : current);
//     };
//     const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
//     onScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     window.addEventListener("keydown", onKey);
//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       window.removeEventListener("keydown", onKey);
//     };
//   }, []);

//   const go = (id) => {
//     setMenuOpen(false);
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
//   };

//   return (
//     <header
//       className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
//         scrolled || menuOpen
//           ? "border-white/10 bg-[#080816]/95 backdrop-blur-xl"
//           : "border-transparent bg-transparent"
//       }`}
//     >
//       <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
//         <button type="button" onClick={() => go("home")} className="flex items-center gap-2">
//           <Code2 size={26} className="text-purple-400" />
//           <span className="text-xl font-bold text-white">
//             Kapil<span className="text-purple-400">.</span>
//           </span>
//         </button>

//         <div className="hidden items-center gap-8 md:flex">
//           {navLinks.map((link) => (
//             <button
//               key={link.id}
//               type="button"
//               onClick={() => go(link.id)}
//               aria-current={active === link.id ? "true" : undefined}
//               className={`relative py-2 text-sm font-medium transition-colors ${
//                 active === link.id ? "text-white" : "text-gray-400 hover:text-white"
//               }`}
//             >
//               {link.name}
//               {active === link.id && (
//                 <motion.span
//                   layoutId="nav-line"
//                   className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-400"
//                 />
//               )}
//             </button>
//           ))}
//           <button
//             type="button"
//             onClick={() => go("contact")}
//             className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-500"
//           >
//             Hire Me
//           </button>
//         </div>

//         <button
//           type="button"
//           onClick={() => setMenuOpen((o) => !o)}
//           aria-label={menuOpen ? "Close menu" : "Open menu"}
//           aria-expanded={menuOpen}
//           className="grid h-10 w-10 place-items-center text-white md:hidden"
//         >
//           {menuOpen ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </nav>

//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             className="overflow-hidden border-t border-white/10 md:hidden"
//           >
//             <div className="flex flex-col gap-1 px-5 py-4">
//             {navLinks.map((link, i) => (
//               <motion.button
//                 key={link.id}
//                 type="button"
//                 initial={{ opacity: 0, x: -20 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ delay: i * 0.05 }}
//                 onClick={() => go(link.id)}
//                 className={`rounded-lg px-4 py-3 text-left ${
//                   active === link.id ? "bg-purple-600 text-white" : "text-gray-300"
//                 }`}
//               >
//                 {link.name}
//               </motion.button>
//             ))}
//             <button
//               type="button"
//               onClick={() => go("contact")}
//               className="mt-2 rounded-lg bg-purple-600 py-3 font-semibold text-white"
//             >
//               Hire Me
//             </button>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// };

// export default Navbar;


import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Code2, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const EASE = [0.22, 1, 0.36, 1];
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400";
const gradient = "bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  // Active section + glass state, measured at most once per frame.
  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 30);

      let current = "home";
      navLinks.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) current = id;
      });
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
      setActive(atBottom && window.scrollY > 0 ? "contact" : current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // While the mobile menu is open: close on Escape, outside tap, or when the screen gets wide.
  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = (e) => e.matches && setMenuOpen(false);

    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen]);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const solid = scrolled || menuOpen;

  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-300 sm:px-5 ${
        solid ? "pt-3" : "pt-1"
      }`}
    >
      {/* Floating glass bar: transparent at the top of the page, frosted once you scroll */}
      <div
        className={`mx-auto max-w-6xl overflow-hidden rounded-2xl border transition-all duration-300 ${
          solid
            ? "border-white/10 bg-[#080816]/75 shadow-lg shadow-black/30 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Main" className="flex h-14 items-center justify-between gap-4 px-3 sm:h-16 sm:px-5">
          {/* Logo */}
          <button
            type="button"
            onClick={() => go("home")}
            aria-label="Kapil, back to top"
            className={`group flex shrink-0 items-center gap-2 rounded-lg ${focus}`}
          >
            <span className={`grid h-9 w-9 place-items-center rounded-xl text-white shadow-md shadow-violet-600/30 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105 ${gradient}`}>
              <Code2 size={20} />
            </span>
            <span className="text-xl font-bold tracking-tight text-white">
              Kapil<span className="bg-gradient-to-b from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">.</span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const current = active === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  aria-current={current ? "true" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${focus} ${
                    current ? "text-white" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {current && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-white/10 bg-white/10"
                    />
                  )}
                  <span className="relative">{link.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => go("contact")}
              className={`group hidden items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold text-white shadow-md shadow-violet-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-violet-600/40 active:scale-[0.97] md:flex ${gradient} ${focus}`}
            >
              Hire Me
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden ${focus}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="grid place-items-center"
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="overflow-hidden border-t border-white/10 md:hidden"
            >
              <div className="flex max-h-[calc(100svh-6rem)] flex-col gap-1 overflow-y-auto p-3">
                {navLinks.map((link, i) => {
                  const current = active === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04, duration: 0.3, ease: EASE }}
                      onClick={() => go(link.id)}
                      aria-current={current ? "true" : undefined}
                      className={`flex min-h-12 items-center gap-3 rounded-xl px-4 text-left font-medium transition-colors ${focus} ${
                        current ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span
                        className={`h-5 w-1 shrink-0 rounded-full transition-opacity ${
                          current ? "bg-gradient-to-b from-fuchsia-400 to-cyan-400 opacity-100" : "opacity-0"
                        }`}
                      />
                      {link.name}
                    </motion.button>
                  );
                })}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + navLinks.length * 0.04, duration: 0.3, ease: EASE }}
                  onClick={() => go("contact")}
                  className={`mt-2 flex min-h-12 items-center justify-center gap-1.5 rounded-xl font-semibold text-white shadow-md shadow-violet-600/30 active:scale-[0.98] ${gradient} ${focus}`}
                >
                  Hire Me <ArrowUpRight size={16} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;