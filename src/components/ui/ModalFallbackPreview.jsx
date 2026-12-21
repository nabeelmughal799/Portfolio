import React from "react";
import { AlertCircle, CloudOff } from "lucide-react";

/**
 * Honest editorial fallback preview used when a deployed app cannot be
 * accessed publicly (never presented as an actual screenshot).
 */
export default function ModalFallbackPreview({ domainLabel }) {
  return (
    <div
      role="img"
      aria-label="Fallback placeholder: Modal Streamlit app is currently unavailable publicly"
      className="relative w-full min-h-[260px] rounded-xl bg-[#182235] border border-[#F8F7F3]/12 overflow-hidden flex flex-col justify-between p-5 bg-drafting-dark"
    >
      {/* Top chrome bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] font-medium text-[#C4E86B] bg-[#C4E86B]/10 border border-[#C4E86B]/25 rounded-full px-3 py-1">
          <CloudOff className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Fallback Preview · Not a Screenshot</span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#F8F7F3]/20" />
          <span className="w-2 h-2 rounded-full bg-[#F8F7F3]/20" />
          <span className="w-2 h-2 rounded-full bg-[#6258E8]/70" />
        </div>
      </div>

      {/* Subtle architectural schematic */}
      <div className="my-5 flex flex-col items-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#6258E8]/18 border border-[#6258E8]/40 flex items-center justify-center mb-3 text-[#C4E86B]">
          <AlertCircle className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-semibold text-[#F8F7F3] tracking-tight">
          Live Preview Unavailable
        </p>
        <p className="mt-1.5 text-xs sm:text-[13px] text-[#B6BCC8] max-w-xs leading-relaxed">
          Streamlit Cloud currently redirects this URL to a Not Found / sign-in
          page, so no live screenshot could be verified.
        </p>
      </div>

      {/* Bottom URL strip */}
      <div className="pt-3 border-t border-[#F8F7F3]/10 flex items-center justify-between gap-2 text-[11px] text-[#9CA3AF]">
        <span className="truncate font-mono">{domainLabel}</span>
        <span className="shrink-0 uppercase tracking-wider text-[10px] text-[#9CA3AF]">
          HTTP 404
        </span>
      </div>
    </div>
  );
}
