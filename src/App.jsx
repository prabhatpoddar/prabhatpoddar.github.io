import React from "react";
import "./App.css";
import { ThemeContext } from "./Context/theme";
import { Header } from "./Components/Header/Header";
import { About } from "./Components/About/About";
import { Introduction } from "./Components/About/Introduction";
import { Timeline } from "./Components/About/Timeline";
import { Techstacks } from "./Components/About/Techstacks";
import { Github } from "./Components/About/Github";
import { State } from "./Components/States/State";
import { Projects } from "./Components/Projects/Projects";
import Contact from "./Components/Contact/Contact";
import { Footer } from "./Components/Footer/Footer";
import { ScrollToTop } from "./Components/ScrollToTop/ScrollToTop";

export default function App() {
  const [{ themename }] = React.useContext(ThemeContext);

  return (
    <div id="top" className={`${themename} app-shell`}>
      {/* Ambient 2026 Grid + Radial Spotlight Backdrop */}
      <div className="pointer-events-none fixed inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none fixed inset-x-0 -top-40 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),rgba(99,102,241,0.08),transparent_70%)]" />

      <div className="relative z-10">
        <Header />

        <main className="mx-auto max-w-6xl px-4 sm:px-6">
          <section id="home">
            <About />
          </section>

          <Introduction />
          <Timeline />
          <Techstacks />
          <Github />
          <State />
          <Projects />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </div>
  );
}
