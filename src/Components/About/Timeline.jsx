import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  ExternalLink,
} from "lucide-react";

const TIMELINE_ENTRIES = [
  {
    id: "spacetotech",
    type: "work",
    current: true,
    period: "03/2023 – Present",
    role: "Full Stack Developer (AI & Backend)",
    organization: "Spacetotech Technology",
    orgUrl: "https://www.spacetotech.com/",
    location: "Noida, India (On-site)",
    highlights: [
      "Design and develop autonomous agentic AI workflows for enterprise business use cases using LangChain, AutoGen, and CrewAI.",
      "Connect AI agents securely to enterprise tools, external APIs, and internal data sources via Model Context Protocol (MCP).",
      "Build LLM-powered features and Retrieval-Augmented Generation (RAG) pipelines using embeddings, vector databases, prompt engineering, and model tuning.",
      "Architect scalable Python and Node.js microservices, RESTful APIs, optimized MongoDB schemas, and Redis caching.",
      "Build responsive React and Streamlit interfaces for AI-powered applications and deploy services/MCP servers on Microsoft Azure, AWS, and Docker.",
    ],
    skills: [
      "Python",
      "LangChain",
      "AutoGen",
      "CrewAI",
      "MCP",
      "RAG",
      "Node.js",
      "React",
      "MongoDB",
      "Redis",
      "Azure",
      "AWS",
      "Docker",
    ],
  },
  {
    id: "aaru-softech",
    type: "work",
    current: false,
    period: "07/2021 – 02/2023",
    role: "Frontend Developer",
    organization: "Aaru Softech",
    location: "Remote",
    highlights: [
      "Built resilient, responsive web applications leveraging MongoDB, Express.js, React.js, and Node.js.",
      "Developed reusable UI components and integrated RESTful APIs cleanly with frontend screens across product and engineering teams.",
      "Improved user flows and iterative UI quality across client-facing web applications.",
    ],
    skills: [
      "React.js",
      "Redux",
      "JavaScript",
      "HTML5",
      "CSS3",
      "REST APIs",
      "MERN Stack",
    ],
  },
  {
    id: "masai",
    type: "education",
    current: false,
    period: "05/2022 – 03/2023",
    role: "Full-Time MERN-Stack Development Certification",
    organization: "Masai School",
    location: "Bangalore (Remote)",
    highlights: [
      "Completed an intensive full-stack engineering and DSA program with hands-on individual and collaborative capstone builds.",
      "Built production-style clone applications and sharpened algorithmic problem-solving skills.",
    ],
    skills: [
      "DSA",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],
  },
  {
    id: "kanpur-bca",
    type: "education",
    current: false,
    period: "09/2019 – 03/2023",
    role: "Bachelor of Computer Applications (BCA)",
    organization: "Kanpur University",
    location: "Kanpur, India",
    highlights: [
      "Built a strong foundation in computer science fundamentals, databases, networking, and software engineering.",
    ],
    skills: ["Computer Fundamentals", "Databases", "Software Engineering"],
  },
  {
    id: "hs-science",
    type: "education",
    current: false,
    period: "March 2019",
    role: "Higher Secondary — Science",
    organization: "Dum Dum Airport Hindi High School",
    location: "Kolkata, India",
    highlights: [
      "Developed analytical and quantitative problem-solving foundations through science coursework.",
    ],
    skills: ["Mathematics", "Science", "Analytical Thinking"],
  },
];

const FILTERS = [
  { id: "all", label: "All Milestones" },
  { id: "work", label: "Work Experience" },
  { id: "education", label: "Education" },
];

export const Timeline = () => {
  const [filter, setFilter] = useState("all");

  const items =
    filter === "all"
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.type === filter);

  return (
    <section id="experience" className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Timeline
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl">
            Career <span className="gradient-text">Journey</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-400">
            From foundational web development to architecting autonomous Agentic
            AI workflows, MCP integrations, and scalable cloud backends.
          </p>

          {/* Filter Segmented Control */}
          <div className="mt-6 inline-flex rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-1 backdrop-blur-md">
            {FILTERS.map((f) => {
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
                      layoutId="timelineFilterPill"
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

        {/* Modern Vertical Rail */}
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-sky-500 via-indigo-500/40 to-transparent" />

          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => {
                const Icon =
                  item.type === "work" ? Briefcase : GraduationCap;
                return (
                  <motion.div
                    layout
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="relative pl-14 sm:pl-16"
                  >
                    {/* Rail Node */}
                    <div
                      className={`absolute left-0 top-6 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border transition-colors ${
                        item.current
                          ? "border-sky-400 bg-sky-500/15 text-sky-500 shadow-lg shadow-sky-500/20"
                          : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      {item.current && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white dark:border-slate-950" />
                        </span>
                      )}
                    </div>

                    {/* Card */}
                    <div className="glass-card rounded-3xl p-5 sm:p-7 hover:border-sky-500/40 transition-colors">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white">
                              {item.role}
                            </h3>
                            {item.current && (
                              <span className="rounded-full bg-emerald-500/12 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-mono font-medium text-emerald-600 dark:text-emerald-400">
                                Current
                              </span>
                            )}
                          </div>

                          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                            {item.orgUrl ? (
                              <a
                                href={item.orgUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                              >
                                {item.organization}
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <span className="font-semibold text-sky-600 dark:text-sky-400">
                                {item.organization}
                              </span>
                            )}

                            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                              <MapPin className="h-3.5 w-3.5" />
                              {item.location}
                            </span>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 px-3 py-1 text-xs font-mono text-slate-600 dark:text-slate-300 shrink-0">
                          <Calendar className="h-3.5 w-3.5 text-sky-500" />
                          {item.period}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2">
                        {item.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/70 dark:border-slate-800/70">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-2.5 py-1 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
