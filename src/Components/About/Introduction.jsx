import React from "react";
import { motion } from "motion/react";
import {
  BookOpen,
  Compass,
  Code2,
  Music,
  Shield,
  Bot,
  Server,
  Cloud,
  MapPin,
} from "lucide-react";

const FOCUS_PILLARS = [
  {
    title: "Agentic AI & MCP",
    desc: "Multi-agent workflows, tool connectors, and RAG pipelines with LangChain, AutoGen, and CrewAI.",
    icon: Bot,
  },
  {
    title: "Python & Node.js Backend",
    desc: "Scalable REST APIs, microservices, MongoDB schema optimization, and Redis caching.",
    icon: Server,
  },
  {
    title: "Cloud & Reliability",
    desc: "Deploying web apps, AI agents, and MCP servers on Microsoft Azure, AWS, and Docker.",
    icon: Cloud,
  },
];

const INTERESTS = [
  { label: "Algorithmic Problem Solving", icon: Code2 },
  { label: "Reading Self-Help Books", icon: BookOpen },
  { label: "Travelling", icon: Compass },
  { label: "Music", icon: Music },
  { label: "Boxing", icon: Shield },
];

export const Introduction = () => {
  return (
    <section id="about" className="py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Introduction
          </span>
          <h2 className="section-heading text-3xl sm:text-4xl">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        {/* Asymmetric 2026 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bio Card */}
          <div className="md:col-span-7 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-sky-500" />
                Kolkata → Noida, India
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white leading-snug">
                End-to-end engineering from intelligent AI workflows to
                production cloud systems.
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Hi, I&apos;m{" "}
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Prabhat Poddar
                </span>{" "}
                from{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Kolkata, West Bengal (India)
                </span>
                . I completed my{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  BCA from Kanpur University
                </span>{" "}
                and trained in intensive full-stack engineering at{" "}
                <span className="font-semibold text-slate-900 dark:text-white">
                  Masai School
                </span>
                . Today I build production AI-enabled systems, MCP integrations,
                and full-stack platforms at{" "}
                <span className="font-semibold text-sky-600 dark:text-sky-400">
                  Spacetotech Technology
                </span>
                .
              </p>
            </div>

            {/* Interests Strip */}
            <div className="border-t border-slate-200/80 dark:border-slate-800/80 pt-5">
              <p className="mb-3 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Beyond Coding
              </p>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    <Icon className="h-3.5 w-3.5 text-sky-500" />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Workspace Visual + Coding Profiles Card */}
          <div className="md:col-span-5 glass-card rounded-3xl overflow-hidden flex flex-col">
            <div className="relative h-52 sm:h-60 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
                alt="Developer workspace"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-xs font-mono uppercase tracking-wider text-sky-300">
                  Core Philosophy
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Own solutions end-to-end — from architecture &amp; RAG
                  pipelines to cloud reliability.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center gap-3">
              {FOCUS_PILLARS.map(({ title, desc, icon: Icon }) => (
                <div
                  key={title}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/70 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-950/50 p-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h4 className="text-sm font-display font-semibold text-slate-900 dark:text-white">
                      {title}
                    </h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
