"use client";

import React from "react";
import { Mode } from "@/types";

interface ResultCardProps {
  result: string | null;
  mode: Mode | null;
}

export function ResultCard({ result, mode }: ResultCardProps) {
  const displayResult =
    result || "[ Placeholder Result: AI analysis result will appear here ]";

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm text-center">
      <div className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded-full uppercase tracking-wider mb-3">
        {mode === "roast" ? "🔥 Roast Result" : "✨ Vibe Check Result"}
      </div>

      <p className="text-gray-800 font-medium text-lg leading-relaxed">
        {displayResult}
      </p>
    </div>
  );
}

export default ResultCard;
