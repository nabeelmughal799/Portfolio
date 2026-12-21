import React from "react";
import Reveal from "./Reveal";

export default function SectionIntro({
  index,
  eyebrow,
  title,
  description,
  tone = "light",
  aside = null
}) {
  const isDark = tone === "dark";

  return (
    <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span
            className={`font-display text-xs font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full ${
              isDark
                ? "bg-[#C4E86B]/15 text-[#C4E86B] border border-[#C4E86B]/30"
                : "bg-[#E8E2D2] text-[#101827] border border-[#101827]/10"
            }`}
          >
            {index}
          </span>
          <span
            className={`text-xs font-semibold tracking-[0.18em] uppercase ${
              isDark ? "text-[#9CA3AF]" : "text-[#5C6270]"
            }`}
          >
            {eyebrow}
          </span>
        </div>

        <h2
          className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] ${
            isDark ? "text-[#F8F7F3]" : "text-[#101827]"
          }`}
        >
          {title}
        </h2>

        {description && (
          <p
            className={`mt-4 text-base sm:text-[1.05rem] leading-relaxed ${
              isDark ? "text-[#B6BCC8]" : "text-[#4B5262]"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {aside && <div className="shrink-0">{aside}</div>}
    </Reveal>
  );
}
