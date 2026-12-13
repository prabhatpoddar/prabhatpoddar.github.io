import React from "react";
import { motion } from "motion/react";
import { GitHubCalendar } from "react-github-calendar";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ThemeContext } from "../../Context/theme";

export const Github = () => {
  const [{ themename }] = React.useContext(ThemeContext);

  return (
    <section className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Consistency
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl">
            Days I <span className="gradient-text">Code</span>
          </h2>
        </div>

        <div className="glass-card rounded-3xl p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/5 dark:bg-white/10 text-slate-800 dark:text-white">
                <FaGithub className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                  GitHub Contribution Activity
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  @prabhatpoddar
                </p>
              </div>
            </div>

            <a
              href="https://github.com/prabhatpoddar"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-3.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-sky-500/50 hover:text-sky-500 transition-colors"
            >
              View Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto pb-2 flex justify-start sm:justify-center">
            <GitHubCalendar
              username="prabhatpoddar"
              blockSize={13}
              blockMargin={5}
              fontSize={13}
              colorScheme={themename === "dark" ? "dark" : "light"}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
