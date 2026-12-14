import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Code2, Copy, Layers, Terminal } from "lucide-react";
import { FaJava, FaReact } from "react-icons/fa";
import {
  SiAndroid,
  SiApple,
  SiBitbucket,
  SiChakraui,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGitlab,
  SiGradle,
  SiHomebrew,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNginx,
  SiNodedotjs,
  SiRedis,
  SiRedux,
  SiSwift,
} from "react-icons/si";
import { DiCss3 } from "react-icons/di";

const PROJECTS = [
  {
    id: "serverctl-mac",
    title: "ServerCTL (macServer) — Native macOS SSH Workstation",
    category: "opensource",
    categoryLabel: "Open Source · macOS",
    image: "/serverctl-mac.svg",
    alt: "ServerCTL macOS native SSH workstation",
    description:
      "Agentless native macOS server management app built with SwiftUI over /usr/bin/ssh ControlMaster sockets. Includes live CPU/RAM/disk telemetry, file browser, PM2 & Docker controls, MongoDB/Valkey/Redis browsers, Nginx editor, SSH tunnels, and interactive terminal.",
    installCommand: "brew install --cask prabhatpoddar/tap/serverctl",
    liveUrl: "https://serverctl-website.vercel.app/",
    codeUrl: "https://github.com/prabhatpoddar/macServer",
    stack: [
      { name: "SwiftUI", Icon: SiSwift },
      { name: "macOS", Icon: SiApple },
      { name: "Docker", Icon: SiDocker },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "Valkey / Redis", Icon: SiRedis },
      { name: "Nginx", Icon: SiNginx },
      { name: "Homebrew", Icon: SiHomebrew },
    ],
  },
  {
    id: "serverctl-android",
    title: "ServerCTL for Android (serverAndroid) — Mobile SSH Console",
    category: "opensource",
    categoryLabel: "Open Source · Android",
    image: "/serverctl-android.svg",
    alt: "ServerCTL Android native SSH console",
    description:
      "Android companion app for ServerCTL (com.spacetotech.serverctl) combining a WebView UI with a native JSch SSH bridge (AndroidSSH) for mobile server telemetry, service management, remote files, and SSH terminal access without server agents.",
    liveUrl: "https://serverctl-website.vercel.app/",
    codeUrl: "https://github.com/prabhatpoddar/serverAndroid",
    stack: [
      { name: "Android", Icon: SiAndroid },
      { name: "Java (JSch)", Icon: FaJava },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "HTML5", Icon: SiHtml5 },
      { name: "CSS3", Icon: DiCss3 },
      { name: "Gradle", Icon: SiGradle },
    ],
  },
  {
    id: "gitswitch",
    title: "GitSwitcher (gitSwitch) — macOS Menu Bar Git Switcher",
    category: "opensource",
    categoryLabel: "Open Source · macOS",
    image: "/gitswitch.svg",
    alt: "GitSwitcher native macOS menu bar Git profile switcher",
    description:
      "Lightweight native macOS menu bar app built with Swift 6 and SwiftUI for one-click verified switching across Git config, GitHub CLI (gh), GitLab (glab), Bitbucket, and macOS Keychain HTTPS credentials with browser OAuth sign-in.",
    liveUrl: "https://gitswitch.vercel.app/",
    codeUrl: "https://github.com/prabhatpoddar/gitSwitch",
    stack: [
      { name: "Swift 6", Icon: SiSwift },
      { name: "macOS", Icon: SiApple },
      { name: "Git", Icon: SiGit },
      { name: "GitHub CLI", Icon: SiGithub },
      { name: "GitLab CLI", Icon: SiGitlab },
      { name: "Bitbucket", Icon: SiBitbucket },
    ],
  },
  {
    id: "shop24",
    title: "Shop24 — Myntra E-Commerce Platform",
    category: "fullstack",
    categoryLabel: "Full-Stack MERN",
    image: "/myntra1.jpg",
    alt: "Shop24 Myntra e-commerce platform",
    description:
      "Full-featured e-commerce platform featuring multi-criteria search & filtering, wishlist, shopping cart, JWT/Bcrypt authentication, payment flow, and a full-stack admin panel.",
    liveUrl: "https://shop24-prabhatpoddar.vercel.app/",
    codeUrl: "https://github.com/prabhatpoddar/shop24",
    stack: [
      { name: "React", Icon: FaReact },
      { name: "Redux", Icon: SiRedux },
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express", Icon: SiExpress },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "Chakra UI", Icon: SiChakraui },
    ],
  },
  {
    id: "tasty-treat",
    title: "Tasty Treat — Zomato Food Ordering",
    category: "frontend",
    categoryLabel: "React & Redux",
    image: "/zomato.webp",
    alt: "Tasty Treat Zomato food ordering app",
    description:
      "Responsive food-ordering web application built with React and Redux. Includes restaurant discovery, interactive menus, cart state management, and backend API integration.",
    liveUrl: "https://resturent-alpha.vercel.app/home",
    codeUrl: "https://github.com/prabhatpoddar/Resturent-App",
    stack: [
      { name: "React", Icon: FaReact },
      { name: "Redux", Icon: SiRedux },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "Chakra UI", Icon: SiChakraui },
    ],
  },
  {
    id: "ayoa",
    title: "Ayoa — Collaborative Productivity Suite",
    category: "frontend",
    categoryLabel: "Frontend UI",
    image: "/ayoy1.png",
    alt: "Ayoa productivity workspace clone",
    description:
      "Collaborative productivity workspace inspired by Ayoa featuring mind maps, task boards, and clean interactive project-management workflows.",
    liveUrl: "https://tiny-rugelach-e3e0ee.netlify.app/",
    codeUrl: "https://github.com/Srahul2244/grouchy-dinner-9447",
    stack: [
      { name: "HTML5", Icon: SiHtml5 },
      { name: "CSS3", Icon: DiCss3 },
      { name: "JavaScript", Icon: SiJavascript },
    ],
  },
  {
    id: "ketto",
    title: "Ketto — Crowdfunding Platform",
    category: "frontend",
    categoryLabel: "Frontend UI",
    image: "https://i.ytimg.com/vi/4uu-mKoFR6w/maxresdefault.jpg",
    alt: "Ketto crowdfunding platform clone",
    description:
      "Crowdfunding web application enabling users to launch fundraising campaigns, explore active causes, track progress, and complete donations smoothly.",
    liveUrl: "https://musical-jalebi-5be9ac.netlify.app/",
    codeUrl: "https://github.com/prabhatpoddar/ketto-clone",
    stack: [
      { name: "HTML5", Icon: SiHtml5 },
      { name: "CSS3", Icon: DiCss3 },
      { name: "JavaScript", Icon: SiJavascript },
    ],
  },
];

