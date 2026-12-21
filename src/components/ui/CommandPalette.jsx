import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowUpRight,
  CornerDownLeft,
  Layers,
  User,
  Code2,
  Compass,
  Mail,
  X
} from "lucide-react";
import { projectsData } from "../../data/projectsData";

const navItems = [
  { id: "nav-top", label: "Top / Introduction", href: "#top", category: "Section", icon: Compass },
  { id: "nav-projects", label: "Selected Projects (07)", href: "#projects", category: "Section", icon: Layers },
  { id: "nav-about", label: "About & Credentials", href: "#about", category: "Section", icon: User },
  { id: "nav-skills", label: "Technical Stack", href: "#skills", category: "Section", icon: Code2 },
  { id: "nav-approach", label: "Development Approach", href: "#approach", category: "Section", icon: Compass },
  { id: "nav-contact", label: "Contact", href: "#contact", category: "Section", icon: Mail }
];

export default function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const sections = navItems.map((item) => ({
      ...item,
      sublabel: "Jump to section",
      type: "section"
    }));

    const projectLinks = projectsData.flatMap((project) =>
      project.links.map((link, idx) => ({
        id: `${project.id}-${idx}`,
        label:
          project.links.length > 1
            ? `${project.title} — ${link.label}`
            : project.title,
        sublabel: `${project.category} · ${project.status}`,
        category: "Live Link",
        href: link.url,
        icon: ArrowUpRight,
        type: "external"
      }))
    );

    return [...sections, ...projectLinks];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sublabel.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const executeItem = (item) => {
    if (!item) return;
    onClose();
    if (item.type === "external") {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        executeItem(filtered[activeIndex]);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D1524]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-[#101827] border border-[#F8F7F3]/14 shadow-2xl overflow-hidden text-[#F8F7F3]"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#F8F7F3]/10">
              <Search className="w-4 h-4 text-[#C4E86B] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or open a project link..."
                aria-label="Search sections and projects"
                className="w-full bg-transparent text-sm text-[#F8F7F3] placeholder-[#8791A3] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick menu"
                className="p-1.5 rounded-lg text-[#A8B0BE] hover:text-[#F8F7F3] hover:bg-[#182235] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2 space-y-0.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#8791A3]">
                  No matches for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer border ${
                        isActive
                          ? "bg-[#182235] text-[#F8F7F3] border-[#C4E86B]/35"
                          : "text-[#C7CCD6] hover:bg-[#182235]/60 border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                            isActive
                              ? "bg-[#C4E86B] text-[#101827]"
                              : "bg-[#182235] text-[#F8F7F3] border border-[#F8F7F3]/10"
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate text-[#F8F7F3]">{item.label}</p>
                          <p
                            className={`text-xs truncate ${
                              isActive ? "text-[#C7CCD6]" : "text-[#8791A3]"
                            }`}
                          >
                            {item.sublabel}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 ${
                          isActive
                            ? "bg-[#C4E86B]/15 text-[#C4E86B] border border-[#C4E86B]/30"
                            : "bg-[#F8F7F3]/8 text-[#A8B0BE]"
                        }`}
                      >
                        {item.category}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#0D1524] border-t border-[#F8F7F3]/10 flex items-center justify-between text-[11px] text-[#8791A3]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-[#182235] border border-[#F8F7F3]/14 text-[#C7CCD6] font-mono text-[10px]">
                    ↑↓
                  </kbd>
                  Move
                </span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="w-3 h-3 text-[#C4E86B]" aria-hidden="true" />
                  Open
                </span>
              </div>
              <span className="font-mono">ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
