import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { profileData } from "../../data/profileData";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const motionProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }
        };

  return (
    <section
      id="top"
      className="relative bg-[#101827] text-[#F8F7F3] pt-24 sm:pt-28 pb-16 sm:pb-20 lg:min-h-[92vh] lg:flex lg:flex-col lg:justify-center overflow-x-clip bg-drafting-dark"
    >
      {/* Subtle architectural accent lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[34rem] h-[34rem] -translate-y-1/3 translate-x-1/4 rounded-full border border-[#6258E8]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-[#F8F7F3]/10"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              {...motionProps(0.05)}
              className="inline-flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.12em] uppercase"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C4E86B]/12 text-[#C4E86B] border border-[#C4E86B]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4E86B]" aria-hidden="true" />
                Web Developer
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#9CA3AF]">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {profileData.location}
              </span>
            </motion.div>

            <motion.div {...motionProps(0.12)}>
              <p className="text-sm font-medium text-[#B6BCC8] mb-3 tracking-wide">
                BSCS Student · University of the Punjab
              </p>
              <h1 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-[clamp(3rem,6.8vw,5.4rem)] text-[#F8F7F3]">
                {profileData.name}
                <span className="text-[#C4E86B]">.</span>
              </h1>
            </motion.div>

            <motion.p
              {...motionProps(0.2)}
              className="max-w-xl text-base sm:text-lg text-[#C7CCD6] leading-[1.7]"
            >
              {profileData.heroIntro}
            </motion.p>

            {/* Primary Actions (No Download CV — no CV file present in repo) */}
            <motion.div
              {...motionProps(0.28)}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C4E86B] hover:bg-[#B1D952] text-[#101827] text-sm font-bold transition-colors cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F8F7F3]/22 hover:border-[#C4E86B] text-[#F8F7F3] hover:text-[#C4E86B] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>

            {/* Quiet engineering index bar */}
            <motion.div
              {...motionProps(0.36)}
              className="pt-8 mt-4 border-t border-[#F8F7F3]/12 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg"
            >
              <div>
                <p className="font-display text-2xl font-bold text-[#F8F7F3]">07</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">Featured projects</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F8F7F3]">7th</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">BSCS semester</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#C4E86B]">02</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">Credly badges</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Engineering-Inspired Portrait Composition */}
          <motion.div
            {...motionProps(0.22)}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
              {/* Subtle registration frame corners */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] border border-[#F8F7F3]/12 pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="absolute -top-4 -left-4 w-5 h-5 border-t-2 border-l-2 border-[#6258E8]"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 w-5 h-5 border-b-2 border-r-2 border-[#C4E86B]"
              />

              {/* Warm Sand editorial backdrop framing the cutout portrait */}
              <div className="relative rounded-[1.5rem] bg-[#E8E2D2] overflow-hidden pt-6 aspect-[4/4.5] flex flex-col justify-end">
                {/* Architectural grid overlay inside card */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-drafting-light opacity-70 pointer-events-none"
                />

                {/* Top technical spec mark */}
                <div className="absolute top-4 inset-x-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#4B5262]">
                  <span>Nabeel.dev</span>
                  <span>31.52° N · 74.35° E</span>
                </div>

                {/* Subtle quarter-arc graphic */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 240"
                  className="absolute -top-8 -right-8 w-44 h-44 pointer-events-none opacity-45"
                  fill="none"
                >
                  <circle cx="190" cy="50" r="105" stroke="#6258E8" strokeWidth="1.2" strokeDasharray="4 5" />
                  <circle cx="190" cy="50" r="72" stroke="#101827" strokeWidth="0.9" strokeOpacity="0.35" />
                </svg>

                {/* Real cutout portrait */}
                <img
                  src={profileData.profileImage}
                  alt={`${profileData.name} — Web Developer and Computer Science student`}
                  width={500}
                  height={500}
                  fetchPriority="high"
                  className="relative z-10 w-full h-[88%] object-contain object-bottom select-none"
                />

                {/* Minimal bottom nameplate */}
                <div className="relative z-20 px-5 py-3 bg-[#101827]/95 text-[#F8F7F3] flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold">React · Node.js · Next.js</span>
                  <span className="font-mono text-[11px] text-[#C4E86B]">Lahore</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
