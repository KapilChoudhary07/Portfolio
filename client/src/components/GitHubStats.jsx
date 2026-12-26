import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaUsers, FaCodeBranch } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

const GitHubStats = () => {
  const [github, setGithub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        const response = await fetch(
          "https://api.github.com/users/KapilChoudhary07"
        );

        if (!response.ok) {
          throw new Error("GitHub API request failed");
        }

        const data = await response.json();
        setGithub(data);
      } catch (error) {
        console.error("GitHub Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHub();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-400">
        Loading GitHub Profile...
      </div>
    );
  }

  if (!github) return null;

  const stats = [
    {
      label: "Public Repositories",
      value: github.public_repos,
      icon: FaCodeBranch
    },
    {
      label: "Followers",
      value: github.followers,
      icon: FaUsers
    },
    {
      label: "Following",
      value: github.following,
      icon: FaUsers
    }
  ];

  return (
    <section className="relative px-6 py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-purple-400 uppercase tracking-widest text-sm mb-3">
            Open Source
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            My GitHub <span className="text-purple-400">Activity</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Exploring, building and contributing to software projects.
          </p>
        </motion.div>

        <div className="bg-[#111125] border border-white/10 rounded-3xl p-8 md:p-12">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <img
              src={github.avatar_url}
              alt="GitHub Profile"
              className="w-28 h-28 rounded-full border-4 border-purple-500/40"
            />

            <div className="text-center md:text-left flex-1">

              <h3 className="text-2xl font-bold">
                {github.name || github.login}
              </h3>

              <p className="text-gray-400 mt-2">
                {github.bio || "Full Stack Developer"}
              </p>

              <a
                href={github.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-5 text-purple-400 hover:text-purple-300"
              >
                <FaGithub size={20} />
                Visit GitHub Profile
                <ExternalLink size={16} />
              </a>

            </div>

          </div>

          <div className="grid sm:grid-cols-3 gap-5 mt-12">

            {stats.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
                >
                  <Icon className="mx-auto text-purple-400 mb-4" size={28} />

                  <h3 className="text-3xl font-bold">
                    {item.value}
                  </h3>

                  <p className="text-gray-400 mt-2 text-sm">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default GitHubStats;