import React from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  Sparkles,
  Bot,
  Server,
  Cloud,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Type } from "./Type";
import profilePic from "../../assets/profilePic.jpg";

const RESUME_URL =
  "https://drive.google.com/file/d/1ARoQNnQb7bb7QVgvVe8ws8qQtv4dmywb/view?usp=sharing";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/prabhatpoddar",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prabhat-poddar-b98bab22b/",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:pk041222@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    href: "tel:+919330159522",
    icon: Phone,
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com/Prabhat71242001",
    icon: FaXTwitter,
  },
];

const HERO_METRICS = [
  { label: "Experience", value: "5+ Years", icon: Sparkles },
  { label: "AI Stack", value: "MCP & RAG", icon: Bot },
  { label: "Backend", value: "Python & Node", icon: Server },
  { label: "Cloud", value: "Azure & AWS", icon: Cloud },
];

export const About = () => {
  return (
    <div className="pt-28 sm:pt-36 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Hero Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7 flex flex-col gap-5"
        >
          {/* Availability / Identity Pill */}
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-mono font-medium text-sky-700 dark:text-sky-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            AI-Enabled Full Stack · Noida, India
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Hi, I&apos;m{" "}
              <span className="gradient-text">Prabhat Poddar</span>
            </h1>
            <Type />
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
            Full Stack Developer with 5+ years of experience building scalable
            web applications, specializing in{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              Python backend architecture
            </span>
            ,{" "}
            <span className="font-semibold text-slate-900 dark:text-white">
              LLM &amp; RAG pipelines
            </span>
            , and autonomous multi-agent systems with LangChain, AutoGen,
            CrewAI, and Model Context Protocol (MCP) — deployed reliably on
            Microsoft Azure and AWS.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 hover:brightness-110 hover:-translate-y-0.5 transition-all"
            >
              View Resume
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500/60 hover:-translate-y-0.5 transition-all"
            >
              Let&apos;s Connect
              <Send className="h-4 w-4 text-sky-500" />
            </a>
          </div>

          {/* Social Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                title={label}
                className="group flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 hover:border-sky-500/60 hover:text-sky-500 dark:hover:text-sky-400 hover:-translate-y-0.5 transition-all"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Hero Column: Portrait + Bento Metric Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end gap-4"
        >
          <div className="relative w-full max-w-sm">
            {/* Ambient Glow */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-sky-500/25 via-indigo-500/20 to-purple-500/25 blur-2xl opacity-75 pointer-events-none" />

            <div className="relative glass-card rounded-3xl p-4 sm:p-5">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/4.2] bg-slate-200 dark:bg-slate-800">
                <img
                  src={profilePic}
                  alt="Prabhat Poddar"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent p-4">
                  <div className="flex items-center justify-between text-xs text-white/90 font-mono">
                    <span>@prabhatpoddar</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 px-2 py-0.5 text-[11px] text-emerald-300">
                      Production Ready
                    </span>
                  </div>
                </div>
              </div>

              {/* 2x2 Quick Metric Bento Grid */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {HERO_METRICS.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-950/60 px-3 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <Icon className="h-3.5 w-3.5 text-sky-500" />
                      {label}
                    </div>
                    <div className="mt-0.5 text-sm font-display font-bold text-slate-900 dark:text-white">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
