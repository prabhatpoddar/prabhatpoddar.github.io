import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  GitFork,
  Star,
  BookMarked,
  Users,
  ExternalLink,
  Code2,
} from "lucide-react";
import { SiLeetcode, SiHackerrank } from "react-icons/si";

export const State = () => {
  const [stats, setStats] = useState({
    repos: null,
    followers: null,
    stars: null,
    forks: null,
    languages: [],
  });

  useEffect(() => {
    let active = true;
    const loadGitHubStats = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/prabhatpoddar"),
          fetch(
            "https://api.github.com/users/prabhatpoddar/repos?per_page=100&sort=updated"
          ),
        ]);
        if (!userRes.ok || !reposRes.ok) return;
        const user = await userRes.json();
        const repos = await reposRes.json();
        if (!active || !Array.isArray(repos)) return;

        let totalStars = 0;
        let totalForks = 0;
        const langCount = {};
        repos.forEach((repo) => {
          totalStars += repo.stargazers_count || 0;
          totalForks += repo.forks_count || 0;
          if (repo.language) {
            langCount[repo.language] = (langCount[repo.language] || 0) + 1;
          }
        });

        const totalLangRepos = Object.values(langCount).reduce(
          (a, b) => a + b,
          0
        );
        const topLangs = Object.entries(langCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count]) => ({
            name,
            pct: Math.round((count / Math.max(totalLangRepos, 1)) * 100),
          }));

        setStats({
          repos: user.public_repos ?? repos.length,
          followers: user.followers ?? 0,
          stars: totalStars,
          forks: totalForks,
          languages: topLangs,
        });
      } catch {
        // Keep graceful fallback
      }
    };

    loadGitHubStats();
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    {
      label: "Public Repositories",
      value: stats.repos !== null ? stats.repos : "50+",
      icon: BookMarked,
      accent: "text-sky-500",
    },
    {
      label: "Total Stars",
      value: stats.stars !== null ? stats.stars : "25+",
      icon: Star,
      accent: "text-amber-500",
    },
    {
      label: "Total Forks",
      value: stats.forks !== null ? stats.forks : "10+",
      icon: GitFork,
      accent: "text-indigo-500",
    },
    {
      label: "GitHub Followers",
      value: stats.followers !== null ? stats.followers : "15+",
      icon: Users,
      accent: "text-emerald-500",
    },
  ];

  const langColors = [
    "bg-sky-500",
    "bg-indigo-500",
    "bg-emerald-500",
    "bg-amber-500",
    "bg-purple-500",
  ];

  return (
    <section className="pb-16 sm:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 4 Live Metric Cards */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {cards.map(({ label, value, icon: Icon, accent }) => (
              <div
                key={label}
                className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-3 hover:border-sky-500/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {label}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/5 dark:bg-white/5">
                    <Icon className={`h-4 w-4 ${accent}`} />
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                  {value}
                </div>
              </div>
            ))}
          </div>

          {/* Languages & Coding Profiles Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-sky-500" />
                  Top Repository Languages
                </h3>
              </div>

              {stats.languages.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    {stats.languages.map((lang, idx) => (
                      <div
                        key={lang.name}
                        style={{ width: `${Math.max(lang.pct, 6)}%` }}
                        className={langColors[idx % langColors.length]}
                        title={`${lang.name}: ${lang.pct}%`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {stats.languages.map((lang, idx) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-300"
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            langColors[idx % langColors.length]
                          }`}
                        />
                        {lang.name} ({lang.pct}%)
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {["JavaScript", "Python", "TypeScript", "HTML", "CSS"].map(
                    (lang) => (
                      <span
                        key={lang}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-1 text-xs font-mono text-slate-700 dark:text-slate-300"
                      >
                        {lang}
                      </span>
                    )
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
              <p className="mb-2.5 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Problem Solving Profiles
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://leetcode.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-amber-500/50 transition-colors"
                >
                  <SiLeetcode className="h-4 w-4 text-amber-500" />
                  LeetCode
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>
                <a
                  href="https://www.hackerrank.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors"
                >
                  <SiHackerrank className="h-4 w-4 text-emerald-500" />
                  HackerRank
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
