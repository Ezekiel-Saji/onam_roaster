"use client";

import React from "react";
import { Mode } from "@/types";

interface LoadingStateProps {
  mode: Mode | null;
}

export function LoadingState({ mode }: LoadingStateProps) {
  const isRoast = mode === "roast";

  return (
    <section className="w-full max-w-md mx-auto px-4 my-8 text-center border border-amber-200 bg-amber-50/50 rounded-xl p-6">
      <div className="text-2xl font-bold text-amber-800 mb-2">
        {isRoast ? "🔥 Cooking your Roast..." : "✨ Analyzing your Onam Vibe..."}
      </div>

      <p className="text-sm text-gray-600">
        {isRoast
          ? "[ Placeholder Loading Text: Inspecting Kasavu shirt & Sadhya readiness... ]"
          : "[ Placeholder Loading Text: Calculating Pookalam symmetry & Payasam sweetness... ]"}
      </p>

      <div className="mt-4 text-xs text-amber-600 font-mono">
        (Loading State Placeholder)
      </div>
    </section>
  );
}

export default LoadingState;
