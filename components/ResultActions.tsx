"use client";

import React, { useState } from "react";

interface ResultActionsProps {
  resultText: string | null;
  mode: "roast" | "vibe" | null;
  onRegenerate: () => void;
  onCreateStory: () => void;
}

export function ResultActions({
  resultText,
  mode,
  onRegenerate,
  onCreateStory,
}: ResultActionsProps) {
  const [copied, setCopied] = useState(false);
  const isRoast = mode === "roast";

  const handleCopy = async () => {
    if (resultText && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(resultText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy text: ", err);
      }
    }
  };

  const accentGold = "linear-gradient(135deg, #a0620a, #f5c842, #a0620a)";

  return (
    <div className="mt-5 flex flex-col sm:flex-row gap-3 items-center justify-center animate-slide-up-fade delay-200">
      {/* Regenerate */}
      <button
        type="button"
        onClick={onRegenerate}
        className={`
          group relative w-full sm:w-auto px-5 py-2.5 text-sm font-semibold rounded-xl
          border transition-all duration-200 overflow-hidden
          ${
            isRoast
              ? "border-orange-800 bg-orange-950/60 text-orange-200 hover:bg-orange-900/80 hover:border-orange-600"
              : "border-green-800 bg-green-950/60 text-green-200 hover:bg-green-900/80 hover:border-green-600"
          }
          hover:scale-[1.03] active:scale-[0.98]
        `}
      >
        <span className="relative z-10 flex items-center gap-2">
          <svg
            className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 4v6h6M20 20v-6h-6" />
            <path d="M4.93 19.07A10 10 0 1 1 19.07 4.93" />
          </svg>
          Regenerate
        </span>
      </button>

      {/* Copy */}
      <button
        type="button"
        onClick={handleCopy}
        className={`
          group relative w-full sm:w-auto px-5 py-2.5 text-sm font-semibold rounded-xl
          border transition-all duration-200
          ${
            copied
              ? "border-emerald-500 bg-emerald-950/60 text-emerald-300"
              : isRoast
              ? "border-orange-800 bg-orange-950/60 text-orange-200 hover:bg-orange-900/80 hover:border-orange-600"
              : "border-green-800 bg-green-950/60 text-green-200 hover:bg-green-900/80 hover:border-green-600"
          }
          hover:scale-[1.03] active:scale-[0.98]
        `}
      >
        <span className="flex items-center gap-2">
          {copied ? (
            <>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy
            </>
          )}
        </span>
      </button>

      {/* Create Story — Hero CTA */}
      <button
        type="button"
        onClick={onCreateStory}
        className="
          group relative w-full sm:w-auto px-7 py-2.5 text-sm font-bold rounded-xl
          text-[#1a0a00] overflow-hidden
          hover:scale-[1.05] active:scale-[0.98]
          transition-all duration-200
          shadow-lg
        "
        style={{
          background: accentGold,
          backgroundSize: "200% auto",
          boxShadow: "0 4px 24px rgba(212, 135, 10, 0.5)",
        }}
      >
        {/* Shimmer overlay */}
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(105deg, transparent 30%, rgba(255,255,200,0.45) 50%, transparent 70%)",
            backgroundSize: "200% auto",
            animation: "shimmer 1.2s linear infinite",
          }}
        />
        <span className="relative z-10 flex items-center gap-2">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <path d="M8 21h8M12 17v4" />
          </svg>
          Create Story
        </span>
      </button>
    </div>
  );
}

export default ResultActions;
