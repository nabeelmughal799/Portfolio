import React from "react";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import GitHubIcon from "../ui/GitHubIcon";
import { profileData } from "../../data/profileData";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#101827] text-[#F8F7F3] border-t border-[#F8F7F3]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-lg font-bold tracking-tight">
              {profileData.name}
            </p>
            <p className="text-sm text-[#9CA3AF]">
              {profileData.role} · {profileData.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#D4D8E0] hover:text-[#C4E86B] transition-colors"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-1.5 text-[#D4D8E0] hover:text-[#C4E86B] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={scrollTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#F8F7F3]/15 text-xs font-semibold text-[#F8F7F3] hover:border-[#C4E86B] hover:text-[#C4E86B] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#F8F7F3]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9CA3AF]">
          <p>© {new Date().getFullYear()} {profileData.name}.</p>
          <p>Built with React, Vite &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
