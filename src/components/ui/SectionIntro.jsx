import React from "react";
import Reveal from "./Reveal";

export default function SectionIntro({
  index,
  eyebrow,
  title,
  description,
  aside = null
}) {
  return (
    <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-display text-xs font-semibold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full bg-[#C4E86B]/14 text-[#C4E86B] border border-[#C4E86B]/30">
            {index}
          </span>
          <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8791A3]">
            {eyebrow}
          </span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#F8F7F3]">
          {title}
        </h2>

        {description && (
          <p className="mt-4 text-base sm:text-[1.05rem] leading-relaxed text-[#C7CCD6]">
            {description}
          </p>
        )}
      </div>

      {aside && <div className="shrink-0">{aside}</div>}
    </Reveal>
  );
}
