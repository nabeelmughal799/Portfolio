import React, { useState, useEffect } from "react";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";
import { profileData } from "../../data/profileData";

const LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
      if (window.scrollY < 240) setActiveId("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-[#F8F7F3]/95 backdrop-blur-md border-b border-[#101827]/10"
          : "bg-[#101827]/85 backdrop-blur-sm border-b border-[#F8F7F3]/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, "#top")}
          className="inline-flex items-center gap-2.5 group shrink-0"
        >
          <span
            className={`w-8 h-8 rounded-lg flex items-center justify-center font-display text-sm font-bold transition-colors ${
              scrolled
                ? "bg-[#101827] text-[#C4E86B]"
                : "bg-[#C4E86B] text-[#101827]"
            }`}
          >
            N
          </span>
          <span
            className={`font-display text-sm sm:text-[15px] font-bold tracking-tight transition-colors ${
              scrolled ? "text-[#101827]" : "text-[#F8F7F3]"
            }`}
          >
            {profileData.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3.5 py-2 rounded-full text-[13px] font-semibold transition-colors ${
                  scrolled
                    ? isActive
                      ? "bg-[#E8E2D2] text-[#101827]"
                      : "text-[#4B5262] hover:text-[#101827] hover:bg-[#E8E2D2]/55"
                    : isActive
                      ? "bg-[#F8F7F3]/14 text-[#C4E86B]"
                      : "text-[#D4D8E0] hover:text-[#F8F7F3] hover:bg-[#F8F7F3]/8"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick jump menu (Ctrl+K)"
            className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              scrolled
                ? "border-[#101827]/15 text-[#4B5262] hover:border-[#6258E8] hover:text-[#101827]"
                : "border-[#F8F7F3]/18 text-[#D4D8E0] hover:border-[#C4E86B]/60 hover:text-[#F8F7F3]"
            }`}
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">Quick Jump</span>
            <kbd className="font-mono text-[10px] opacity-75">Ctrl+K</kbd>
          </button>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors ${
              scrolled
                ? "bg-[#101827] text-[#F8F7F3] hover:bg-[#6258E8]"
                : "bg-[#C4E86B] text-[#101827] hover:bg-[#B1D952]"
            }`}
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className={`md:hidden p-2 rounded-lg transition-colors cursor-pointer ${
              scrolled
                ? "text-[#101827] hover:bg-[#E8E2D2]"
                : "text-[#F8F7F3] hover:bg-[#F8F7F3]/10"
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className={`md:hidden px-5 pb-5 pt-2 border-t ${
            scrolled
              ? "bg-[#F8F7F3] border-[#101827]/10"
              : "bg-[#101827] border-[#F8F7F3]/10"
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  scrolled
                    ? "text-[#101827] hover:bg-[#E8E2D2]"
                    : "text-[#F8F7F3] hover:bg-[#F8F7F3]/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 pt-3 border-t border-current/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                scrolled
                  ? "border-[#101827]/15 text-[#101827] bg-[#E8E2D2]/50"
                  : "border-[#F8F7F3]/15 text-[#F8F7F3] bg-[#F8F7F3]/8"
              }`}
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quick Jump</span>
            </button>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold bg-[#C4E86B] text-[#101827]"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
