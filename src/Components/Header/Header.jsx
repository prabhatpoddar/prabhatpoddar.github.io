import React, { useEffect, useState } from "react";
import { Navbar } from "../Navbar/Navbar";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-5 py-2.5 transition-all duration-300 ${
            scrolled
              ? "border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/75 shadow-lg shadow-slate-950/5 dark:shadow-black/30 backdrop-blur-xl"
              : "border border-transparent bg-transparent"
          }`}
        >
          <a
            href="#home"
            className="group flex items-center gap-2.5"
            aria-label="Prabhat Poddar Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-bold text-white shadow-sm shadow-sky-500/25 group-hover:scale-105 transition-transform">
              PP
            </span>
            <span className="font-signature text-2xl sm:text-3xl text-slate-900 dark:text-white leading-none pt-1">
              Prabhat Poddar
            </span>
          </a>

          <Navbar />
        </div>
      </div>
    </header>
  );
};
