import React from "react";
import { Command } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-10 mt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 text-xs font-bold text-white">
            PP
          </span>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Copyright &copy; {new Date().getFullYear()} Designed &amp; built by{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              Prabhat Poddar
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden md:inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Press <Command className="h-3 w-3" />K to navigate
          </span>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/prabhatpoddar"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-sky-500/50 hover:text-sky-500 transition-colors"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/prabhat-poddar-b98bab22b/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-sky-500/50 hover:text-sky-500 transition-colors"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com/Prabhat71242001"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-sky-500/50 hover:text-sky-500 transition-colors"
            >
              <FaXTwitter className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
