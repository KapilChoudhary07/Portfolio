// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Eye,
//   FolderKanban,
//   Code2,
//   MessageSquare,
//   TrendingUp,
//   LoaderCircle,
//   BarChart3
// } from "lucide-react";
// import API from "../services/api";

// export default function AdminAnalytics() {
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const response = await API.get("/analytics/stats", {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("adminToken")}`
//           }
//         });

//        setStats(
//   response.data.analytics ||
//   response.data.stats ||
//   response.data
// );
//       } catch (err) {
//         setError(
//           err.response?.data?.message || "Failed to load analytics."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchStats();
//   }, []);

//   const cards = [
//     {
//       title: "Total Visitors",
//       value: stats?.totalVisitors ?? 0,
//       icon: Eye,
//       color: "text-blue-400"
//     },
//     {
//       title: "Total Projects",
//       value: stats?.totalProjects ?? 0,
//       icon: FolderKanban,
//       color: "text-purple-400"
//     },
//     {
//       title: "Total Skills",
//       value: stats?.totalSkills ?? 0,
//       icon: Code2,
//       color: "text-green-400"
//     },
//     {
//       title: "Total Messages",
//       value: stats?.totalMessages ?? 0,
//       icon: MessageSquare,
//       color: "text-yellow-400"
//     },
//     {
//       title: "Today's Visitors",
//       value: stats?.todayVisitors ?? 0,
//       icon: TrendingUp,
//       color: "text-pink-400"
//     },
//     {
//       title: "New Messages",
//       value: stats?.newMessages ?? 0,
//       icon: MessageSquare,
//       color: "text-orange-400"
//     }
//   ];

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-[#080816]">
//         <LoaderCircle className="animate-spin text-purple-500" size={40} />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#080816] px-5 pb-16 pt-28 text-white md:px-10">
//       <div className="mx-auto max-w-7xl">

//         <div className="mb-10">
//           <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
//             Portfolio Administration
//           </p>

//           <h1 className="text-3xl font-bold md:text-4xl">
//             Analytics Overview
//           </h1>

//           <p className="mt-2 text-gray-400">
//             Track your portfolio performance and activity.
//           </p>
//         </div>

//         {error && (
//           <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
//             {error}
//           </div>
//         )}

//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {cards.map((card, index) => {
//             const Icon = card.icon;

//             return (
//               <motion.div
//                 key={card.title}
//                 initial={{ opacity: 0, y: 15 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.08 }}
//                 className="rounded-2xl border border-white/10 bg-[#111126] p-6"
//               >
//                 <div className="mb-5 flex items-center justify-between">
//                   <p className="text-gray-400">{card.title}</p>
//                   <Icon size={25} className={card.color} />
//                 </div>

//                 <h2 className="text-3xl font-bold">
//                   {card.value}
//                 </h2>
//               </motion.div>
//             );
//           })}
//         </div>

//         <div className="mt-10 rounded-2xl border border-white/10 bg-[#111126] p-6">
//           <div className="mb-6 flex items-center gap-3">
//             <BarChart3 className="text-purple-400" size={25} />
//             <h2 className="text-xl font-bold">Popular Pages</h2>
//           </div>

//           {stats?.popularPages?.length > 0 ? (
//             <div className="space-y-4">
//               {stats.popularPages.map((page, index) => (
//                 <div
//                   key={page._id || page.page || index}
//                   className="flex items-center justify-between gap-4 border-b border-white/5 pb-4 last:border-0"
//                 >
//                   <span className="text-gray-300">
//                     {page._id || page.page || "Unknown Page"}
//                   </span>

//                   <span className="rounded-lg bg-purple-500/10 px-3 py-1 text-sm text-purple-400">
//                     {page.views ?? page.count ?? 0} views
//                   </span>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <p className="text-gray-500">
//               No page analytics available yet.
//             </p>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// }

import { useCallback, useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { Eye, FolderKanban, Code2, MessageSquare, Mail, TrendingUp, LoaderCircle, BarChart3, RefreshCw } from "lucide-react";
import API from "../services/api";

const CARDS = [
  { key: "totalVisitors", title: "Total Visitors", icon: Eye, color: "text-blue-400", bg: "bg-blue-500/10" },
  { key: "todayVisitors", title: "Today’s Visitors", icon: TrendingUp, color: "text-pink-400", bg: "bg-pink-500/10" },
  { key: "totalProjects", title: "Total Projects", icon: FolderKanban, color: "text-purple-400", bg: "bg-purple-500/10" },
  { key: "totalSkills", title: "Total Skills", icon: Code2, color: "text-green-400", bg: "bg-green-500/10" },
  { key: "totalMessages", title: "Total Messages", icon: MessageSquare, color: "text-yellow-400", bg: "bg-yellow-500/10" },
  { key: "newMessages", title: "New Messages", icon: Mail, color: "text-orange-400", bg: "bg-orange-500/10" },
];

// Number 0 se upar tak ginta hai
const CountUp = ({ value }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const controls = animate(0, Number(value) || 0, {
      duration: 1,
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [value]);
  return shown.toLocaleString("en-IN");
};

export default function AdminAnalytics() {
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
      setError(err.response?.data?.message || "Failed to load analytics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading && !stats) {
    return (
      <div role="status" aria-label="Loading analytics" className="flex min-h-screen items-center justify-center bg-[#080816]">
        <LoaderCircle className="animate-spin text-purple-500" size={40} />
      </div>
    );
  }

  const pages = stats?.popularPages || [];
  const views = (p) => p.views ?? p.count ?? 0;
  const max = Math.max(1, ...pages.map(views));

  return (
    <div className="min-h-screen bg-[#080816] px-5 pt-28 pb-16 text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold md:text-5xl">
              Analytics <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Overview</span>
            </h1>
            <p className="mt-3 text-gray-400">Track your portfolio performance and activity.</p>
          </div>
          <button type="button" onClick={fetchStats} disabled={loading} className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3 text-sm font-semibold transition hover:brightness-110 disabled:opacity-60">
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-5">
          {CARDS.map(({ key, title, icon: Icon, color, bg }, index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="min-w-0 rounded-2xl border border-white/10 bg-[#111126] p-4 transition-colors hover:border-purple-500/50 sm:p-6"
            >
              <div className={`mb-4 grid h-12 w-12 place-items-center rounded-xl ${bg}`}>
                <Icon size={24} className={color} />
              </div>
              <p className="text-sm text-gray-400 sm:text-base">{title}</p>
              <p className="mt-2 text-3xl font-bold break-words">
                {stats ? <CountUp value={stats[key]} /> : "—"}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#111126] p-5 sm:p-6">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-bold">
            <BarChart3 className="text-purple-400" size={25} /> Popular Pages
          </h2>

          {pages.length > 0 ? (
            <div className="space-y-5">
              {pages.map((page, index) => (
                <div key={page._id || page.page || index}>
                  <div className="mb-2 flex justify-between gap-4 text-sm">
                    <span className="min-w-0 break-all text-gray-300">{page._id || page.page || "Unknown Page"}</span>
                    <span className="shrink-0 text-purple-400">{views(page)} views</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(views(page) / max) * 100}%` }}
                      transition={{ duration: 0.9, delay: index * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-purple-600 to-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No page analytics available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
