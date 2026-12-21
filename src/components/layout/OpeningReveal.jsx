import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Theme-matched opening reveal in Midnight Navy (#101827), Ivory (#F8F7F3),
 * and Acid Lime (#C4E86B). Mirrors the hero's architectural ring motif and
 * fades out cleanly into the hero in ~1.1s.
 */
export default function OpeningReveal({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 760);
    const doneTimer = setTimeout(() => onComplete?.(), 1180);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: fading ? 0 : 1 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[60] flex items-center justify-center pointer-events-none"
      style={{
        background:
          "radial-gradient(60% 50% at 50% 45%, #182235 0%, #101827 100%)"
      }}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Circular ring drawing around NN monogram */}
        <div className="relative w-24 h-24 sm:w-[104px] sm:h-[104px] flex items-center justify-center">
          <svg
            viewBox="0 0 108 108"
            className="absolute inset-0 w-full h-full -rotate-90"
          >
            <circle
              cx="54"
              cy="54"
              r="48"
              fill="none"
              stroke="rgba(248, 247, 243, 0.08)"
              strokeWidth="1.5"
            />
            <motion.circle
              cx="54"
              cy="54"
              r="48"
              fill="none"
              stroke="#C4E86B"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <motion.span
            initial={{ opacity: 0.6, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#C4E86B]"
          >
            NN
          </motion.span>
        </div>

        {/* Uppercase name label */}
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans text-[12px] font-semibold uppercase tracking-[0.3em] text-[#A8B0BE]"
        >
          Nabeel Nawaz
        </motion.p>

        {/* Thin progress track */}
        <div className="w-36 h-[2px] rounded-full bg-[#F8F7F3]/10 overflow-hidden">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C4E86B] to-transparent"
          />
        </div>
      </div>
    </motion.div>
  );
}
