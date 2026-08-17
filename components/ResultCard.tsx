"use client";

import React, { useEffect, useState } from "react";
import { Mode } from "@/types";

interface ResultCardProps {
  result: string | null;
  mode: Mode | null;
}

/* Decorative SVG flower/lotus for corners */
function FloralAccent({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Simple 8-petal flower */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
        <ellipse
          key={i}
          cx="30"
          cy="30"
          rx="6"
          ry="14"
          fill="currentColor"
          opacity="0.55"
          transform={`rotate(${deg} 30 30)`}
        />
      ))}
      <circle cx="30" cy="30" r="6" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

/* Pookalam ring SVG */
function PookalamRing({ isRoast }: { isRoast: boolean }) {
  return (
    <div className="flex items-center justify-center mb-4">
      <div
        className={`relative w-14 h-14 ${
          isRoast ? "text-orange-400" : "text-yellow-400"
        } animate-spin-slow`}
      >
        <FloralAccent className="w-full h-full" />
      </div>
    </div>
  );
}

export function ResultCard({ result, mode }: ResultCardProps) {
  const isRoast = mode === "roast";
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const fullText =
    result || "[ AI result will appear here once generated. ]";

  /* Typewriter effect */
  useEffect(() => {
    setDisplayed("");
    setDone(false);
    if (!fullText) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <div
      className={`
        relative w-full rounded-2xl overflow-hidden kasavu-border
        ${isRoast ? "animate-pulse-glow" : "animate-pulse-glow-heart"}
        animate-slide-up-fade
      `}
    >
      {/* Background */}
      <div
        className={`
          absolute inset-0 
          ${
            isRoast
              ? "bg-gradient-to-br from-[#1c0a00] via-[#2e0e03] to-[#3d1505]"
              : "bg-gradient-to-br from-[#1a2e1a] via-[#223d1c] to-[#2a4a1e]"
          }
        `}
      />

      {/* Decorative floral corners */}
      <FloralAccent
        className={`absolute top-2 left-2 w-10 h-10 opacity-20 ${
          isRoast ? "text-orange-500" : "text-yellow-400"
        }`}
      />
      <FloralAccent
        className={`absolute top-2 right-2 w-10 h-10 opacity-20 ${
          isRoast ? "text-orange-500" : "text-yellow-400"
        }`}
      />
      <FloralAccent
        className={`absolute bottom-2 left-2 w-10 h-10 opacity-20 ${
          isRoast ? "text-orange-500" : "text-yellow-400"
        } rotate-180`}
      />
      <FloralAccent
        className={`absolute bottom-2 right-2 w-10 h-10 opacity-20 ${
          isRoast ? "text-orange-500" : "text-yellow-400"
        } rotate-180`}
      />

      {/* Content */}
      <div className="relative z-10 p-7 text-center">
        {/* Pookalam ring */}
        <PookalamRing isRoast={isRoast} />

        {/* Mode badge */}
        <div
          className={`
            inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-5
            ${
              isRoast
                ? "bg-orange-500/20 text-orange-300 border border-orange-500/40"
                : "bg-yellow-500/20 text-yellow-300 border border-yellow-500/40"
            }
          `}
        >
          {isRoast ? "🔥" : "💛"}
          <span>{isRoast ? "Roast Result" : "From the Heart"}</span>
        </div>

        {/* Kasavu divider */}
        <div
          className={`h-px w-3/4 mx-auto mb-6 ${
            isRoast
              ? "bg-gradient-to-r from-transparent via-orange-500 to-transparent"
              : "bg-gradient-to-r from-transparent via-yellow-400 to-transparent"
          }`}
        />

        {/* Result text */}
        <div
          className={`
            font-onam text-lg md:text-xl leading-relaxed min-h-[80px]
            ${isRoast ? "text-orange-50" : "text-yellow-50"}
          `}
        >
          {displayed}
          {/* Typewriter cursor */}
          {!done && (
            <span
              className={`inline-block w-0.5 h-5 ml-0.5 align-middle ${
                isRoast ? "bg-orange-400" : "bg-yellow-400"
              }`}
              style={{ animation: "blink 0.8s step-end infinite" }}
            />
          )}
        </div>

        {/* Bottom kasavu line */}
        <div
          className={`h-px w-1/2 mx-auto mt-6 ${
            isRoast
              ? "bg-gradient-to-r from-transparent via-orange-500/60 to-transparent"
              : "bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent"
          }`}
        />

        {/* IEDC tag */}
        <p className="mt-3 text-[10px] tracking-widest uppercase opacity-40 text-white">
          IEDC · Onam Unfiltered
        </p>
      </div>
    </div>
  );
}

export default ResultCard;
