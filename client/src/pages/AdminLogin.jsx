import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LockKeyhole, Mail, Eye, EyeOff, LoaderCircle, ShieldCheck } from "lucide-react";
import API from "../services/api";

const input =
  "w-full rounded-xl border border-white/10 bg-[#080816] py-4 pl-12 outline-none transition focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20";
const icon = "pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-500";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [capsOn, setCapsOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const checkCaps = (e) => setCapsOn(e.getModifierState?.("CapsLock") ?? false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await API.post("/auth/login", formData);
      const token = response.data.token;
      if (!token) throw new Error("Login token not received.");
      localStorage.setItem("adminToken", token);
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-28 pb-16">
      {[0, 1].map((i) => (
        <motion.div
          key={i}
          animate={{ x: [0, i ? -100 : 100, 0], y: [0, 60, 0] }}
          transition={{ duration: 9 + i * 3, repeat: Infinity }}
          className={`pointer-events-none absolute h-80 w-80 rounded-full blur-[120px] ${i ? "right-0 bottom-10 bg-blue-600/30" : "top-20 left-0 bg-purple-600/30"}`}
        />
      ))}

      {/* Ghoomta border */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white/10 p-[2px] shadow-2xl shadow-black/50"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          style={{ x: "-50%", y: "-50%", background: "conic-gradient(transparent 0 65%, #a855f7 80%, #3b82f6 92%, transparent)" }}
          className="absolute top-1/2 left-1/2 aspect-square w-[250%]"
        />

        <div className="relative rounded-[22px] bg-[#111125] p-6 sm:p-10">
          <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-purple-500/15">
            <ShieldCheck size={35} className="text-purple-400" />
          </div>

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold">
              Admin <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Login</span>
            </h1>
            <p className="mt-3 text-sm text-gray-400">Sign in to access your portfolio dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block text-sm text-gray-300">
              <span className="mb-2 block">Email Address</span>
              <span className="relative block">
                <Mail size={19} className={icon} />
                <input type="email" name="email" autoComplete="username" value={formData.email} onChange={handleChange} required placeholder="Enter admin email" className={`${input} pr-4 text-base`} />
              </span>
            </label>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm text-gray-300">Password</label>
              <div className="relative">
                <LockKeyhole size={19} className={icon} />
                <input id="password" type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" value={formData.password} onChange={handleChange} onKeyUp={checkCaps} onBlur={() => setCapsOn(false)} required placeholder="Enter admin password" className={`${input} pr-14`} />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-2.5 text-gray-500 hover:text-white">
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
              {capsOn && <p className="mt-2 text-sm text-yellow-400">Caps Lock is on</p>}
            </div>

            {error && (
              <motion.p role="alert" animate={{ x: [0, -10, 10, -6, 6, 0] }} transition={{ duration: 0.4 }} className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </motion.p>
            )}

            <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 py-4 font-semibold transition hover:brightness-110 disabled:opacity-60">
              {loading ? (
                <><LoaderCircle size={20} className="animate-spin" /> Signing In...</>
              ) : (
                <>Login to Dashboard <LockKeyhole size={18} /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-500">Protected admin area of Kapil’s portfolio</p>
        </div>
      </motion.div>
    </section>
  );
};

export default AdminLogin;
