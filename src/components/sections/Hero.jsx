import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { profileData } from "../../data/profileData";
import GitHubIcon from "../ui/GitHubIcon";

const VERIFIED_TECH = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "MongoDB",
  "SQL",
  "Python",
  "Streamlit",
  "C++",
  "Git & GitHub"
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const reveal = (delay = 0, y = 18) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.65,
            delay: 0.72 + delay,
            ease: [0.22, 1, 0.36, 1]
          }
        };

  return (
    <>
      <section
        id="top"
        className="relative bg-[#101827] text-[#F8F7F3] min-h-[700px] lg:min-h-[640px] h-[100svh] max-h-[960px] flex flex-col justify-end overflow-hidden"
      >
        {/* Layer 1: Architectural Backdrop (vertical drafting hairlines + faint reticle) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 55% at 50% 42%, #182235 0%, #101827 100%)"
          }}
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full opacity-60"
          >
            {/* Vertical architectural columns framing the portrait */}
            <line x1="230" y1="0" x2="230" y2="900" stroke="rgba(196,232,107,0.14)" strokeWidth="1" />
            <line x1="395" y1="0" x2="395" y2="900" stroke="rgba(248,247,243,0.06)" strokeWidth="1" />
            <line x1="1045" y1="0" x2="1045" y2="900" stroke="rgba(248,247,243,0.06)" strokeWidth="1" />
            <line x1="1210" y1="0" x2="1210" y2="900" stroke="rgba(196,232,107,0.14)" strokeWidth="1" />

            {/* Subtle horizontal datum lines */}
            <line x1="0" y1="150" x2="1440" y2="150" stroke="rgba(248,247,243,0.05)" strokeWidth="1" />
            <line x1="0" y1="620" x2="1440" y2="620" stroke="rgba(196,232,107,0.08)" strokeWidth="1" />

            {/* Faint centered concentric reticle behind portrait */}
            <circle
              cx="720"
              cy="415"
              r="265"
              fill="none"
              stroke="rgba(248,247,243,0.07)"
              strokeWidth="1"
            />
            <circle
              cx="720"
              cy="415"
              r="340"
              fill="none"
              stroke="rgba(196,232,107,0.06)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </svg>
        </div>

        {/* Layer 2: Soft ambient glow behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[480px] h-[360px] sm:h-[480px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(196, 232, 107, 0.12) 0%, rgba(98, 88, 232, 0.08) 45%, transparent 72%)"
          }}
        />

        {/* Layer 3: Giant Background Display Wordmark behind portrait */}
        <motion.div
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none absolute inset-x-0 top-[76px] sm:top-[88px] lg:top-[11.5vh] flex justify-center overflow-hidden z-[5]"
        >
          <span
            className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.84] text-[clamp(4.8rem,19.5vw,21rem)] whitespace-nowrap"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(248,247,243,0.92) 0%, rgba(248,247,243,0.72) 55%, rgba(196,232,107,0.42) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            NABEEL
          </span>
        </motion.div>

        {/* Layer 4: Centered Personal Portrait anchored to hero floor */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-[38%] sm:bottom-[32%] lg:bottom-0 flex justify-center z-10"
        >
          <img
            src={profileData.profileImage}
            alt={`${profileData.name} — ${profileData.role}`}
            width={510}
            height={489}
            fetchPriority="high"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 68%, rgba(0,0,0,0.85) 82%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 68%, rgba(0,0,0,0.85) 82%, transparent 100%)"
            }}
            className="h-[370px] sm:h-[440px] lg:h-[min(75vh,690px)] w-auto max-w-[92vw] object-contain object-bottom select-none drop-shadow-[0_28px_56px_rgba(0,0,0,0.5)]"
          />
        </motion.div>

        {/* Seamless bottom fade integrating portrait with Midnight Navy floor & ensuring text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] lg:h-[38%] z-[15]"
          style={{
            background:
              "linear-gradient(to top, #101827 28%, rgba(16, 24, 39, 0.9) 56%, rgba(16, 24, 39, 0.38) 82%, transparent 100%)"
          }}
        />

        {/* Layer 5: Foreground Split Copy & CTAs */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-8 sm:pb-11 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-end gap-8">
            {/* Left Column: Eyebrow, Headline, Intro, CTAs */}
            <div className="max-w-[540px]">
              <motion.div
                {...reveal(0)}
                className="flex items-center gap-3 mb-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#C4E86B]"
              >
                <span className="w-7 h-[2px] bg-[#C4E86B] shrink-0" aria-hidden="true" />
                <span>{profileData.role} · {profileData.location}</span>
              </motion.div>

              <motion.h1
                {...reveal(0.06, 20)}
                className="font-display font-bold uppercase tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,3.35vw,3.3rem)] drop-shadow-[0_2px_20px_rgba(16,24,39,0.65)]"
              >
                <span className="block text-[#F8F7F3]">I build digital</span>
                <span className="block text-[#C4E86B]">experiences that work.</span>
              </motion.h1>

              <motion.p
                {...reveal(0.12)}
                className="mt-4 max-w-[42ch] text-[15px] sm:text-[16.5px] text-[#C7CCD6] leading-[1.6]"
              >
                {profileData.heroIntro}
              </motion.p>

              <motion.div
                {...reveal(0.18)}
                className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => scrollTo("#projects")}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] sm:min-h-[52px] px-6 sm:px-7 rounded-full bg-[#C4E86B] hover:bg-[#B1D952] text-[#101827] text-[15px] font-bold shadow-[0_14px_32px_-12px_rgba(196,232,107,0.45)] transition-colors cursor-pointer"
                >
                  <span>View My Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo("#contact")}
                  className="inline-flex items-center justify-center min-h-[48px] sm:min-h-[52px] px-6 sm:px-7 rounded-full bg-[#182235]/70 backdrop-blur-md border border-[#F8F7F3]/18 hover:border-[#C4E86B]/55 text-[#F8F7F3] text-[15px] font-semibold transition-colors cursor-pointer"
                >
                  <span>Let&apos;s Talk</span>
                </button>
              </motion.div>
            </div>

            {/* Right Column: Availability Status, Summary & Quick Links (Desktop) */}
            <motion.aside
              {...reveal(0.2)}
              className="hidden lg:flex flex-col items-start gap-4 max-w-[300px] justify-self-end"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#182235]/75 backdrop-blur-md border border-[#F8F7F3]/14 text-[13px] font-medium text-[#F8F7F3]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C4E86B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4E86B]" />
                </span>
                <span>{profileData.availability}</span>
              </div>

              <p className="text-[14.5px] leading-[1.6] text-[#A8B0BE]">
                <strong className="text-[#F8F7F3] font-semibold">
                  {profileData.heroSideLead}
                </strong>{" "}
                {profileData.heroSideBody}
              </p>

              <div className="flex items-center gap-2.5">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-[#182235]/75 backdrop-blur-md border border-[#F8F7F3]/16 hover:border-[#C4E86B]/55 text-[#F8F7F3] hover:text-[#C4E86B] transition-colors"
                >
                  <GitHubIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Send email to Nabeel Nawaz"
                  className="w-11 h-11 rounded-full inline-flex items-center justify-center bg-[#182235]/75 backdrop-blur-md border border-[#F8F7F3]/16 hover:border-[#C4E86B]/55 text-[#F8F7F3] hover:text-[#C4E86B] transition-colors"
                >
                  <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Horizontal Technology Ticker */}
      <div
        aria-label="Technologies I work with"
        className="bg-[#0D1524] border-y border-[#F8F7F3]/10 py-8 sm:py-10"
      >
        <p className="text-center text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#8791A3] mb-5 px-4">
          Technologies I Work With
        </p>

        <div className="marquee-wrapper marquee-mask overflow-hidden flex select-none">
          {[0, 1].map((copyIdx) => (
            <ul
              key={copyIdx}
              aria-hidden={copyIdx === 1}
              className="marquee-track flex shrink-0 items-center gap-7 sm:gap-11 pr-7 sm:pr-11"
            >
              {VERIFIED_TECH.map((tech) => (
                <li key={`${copyIdx}-${tech}`} className="flex items-center gap-7 sm:gap-11">
                  <span className="font-display text-lg sm:text-[22px] font-bold tracking-[-0.01em] text-[#F8F7F3]/60 hover:text-[#F8F7F3] transition-colors whitespace-nowrap">
                    {tech}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-1.5 h-1.5 rotate-45 bg-[#C4E86B]/65 shrink-0"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
