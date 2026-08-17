"use client";

import React, { useRef } from "react";

interface StoryActionsProps {
  storyRef?: React.RefObject<HTMLDivElement | null>;
  onChangeStyle: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

export function StoryActions({
  onChangeStyle,
  onDownload,
  onShare,
}: StoryActionsProps) {
  const goldGrad = "linear-gradient(135deg, #a0620a, #f5c842, #a0620a)";

  return (
    <div className="mt-6 flex flex-col gap-3 items-center animate-slide-up-fade delay-200">
      {/* Change style button */}
      <button
        type="button"
        onClick={onChangeStyle}
        className="
          group w-full max-w-xs flex items-center justify-center gap-2
          px-5 py-2.5 rounded-xl text-sm font-semibold
          border border-yellow-700/50 bg-yellow-950/40 text-yellow-200
          hover:bg-yellow-900/50 hover:border-yellow-600
          transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
        "
      >
        <svg
          className="w-4 h-4 group-hover:rotate-90 transition-transform duration-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
        </svg>
        Change Style
      </button>

      {/* Download — hero CTA */}
      <button
        type="button"
        onClick={onDownload}
        className="
          group relative w-full max-w-xs flex items-center justify-center gap-2
          px-7 py-3 rounded-xl text-sm font-bold text-[#1a0a00]
          overflow-hidden transition-all duration-200
          hover:scale-[1.04] active:scale-[0.98]
          shadow-lg
        "
        style={{
          background: goldGrad,
          backgroundSize: "200% auto",
          boxShadow: "0 4px 24px rgba(212,135,10,0.5)",
        }}
      >
        {/* Shimmer */}
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background:
              "linear-gradient(105deg, transparent 30%, rgba(255,255,200,0.5) 50%, transparent 70%)",
            backgroundSize: "200% auto",
            animation: "shimmer 1.2s linear infinite",
          }}
        />
        <svg
          className="relative z-10 w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" />
          <polyline points="7 10 12 15 17 10" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="12" y1="15" x2="12" y2="3" strokeLinecap="round" />
        </svg>
        <span className="relative z-10">Download Story</span>
      </button>

      {/* Share to Instagram */}
      <button
        type="button"
        onClick={onShare}
        className="
          group w-full max-w-xs flex items-center justify-center gap-2
          px-5 py-2.5 rounded-xl text-sm font-semibold
          border border-pink-700/40 bg-pink-950/30 text-pink-300
          hover:bg-pink-900/40 hover:border-pink-600
          transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
        "
      >
        {/* Instagram icon */}
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
        Share to Instagram
      </button>
    </div>
  );
}

export default StoryActions;
