import React, { useState, useEffect } from "react";
import { Menu, X, Search, ArrowRight } from "lucide-react";
import { profileData } from "../../data/profileData";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Approach", href: "#approach" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar({ onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 56);
      if (y < 240) setActiveId("top");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1)).filter((id) => id !== "top");
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) return;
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
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F8F7F3]/92 backdrop-blur-md border-b border-[#101827]/10 py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Left: Personal Branding */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, "#top")}
          className="inline-flex items-center gap-3 group shrink-0"
        >
          <span
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-display text-sm sm:text-[15px] font-bold tracking-tight transition-colors shadow-sm ${
              scrolled
                ? "bg-[#101827] text-[#C4E86B]"
                : "bg-[#C4E86B] text-[#101827]"
            }`}
          >
            NN
          </span>
          <span
            className={`font-sans text-[15px] sm:text-[17px] font-bold tracking-tight transition-colors ${
              scrolled ? "text-[#101827]" : "text-[#F8F7F3]"
            }`}
          >
            {profileData.name}
          </span>
        </a>

        {/* Center: Floating Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md transition-colors ${
            scrolled
              ? "bg-[#E8E2D2]/60 border-[#101827]/10"
              : "bg-[#182235]/55 border-[#F8F7F3]/12"
          }`}
        >
          {LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-medium transition-colors ${
                  scrolled
                    ? isActive
                      ? "bg-[#101827] text-[#F8F7F3]"
                      : "text-[#3D4452] hover:text-[#101827] hover:bg-[#101827]/6"
                    : isActive
                      ? "bg-[#C4E86B]/14 text-[#C4E86B] border border-[#C4E86B]/35"
                      : "text-[#C7CCD6] hover:text-[#F8F7F3] hover:bg-[#F8F7F3]/8 border border-transparent"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Quick Jump + Prominent Contact CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick jump menu (Ctrl+K)"
            title="Quick Jump (Ctrl+K)"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full inline-flex items-center justify-center border backdrop-blur-md transition-colors cursor-pointer ${
              scrolled
                ? "bg-[#E8E2D2]/55 border-[#101827]/14 text-[#101827] hover:border-[#6258E8]"
                : "bg-[#182235]/55 border-[#F8F7F3]/15 text-[#D4D8E0] hover:border-[#C4E86B]/60 hover:text-[#F8F7F3]"
            }`}
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className={`hidden sm:inline-flex items-center gap-2 h-11 px-5 rounded-full text-[14px] font-semibold border backdrop-blur-md transition-colors ${
              scrolled
                ? "bg-[#101827] border-[#101827] text-[#F8F7F3] hover:bg-[#6258E8] hover:border-[#6258E8]"
                : "bg-[#182235]/50 border-[#C4E86B]/55 text-[#C4E86B] hover:bg-[#C4E86B] hover:text-[#101827]"
            }`}
          >
            <span>Let&apos;s talk</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className={`lg:hidden w-10 h-10 sm:w-11 sm:h-11 rounded-full inline-flex items-center justify-center border backdrop-blur-md transition-colors cursor-pointer ${
              scrolled
                ? "bg-[#E8E2D2]/55 border-[#101827]/14 text-[#101827]"
                : "bg-[#182235]/55 border-[#F8F7F3]/15 text-[#F8F7F3]"
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className={`lg:hidden mt-3 mx-5 sm:mx-8 p-4 rounded-2xl border backdrop-blur-xl shadow-2xl ${
            scrolled
              ? "bg-[#F8F7F3]/98 border-[#101827]/12"
              : "bg-[#101827]/96 border-[#F8F7F3]/14"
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
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "#contact")}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-bold bg-[#C4E86B] text-[#101827]"
            >
              <span>Let&apos;s talk</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
