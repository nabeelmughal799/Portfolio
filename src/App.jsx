import React, { useState, useEffect, useCallback } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import OpeningReveal from "./components/layout/OpeningReveal";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Approach from "./components/sections/Approach";
import Contact from "./components/sections/Contact";
import CommandPalette from "./components/ui/CommandPalette";

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showOpening, setShowOpening] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const handleOpeningComplete = useCallback(() => {
    setShowOpening(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F7F3] text-[#101827] font-sans">
        {showOpening && <OpeningReveal onComplete={handleOpeningComplete} />}

        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#C4E86B] focus:text-[#101827] focus:text-xs focus:font-bold"
        >
          Skip to projects
        </a>

        <Navbar onOpenPalette={() => setPaletteOpen(true)} />

        <main className="flex-1">
          <Hero />
          <Projects />
          <About />
          <Skills />
          <Approach />
          <Contact />
        </main>

        <Footer />

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
