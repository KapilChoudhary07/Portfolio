import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, CheckCircle, LoaderCircle, Copy, Check } from "lucide-react";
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

const reveal = (x) => ({
  initial: { opacity: 0, x },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6 },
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
      <div className="pointer-events-none absolute top-40 left-10 h-72 w-72 rounded-full bg-purple-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-10 bottom-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <h2 className="text-5xl font-bold md:text-7xl">
            Let’s <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Have a project idea, opportunity, or just want to say hello? Feel free to send me a message.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div {...reveal(-30)} className="min-w-0">
            <h3 className="mb-4 text-3xl font-bold">Let’s work together!</h3>
            <p className="mb-8 leading-8 text-gray-400">
              I’m always interested in discussing new projects, creative ideas, and opportunities to be part of your vision.
            </p>

            <button type="button" onClick={copyEmail} className="mb-4 flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition-colors hover:border-purple-500">
              <Mail size={24} className="shrink-0 text-purple-400" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-gray-500" aria-live="polite">{copied ? "Copied!" : "Email (tap to copy)"}</span>
                <span className="block font-medium break-all">{EMAIL}</span>
              </span>
              {copied ? <Check size={18} className="shrink-0 text-green-400" /> : <Copy size={18} className="shrink-0 text-gray-400" />}
            </button>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
              <MapPin size={24} className="shrink-0 text-purple-400" />
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium">Indore, Madhya Pradesh, India</p>
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="rounded-xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:bg-purple-600">
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form {...reveal(30)} onSubmit={handleSubmit} className="min-w-0 space-y-5 rounded-3xl border border-white/10 bg-[#111125] p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((t) => (
                <button key={t} type="button" aria-pressed={formData.subject === t} onClick={() => update("subject", t)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${formData.subject === t ? "border-purple-500 bg-purple-600/30 text-white" : "border-white/10 text-gray-400 hover:border-purple-500"}`}>
                  {t}
                </button>
              ))}
            </div>

            {FIELDS.map(({ name, label, ...props }) => (
              <label key={name} className="block">
                <span className="mb-2 block text-gray-300">{label}</span>
                <input {...props} name={name} required value={formData[name]} onChange={(e) => update(name, e.target.value)} className={input} />
              </label>
            ))}

            <label className="block">
              <span className="mb-2 flex justify-between text-gray-300">
                Message <span className="text-sm text-gray-500">{formData.message.length} characters</span>
              </span>
              <textarea name="message" rows="5" required placeholder="Write your message..." value={formData.message} onChange={(e) => update("message", e.target.value)} className={`${input} resize-none`} />
            </label>

            <div aria-live="polite">
              {status === "success" && (
                <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 text-green-400">
                  <CheckCircle size={18} /> Message sent successfully!
                </motion.p>
              )}
              {status === "error" && (
                <p className="text-red-400">Message not sent. Please try again or email me directly.</p>
              )}
            </div>

            <button type="submit" disabled={loading} className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 py-4 font-semibold transition hover:brightness-110 disabled:opacity-60">
              {loading ? (
                <><LoaderCircle className="animate-spin" /> Sending...</>
              ) : (
                <>Send Message <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
