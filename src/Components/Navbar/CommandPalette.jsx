import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Search,
  Home,
  User,
  Briefcase,
  Cpu,
  FolderGit2,
  Mail,
  FileText,
  Sun,
  Moon,
  Copy,
  Check,
  ExternalLink,
  X,
  Command,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ThemeContext } from "../../Context/theme";

const RESUME_URL =
  "https://drive.google.com/file/d/1ARoQNnQb7bb7QVgvVe8ws8qQtv4dmywb/view?usp=sharing";

export const CommandPalette = ({ isOpen, onClose }) => {
  const [{ themename, toggeltheme }] = React.useContext(ThemeContext);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const inputRef = useRef(null);

  const navigateTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    onClose();
  };

  const copyText = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Fallback ignored
    }
  };

  const actions = useMemo(
    () => [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Go to Home",
        hint: "Hero & overview",
        icon: Home,
        run: () => navigateTo("home"),
      },
      {
        id: "nav-about",
        group: "Navigation",
        label: "Go to About Me",
        hint: "Background & focus",
        icon: User,
        run: () => navigateTo("about"),
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Go to Experience",
        hint: "Career timeline",
        icon: Briefcase,
        run: () => navigateTo("experience"),
      },
      {
        id: "nav-skills",
        group: "Navigation",
        label: "Go to Skills & Stack",
        hint: "AI, Backend, Frontend, Cloud",
        icon: Cpu,
        run: () => navigateTo("skills"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Go to Projects",
        hint: "Featured work",
        icon: FolderGit2,
        run: () => navigateTo("projects"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Go to Contact",
        hint: "Message & details",
        icon: Mail,
        run: () => navigateTo("contact"),
      },
      {
        id: "action-theme",
        group: "Preferences",
        label:
          themename === "dark"
            ? "Switch to Light Mode"
            : "Switch to Dark Mode",
        hint: "Toggle color theme",
        icon: themename === "dark" ? Sun : Moon,
        run: () => {
          toggeltheme();
          onClose();
        },
      },
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label:
          copiedId === "email"
            ? "Copied pk041222@gmail.com!"
            : "Copy Email Address",
        hint: "pk041222@gmail.com",
        icon: copiedId === "email" ? Check : Copy,
        run: () => copyText("email", "pk041222@gmail.com"),
      },
      {
        id: "action-copy-phone",
        group: "Quick Actions",
        label:
          copiedId === "phone"
            ? "Copied +91 9330159522!"
            : "Copy Phone Number",
        hint: "+91 9330159522",
        icon: copiedId === "phone" ? Check : Copy,
        run: () => copyText("phone", "+91 9330159522"),
      },
      {
        id: "ext-resume",
        group: "Links",
        label: "Open Resume",
        hint: "Google Drive PDF",
        icon: FileText,
        external: true,
        run: () => {
          window.open(RESUME_URL, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-github",
        group: "Links",
        label: "Open GitHub Profile",
        hint: "@prabhatpoddar",
        icon: FaGithub,
        external: true,
        run: () => {
          window.open(
            "https://github.com/prabhatpoddar",
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
      {
        id: "ext-linkedin",
        group: "Links",
        label: "Open LinkedIn Profile",
        hint: "Connect on LinkedIn",
        icon: FaLinkedin,
        external: true,
        run: () => {
          window.open(
            "https://www.linkedin.com/in/prabhat-poddar-b98bab22b/",
            "_blank",
            "noopener,noreferrer"
          );
          onClose();
        },
      },
    ],
    [themename, copiedId]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 backdrop-blur-sm px-4 pt-20 sm:pt-28"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/95 dark:bg-slate-900/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5">
              <Search className="h-4 w-4 text-sky-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search sections..."
                className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                aria-label="Close command palette"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? "bg-sky-500/12 text-sky-600 dark:text-sky-400"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-slate-800/70"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            active
                              ? "border-sky-500/40 bg-sky-500/15 text-sky-500"
                              : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">
                            {item.label}
                          </div>
                          <div className="truncate text-xs text-slate-400 dark:text-slate-500">
                            {item.hint}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="hidden sm:inline-block rounded-md px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-800">
                          {item.group}
                        </span>
                        {item.external && (
                          <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 px-4 py-2 text-[11px] font-mono text-slate-400 dark:text-slate-500">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <span className="inline-flex items-center gap-1">
                <Command className="h-3 w-3" />K
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
