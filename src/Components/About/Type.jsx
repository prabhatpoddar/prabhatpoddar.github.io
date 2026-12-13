import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ROLES = [
  "AI-Enabled Full Stack Developer",
  "Agentic AI & MCP Engineer",
  "Python & Node.js Backend Architect",
  "MERN & Next.js Specialist",
];

export const Type = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-9 sm:h-10 overflow-hidden flex items-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="inline-flex items-center gap-2 text-lg sm:text-2xl font-display font-semibold text-sky-600 dark:text-sky-400"
        >
          <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse" />
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};
