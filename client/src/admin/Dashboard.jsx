import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FolderKanban, Code2, MessageSquare, Users, TrendingUp, ArrowRight, RefreshCw } from "lucide-react";
import API from "../services/api";

const ACTIONS = [
  { title: "Manage Projects", text: "Add or edit your work", icon: FolderKanban, path: "/admin/projects" },
  { title: "Manage Skills", text: "Keep your skills updated", icon: Code2, path: "/admin/skills" },
  { title: "Read Messages", text: "Reply to new contacts", icon: MessageSquare, path: "/admin/messages" },
  { title: "View Analytics", text: "See visitors and pages", icon: TrendingUp, path: "/admin/analytics" },
];

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  return h < 17 ? "Good afternoon" : "Good evening";
};

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await API.get("/analytics/stats", {
        headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
      });
      setStats(response.data.analytics || response.data.stats || response.data);
    } catch (err) {
      console.error("Dashboard Stats Error:", err);
      setError("Stats could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const cards = [
    { title: "Total Projects", value: stats?.totalProjects ?? stats?.projects, icon: FolderKanban, style: "bg-purple-500/10 text-purple-400" },
    { title: "Total Skills", value: stats?.totalSkills ?? stats?.skills, icon: Code2, style: "bg-green-500/10 text-green-400" },
    { title: "Total Messages", value: stats?.totalMessages ?? stats?.messages, icon: MessageSquare, style: "bg-yellow-500/10 text-yellow-400" },
    { title: "Total Visitors", value: stats?.totalViews ?? stats?.totalVisitors ?? stats?.visitors, icon: Users, style: "bg-blue-500/10 text-blue-400" },
  ];

  return (
    <div className="min-h-screen text-white">
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-purple-400">{greeting()}, welcome back!</p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Dashboard <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Overview</span>
          </h1>
          <p className="mt-2 text-gray-400">Manage your portfolio from one place.</p>
        </div>
        <button type="button" onClick={fetchStats} disabled={loading} className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm transition-colors hover:border-purple-500 disabled:opacity-60">
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {error && (
        <div role="alert" className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">{error}</div>
      )}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-6">
        {cards.map(({ title, value, icon: Icon, style }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -5 }}
            className="min-w-0 rounded-2xl border border-white/10 bg-[#111125] p-4 transition-colors hover:border-purple-500/50 sm:p-6"
          >
            <div className={`grid h-12 w-12 place-items-center rounded-xl ${style}`}>
              <Icon size={25} />
            </div>
            <p className="mt-5 text-sm text-gray-400 sm:text-base">{title}</p>
            {loading && !stats ? (
              <div className="mt-2 h-9 w-16 animate-pulse rounded-lg bg-white/10" />
            ) : (
              <p className="mt-2 text-3xl font-bold break-words">{value ?? (stats ? 0 : "—")}</p>
            )}
          </motion.div>
        ))}
      </div>

      <h2 className="mt-10 mb-4 text-xl font-bold">Quick actions</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {ACTIONS.map(({ title, text, icon: Icon, path }) => (
          <Link key={path} to={path} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-purple-600/15 to-blue-600/15 p-5 transition-colors hover:border-purple-500">
            <Icon size={26} className="shrink-0 text-purple-400" />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{title}</span>
              <span className="block text-sm text-gray-400">{text}</span>
            </span>
            <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
