"use client";

import React from "react";
import { Mode } from "@/types";
import ResultCard from "./ResultCard";
import ResultActions from "./ResultActions";

interface ResultSectionProps {
  result: string | null;
  mode: Mode | null;
  onRegenerate: () => void;
  onCreateStory: () => void;
}

/* Floating petal decoration */
function FloatingPetal({
  style,
  isRoast,
}: {
  style: React.CSSProperties;
  isRoast: boolean;
}) {
  return (
    <div
      className="absolute pointer-events-none select-none text-2xl"
      style={style}
    >
      {isRoast ? "🔥" : "🌸"}
    </div>
  );
}

export function ResultSection({
  result,
  mode,
  onRegenerate,
  onCreateStory,
}: ResultSectionProps) {
  const isRoast = mode === "roast";

  const petals = [
    { top: "8%", left: "4%", animationDelay: "0s", fontSize: "1.1rem" },
    { top: "15%", right: "5%", animationDelay: "0.7s", fontSize: "0.85rem" },
    { top: "40%", left: "2%", animationDelay: "1.3s", fontSize: "0.7rem" },
    { top: "60%", right: "3%", animationDelay: "0.4s", fontSize: "0.9rem" },
    { top: "80%", left: "6%", animationDelay: "1.1s", fontSize: "0.75rem" },
    { top: "85%", right: "7%", animationDelay: "0.2s", fontSize: "1rem" },
  ];

  return (
    <section
      className={`
        relative w-full overflow-hidden
        ${
          isRoast
            ? "bg-gradient-to-b from-[#0d0500] via-[#1a0800] to-[#0d0500]"
            : "bg-gradient-to-b from-[#0c1a0c] via-[#142414] to-[#0c1a0c]"
        }
      `}
    >
      {/* Top kasavu stripe */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, #d4870a, #f5c842, #d4870a, transparent)",
        }}
      />

      {/* Floating petals */}
      {petals.map((p, i) => (
        <FloatingPetal
          key={i}
          isRoast={isRoast}
          style={{
            top: p.top,
            left: (p as { left?: string }).left,
            right: (p as { right?: string }).right,
            fontSize: p.fontSize,
            animation: `float-up ${3 + i * 0.4}s ease-in-out infinite`,
            animationDelay: p.animationDelay,
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 w-full max-w-lg mx-auto px-5 py-10">
        {/* Section header */}
        <div className="text-center mb-6 animate-slide-up-fade">
          <p
            className={`text-xs uppercase tracking-[0.25em] font-semibold mb-1 ${
              isRoast ? "text-orange-400/70" : "text-yellow-400/70"
            }`}
          >
            {isRoast ? "✦ Your Roast Is Ready ✦" : "✦ With Love from AI ✦"}
          </p>
          <h2
            className={`font-onam text-2xl font-bold ${
              isRoast ? "text-orange-100" : "text-yellow-100"
            }`}
          >
            {isRoast ? "ഇതാ നിൻ്റെ Roast 🔥" : "From the Heart 💛"}
          </h2>
        </div>

        {/* Result Card */}
        <ResultCard result={result} mode={mode} />

        {/* Action Buttons */}
        <ResultActions
          resultText={result}
          mode={mode}
          onRegenerate={onRegenerate}
          onCreateStory={onCreateStory}
        />
      </div>

      {/* Bottom kasavu stripe */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, #d4870a, #f5c842, #d4870a, transparent)",
        }}
      />
    </section>
  );
}

export default ResultSection;