const PROJECT_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "opensource", label: "My Open Source Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend" },
];

export const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyCommand = async (id, command) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Featured Work
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Open-source macOS &amp; Android developer tools alongside live
            full-stack and frontend builds.
          </p>

          {/* Filter Pills */}
          <div className="mt-6 inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-1 backdrop-blur-md">
            {PROJECT_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-xl px-4 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group glass-card rounded-3xl overflow-hidden flex flex-col hover:border-sky-500/45 transition-all"
              >
                {/* Preview Image */}
                <div className="relative aspect-video overflow-hidden bg-slate-200 dark:bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/65 px-3 py-1 text-[11px] font-mono text-white backdrop-blur-md">
                    <Layers className="h-3 w-3 text-sky-400" />
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map(({ name, Icon }) => (
                        <span
                          key={name}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-2.5 py-1 text-xs font-mono text-slate-700 dark:text-slate-300"
                        >
                          <Icon className="h-3.5 w-3.5 text-sky-500" />
                          {name}
                        </span>
                      ))}
                    </div>

                    {/* Optional Install Command */}
                    {project.installCommand && (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950/75 px-3 py-2 text-[11px] sm:text-xs font-mono text-slate-700 dark:text-slate-300">
                        <div className="flex items-center gap-2 min-w-0">
                          <Terminal className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                          <code className="truncate select-all">
                            {project.installCommand}
                          </code>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyCommand(project.id, project.installCommand)
                          }
                          aria-label={`Copy install command for ${project.title}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900 px-2 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-sky-500/50 hover:text-sky-600 dark:hover:text-sky-400 transition-colors cursor-pointer"
                        >
                          {copiedId === project.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Action Links */}
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-200/70 dark:border-slate-800/70">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:brightness-110 transition-all"
                      >
                        See Live
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={project.codeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-sky-500/60 transition-colors"
                      >
                        <Code2 className="h-4 w-4 text-sky-500" />
                        View Code
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};
