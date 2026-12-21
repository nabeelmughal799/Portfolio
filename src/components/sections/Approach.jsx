import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { approachSteps } from "../../data/approachData";
import SectionIntro from "../ui/SectionIntro";
import Reveal from "../ui/Reveal";

export default function Approach() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const current = approachSteps[activeIndex];

  return (
    <section
      id="approach"
      className="bg-[#101827] text-[#F8F7F3] py-20 sm:py-28 bg-drafting-dark overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionIntro
          index="04"
          eyebrow="Development Approach"
          title="Six steady steps from brief to browser."
          description="Instead of rushing straight into styling, I follow a calm, repeatable sequence so features stay clear, maintainable, and verified."
          tone="dark"
        />

        {/* Editorial Horizontal Stepper Rail */}
        <Reveal>
          <div className="relative mb-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-[#F8F7F3]/15"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {approachSteps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="group relative text-left pt-2 pb-3 cursor-pointer focus-visible:outline-[#C4E86B]"
                  >
                    <div className="flex items-center gap-2.5 mb-3">
                      <span
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-bold border transition-colors ${
                          isActive
                            ? "bg-[#C4E86B] text-[#101827] border-[#C4E86B]"
                            : "bg-[#101827] text-[#B6BCC8] border-[#F8F7F3]/22 group-hover:border-[#C4E86B]/60 group-hover:text-[#F8F7F3]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`hidden sm:block h-px flex-1 transition-colors lg:hidden ${
                          isActive ? "bg-[#C4E86B]" : "bg-[#F8F7F3]/12"
                        }`}
                      />
                    </div>
                    <p
                      className={`font-display text-sm font-bold leading-snug transition-colors ${
                        isActive ? "text-[#F8F7F3]" : "text-[#9CA3AF] group-hover:text-[#F8F7F3]"
                      }`}
                    >
                      {step.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Editorial Reading Stage */}
          <div className="rounded-[1.75rem] border border-[#F8F7F3]/12 bg-[#182235] p-7 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
              >
                <div className="lg:col-span-3">
                  <span className="font-display text-6xl sm:text-7xl font-bold leading-none text-[#C4E86B] tracking-tight">
                    {current.number}
                  </span>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[#9CA3AF] font-semibold">
                    {current.short}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F7F3]">
                    {current.title}
                  </h3>
                  <p className="text-base sm:text-lg text-[#C7CCD6] leading-[1.7]">
                    {current.detail}
                  </p>
                </div>

                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-3">
                  <span className="font-mono text-xs text-[#9CA3AF]">
                    Step {activeIndex + 1} / {approachSteps.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % approachSteps.length)}
                    className="px-4 py-2 rounded-full border border-[#F8F7F3]/20 hover:border-[#C4E86B] text-xs font-semibold text-[#F8F7F3] hover:text-[#C4E86B] transition-colors cursor-pointer"
                  >
                    Next step →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
