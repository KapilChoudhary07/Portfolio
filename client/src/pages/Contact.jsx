import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Mail, MapPin, CheckCircle, LoaderCircle, Copy, Check, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import API from "../services/api";

const EMAIL = "kapilchoudhary9171@gmail.com";
const EMPTY = { name: "", email: "", subject: "", message: "" };
const TOPICS = ["Internship opportunity", "Project idea", "Just saying hello"];
const FIELDS = [
  { name: "name", label: "Your Name", type: "text", placeholder: "Enter your name", autoComplete: "name" },
  { name: "email", label: "Your Email", type: "email", placeholder: "Enter your email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", placeholder: "Enter subject", autoComplete: "off" },
];
const SOCIALS = [
  { label: "GitHub", href: "https://github.com/KapilChoudhary07", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kapil-choudhary-cs/", icon: FaLinkedin },
];
const input =
  "w-full rounded-xl border border-white/10 bg-[#080816] px-4 py-3.5 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20";
const row = "flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-[#111125] p-4 text-left transition-colors hover:border-purple-500/60";
const iconBox = "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-purple-600/20 text-purple-400";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  const update = (name, value) => {
    setFormData((d) => ({ ...d, [name]: value }));
    setStatus("");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      await API.post("/contacts", formData);
      setStatus("success");
      setFormData(EMPTY);
    } catch (error) {
      console.error("Contact Error:", error);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute top-40 left-10 h-72 w-72 rounded-full bg-purple-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-72 w-72 rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div {...reveal()} className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Let’s <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Have a project idea, opportunity, or just want to say hello? Feel free to send me a message.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div {...reveal()} className="min-w-0 space-y-4 lg:col-span-2">
            <h3 className="text-2xl font-bold sm:text-3xl">Let’s work together!</h3>
            <p className="pb-3 leading-8 text-gray-400">
              I’m always interested in discussing new projects, creative ideas, and opportunities to be part of your vision.
            </p>

            <motion.button type="button" whileHover={{ x: 6 }} onClick={copyEmail} className={row}>
              <span className={iconBox}><Mail size={22} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-gray-500" aria-live="polite">{copied ? "Copied!" : "Email (tap to copy)"}</span>
                <span className="block text-sm font-medium break-all sm:text-base">{EMAIL}</span>
              </span>
              {copied ? <Check size={18} className="shrink-0 text-green-400" /> : <Copy size={18} className="shrink-0 text-gray-400" />}
            </motion.button>

            <motion.div whileHover={{ x: 6 }} className={row}>
              <span className={iconBox}><MapPin size={22} /></span>
              <span>
                <span className="block text-sm text-gray-500">Location</span>
                <span className="block font-medium">Indore, Madhya Pradesh, India</span>
              </span>
            </motion.div>

            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <motion.a key={label} whileHover={{ x: 6 }} href={href} target="_blank" rel="noreferrer" className={row}>
                <span className={iconBox}><Icon size={22} /></span>
                <span className="flex-1 font-medium">{label}</span>
                <ArrowUpRight size={18} className="text-gray-400" />
              </motion.a>
            ))}
          </motion.div>

          <motion.form {...reveal(0.15)} onSubmit={handleSubmit} className="min-w-0 space-y-5 rounded-3xl border border-white/10 bg-[#111125] p-6 sm:p-8 lg:col-span-3">
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <motion.button key={t} type="button" whileTap={{ scale: 0.93 }} aria-pressed={formData.subject === t} onClick={() => update("subject", t)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${formData.subject === t ? "border-purple-500 bg-purple-600/30 text-white" : "border-white/10 text-gray-400 hover:border-purple-500"}`}>
                  {t}
                </motion.button>
              ))}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {FIELDS.map(({ name, label, ...props }) => (
                <label key={name} className={`block ${name === "subject" ? "sm:col-span-2" : ""}`}>
                  <span className="mb-2 block text-sm text-gray-300">{label}</span>
                  <input {...props} name={name} required value={formData[name]} onChange={(e) => update(name, e.target.value)} className={input} />
                </label>
              ))}
            </div>

            <label className="block">
              <span className="mb-2 flex justify-between text-sm text-gray-300">
                Message <span className="text-gray-500">{formData.message.length} characters</span>
              </span>
              <textarea name="message" rows="5" required placeholder="Write your message..." value={formData.message} onChange={(e) => update("message", e.target.value)} className={`${input} resize-none`} />
            </label>

            <div aria-live="polite">
              <AnimatePresence>
                {status === "success" && (
                  <motion.p initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ type: "spring" }} className="flex items-center gap-2 text-green-400">
                    <CheckCircle size={18} /> Message sent successfully!
                  </motion.p>
                )}
              </AnimatePresence>
              {status === "error" && (
                <motion.p animate={{ x: [0, -8, 8, -5, 5, 0] }} className="text-red-400">
                  Message not sent. Please try again or email me directly.
                </motion.p>
              )}
            </div>

            <button type="submit" disabled={loading} className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 py-4 font-semibold transition hover:brightness-110 disabled:opacity-60">
              {loading ? (
                <><LoaderCircle className="animate-spin" /> Sending...</>
              ) : (
                <>Send Message <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></>
              )}
              {/* Success par paper plane ud jata hai */}
              {status === "success" && (
                <motion.span aria-hidden="true" initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: 220, y: -50, opacity: 0 }} transition={{ duration: 1 }} className="absolute">
                  <Send size={24} />
                </motion.span>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
