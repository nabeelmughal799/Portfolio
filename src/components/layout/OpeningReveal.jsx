import React, { useEffect } from "react";
import { motion } from "framer-motion";

/**
 * Minimal, theme-matched opening curtain in Midnight Navy (#101827),
 * Ivory (#F8F7F3), and Acid Lime (#C4E86B). Completes in under 1 second
 * so users reach the hero immediately without a jarring loader.
 */
export default function OpeningReveal({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete?.();
    }, 980);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.56, delay: 0.42, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[60] bg-[#101827] flex items-center justify-center pointer-events-none"
    >
      <div className="flex flex-col items-center">
        <div className="overflow-hidden">
          <motion.p
            initial={{ y: "35%", opacity: 1 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F8F7F3]"
          >
            Nabeel Nawaz<span className="text-[#C4E86B]">.</span>
          </motion.p>
        </div>

        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.36, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 block h-[2px] w-24 origin-left bg-[#C4E86B]"
        />
      </div>
    </motion.div>
  );
}
