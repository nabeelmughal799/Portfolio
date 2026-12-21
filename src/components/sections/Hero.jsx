import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profileData } from "../../data/profileData";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Start slightly after the brief opening curtain so the transition reads as one motion
  const reveal = (delay = 0, y = 16) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.62, delay: 0.56 + delay, ease: [0.22, 1, 0.36, 1] }
        };

  return (
    <section
      id="top"
      className="relative bg-[#101827] text-[#F8F7F3] pt-24 sm:pt-28 lg:pt-24 lg:min-h-[88vh] flex flex-col justify-end overflow-x-clip"
    >
      {/* Subtle bottom horizon hairline transitioning cleanly into the Ivory section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#F8F7F3]/12"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full flex-1 flex items-end">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-end w-full">
          {/* Left Typography Composition */}
          <div className="lg:col-span-7 pb-2 lg:pb-24 xl:pb-28 space-y-6 sm:space-y-8">
            <motion.div
              {...reveal(0)}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em]"
            >
              <span className="h-[2px] w-7 sm:w-8 bg-[#C4E86B] shrink-0" aria-hidden="true" />
              <span className="text-[#C4E86B] whitespace-nowrap">{profileData.role}</span>
              <span className="text-[#F8F7F3]/25" aria-hidden="true">/</span>
              <span className="text-[#A8B0BE] whitespace-nowrap">{profileData.location}</span>
            </motion.div>

            <motion.h1
              {...reveal(0.06, 22)}
              className="font-display font-bold tracking-[-0.04em] leading-[0.93] text-[clamp(3.35rem,8.6vw,6.9rem)] text-[#F8F7F3]"
            >
              <span className="block">Nabeel</span>
              <span className="block">
                Nawaz<span className="text-[#C4E86B]">.</span>
              </span>
            </motion.h1>

            <motion.p
              {...reveal(0.14)}
              className="max-w-[30rem] text-base sm:text-[1.125rem] text-[#C7CCD6] leading-[1.68]"
            >
              {profileData.heroIntro}
            </motion.p>

            <motion.div
              {...reveal(0.2)}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#C4E86B] hover:bg-[#B1D952] text-[#101827] text-sm font-bold transition-colors cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F8F7F3]/22 hover:border-[#F8F7F3]/55 text-[#F8F7F3] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#C4E86B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </div>

          {/* Right Integrated Portrait Plinth — anchored flush to the hero floor */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[500px]">
              {/* Pure, calm Warm Sand backdrop rising seamlessly from the bottom edge */}
              <div className="relative overflow-hidden rounded-t-[2rem] bg-[#E8E2D2] pt-8 sm:pt-12 aspect-[4/4.2] lg:aspect-[4/4.55] flex items-end justify-center">
                <img
                  src={profileData.profileImage}
                  alt={`${profileData.name} — ${profileData.role}`}
                  width={510}
                  height={489}
                  fetchPriority="high"
                  className="relative z-10 w-full h-[94%] lg:h-[90%] object-contain object-bottom select-none"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
