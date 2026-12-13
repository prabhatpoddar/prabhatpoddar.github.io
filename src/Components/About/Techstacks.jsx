import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, Sparkles, Layers } from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaAws,
  FaRobot,
  FaNetworkWired,
} from "react-icons/fa";
import {
  SiPython,
  SiJavascript,
  SiLangchain,
  SiExpress,
  SiNestjs,
  SiSocketdotio,
  SiRedux,
  SiNextdotjs,
  SiStreamlit,
  SiHtml5,
  SiTailwindcss,
  SiChakraui,
  SiRedis,
  SiDocker,
  SiKubernetes,
  SiGit,
  SiPostman,
} from "react-icons/si";
import { DiCss3, DiMongodb } from "react-icons/di";
import { VscGithub, VscAzure } from "react-icons/vsc";
import {
  TbApi,
  TbBrain,
  TbSearch,
  TbAutomation,
  TbPlugConnected,
  TbTopologyStar3,
} from "react-icons/tb";
import { MdAutoAwesome } from "react-icons/md";
import { BsDatabase } from "react-icons/bs";

const SKILL_GROUPS = [
  {
    id: "ai",
    category: "Agentic AI, LLMs & Automation",
    shortLabel: "Agentic AI & LLMs",
    items: [
      { name: "LangChain", Icon: SiLangchain, accent: "text-emerald-400" },
      { name: "AutoGen", Icon: FaRobot, accent: "text-sky-400" },
      { name: "CrewAI", Icon: TbTopologyStar3, accent: "text-indigo-400" },
      { name: "MCP", Icon: TbPlugConnected, accent: "text-cyan-400" },
      { name: "LLMs & NLP", Icon: TbBrain, accent: "text-purple-400" },
      { name: "Prompt Engineering", Icon: MdAutoAwesome, accent: "text-amber-400" },
      { name: "RAG", Icon: TbSearch, accent: "text-sky-400" },
      { name: "Vector Databases", Icon: BsDatabase, accent: "text-teal-400" },
      { name: "AI Automation", Icon: TbAutomation, accent: "text-rose-400" },
    ],
  },
  {
    id: "backend",
    category: "Languages & Backend",
    shortLabel: "Python & Backend",
    items: [
      { name: "Python", Icon: SiPython, accent: "text-amber-400" },
      { name: "JavaScript (ES6+)", Icon: SiJavascript, accent: "text-yellow-400" },
      { name: "Node.js", Icon: FaNodeJs, accent: "text-emerald-500" },
      { name: "Express.js", Icon: SiExpress, accent: "text-slate-400" },
      { name: "NestJS", Icon: SiNestjs, accent: "text-rose-500" },
      { name: "RESTful APIs", Icon: TbApi, accent: "text-sky-400" },
      { name: "Microservices", Icon: FaNetworkWired, accent: "text-indigo-400" },
      { name: "Socket.IO", Icon: SiSocketdotio, accent: "text-slate-300" },
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    shortLabel: "Frontend",
    items: [
      { name: "React.js", Icon: FaReact, accent: "text-sky-400" },
      { name: "Next.js", Icon: SiNextdotjs, accent: "text-slate-200" },
      { name: "Redux", Icon: SiRedux, accent: "text-purple-400" },
      { name: "Streamlit", Icon: SiStreamlit, accent: "text-rose-400" },
      { name: "HTML5", Icon: SiHtml5, accent: "text-orange-500" },
      { name: "CSS3", Icon: DiCss3, accent: "text-blue-500" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, accent: "text-cyan-400" },
      { name: "Chakra UI", Icon: SiChakraui, accent: "text-teal-400" },
    ],
  },
  {
    id: "cloud",
    category: "Databases, Cloud & DevOps",
    shortLabel: "Cloud & Data",
    items: [
      { name: "MongoDB", Icon: DiMongodb, accent: "text-emerald-500" },
      { name: "Redis", Icon: SiRedis, accent: "text-red-500" },
      { name: "Microsoft Azure", Icon: VscAzure, accent: "text-sky-500" },
      { name: "AWS", Icon: FaAws, accent: "text-amber-400" },
      { name: "Docker", Icon: SiDocker, accent: "text-sky-400" },
      { name: "Kubernetes", Icon: SiKubernetes, accent: "text-blue-500" },
      { name: "Git", Icon: SiGit, accent: "text-orange-500" },
      { name: "GitHub", Icon: VscGithub, accent: "text-slate-300" },
      { name: "Postman", Icon: SiPostman, accent: "text-orange-400" },
    ],
  },
];

const TAG_GROUPS = [
  {
    title: "Specialized Capabilities & Workflows",
    icon: Sparkles,
    items: [
      "AI Model Tuning",
      "LLM & AI API Integration",
      "Embeddings",
      "Knowledge Retrieval Systems",
      "Data Handling",
      "Python Scripting",
      "Workflow Orchestration Tools",
      "JSON",
      "MongoDB Schema Design & Optimization",
      "Azure App, Agent & MCP Deployment",
    ],
  },
  {
    title: "Soft Skills & Leadership",
    icon: Layers,
    items: [
      "Technical Leadership",
      "Cross-Functional Collaboration",
      "Analytical Problem Solving",
      "Stakeholder Communication",
    ],
  },
];

export const Techstacks = () => {
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [query, setQuery] = useState("");

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILL_GROUPS.filter(
      (g) => selectedGroup === "all" || g.id === selectedGroup
    )
      .map((g) => ({
        ...g,
        items: q
          ? g.items.filter((item) => item.name.toLowerCase().includes(q))
          : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [selectedGroup, query]);

  return (
    <section id="skills" className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Tech Stack
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl">
            Skills &amp; <span className="gradient-text">Capabilities</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Full-stack engineering toolkit spanning Agentic AI frameworks, MCP
            servers, Python &amp; Node.js microservices, modern React/Next.js, and
            cloud infrastructure.
          </p>
        </div>

        {/* Filter Bar + Search */}
        <div className="mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setSelectedGroup("all")}
              className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedGroup === "all"
                  ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              All Stacks
            </button>
            {SKILL_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGroup(g.id)}
                className={`rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  selectedGroup === g.id
                    ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {g.shortLabel}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills..."
              aria-label="Filter skills"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 pl-10 pr-4 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none backdrop-blur-md"
            />
          </div>
        </div>

        {/* Skill Category Grids */}
        <div className="space-y-8">
          <AnimatePresence mode="popLayout">
            {visibleGroups.length === 0 ? (
              <motion.div
                key="empty-skills"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card rounded-3xl p-10 text-center text-sm text-slate-500 dark:text-slate-400"
              >
                No skills matched &ldquo;{query}&rdquo;.
              </motion.div>
            ) : (
              visibleGroups.map((group) => (
                <motion.div
                  layout
                  key={group.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card rounded-3xl p-5 sm:p-7"
                >
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <h3 className="text-base sm:text-lg font-display font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                    <span className="rounded-full border border-slate-200 dark:border-slate-800 px-2.5 py-0.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                      {group.items.length} tools
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                    {group.items.map(({ name, Icon, accent }) => (
                      <motion.div
                        key={name}
                        whileHover={{ y: -3, scale: 1.02 }}
                        transition={{ duration: 0.16 }}
                        className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/75 dark:bg-slate-950/60 px-3.5 py-3 hover:border-sky-500/50 hover:bg-white dark:hover:bg-slate-900 transition-colors"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900/5 dark:bg-white/5 group-hover:bg-sky-500/12 transition-colors">
                          <Icon
                            aria-hidden="true"
                            className={`h-5 w-5 ${accent}`}
                          />
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-tight">
                          {name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Specialized Workflows & Soft Skills Bento Row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {TAG_GROUPS.map(({ title, icon: GroupIcon, items }) => (
            <div key={title} className="glass-card rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/12 text-sky-500">
                  <GroupIcon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                  {title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
