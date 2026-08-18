"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import { Mode } from "@/types";

interface ResultCardProps {
  result: string | null;
  mode: Mode | null;
}

export function ResultCard({ result, mode }: ResultCardProps) {
  const displayResult =
    result || "[ Placeholder Result: AI analysis result will appear here ]";

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      {/* Mode label */}
      <div className="text-center">
        <div className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold tracking-wider rounded-full mb-5">
          {mode === "roast" ? "Hehe 🤌🏻😏" : "✨ Vibe Check"}
        </div>
      </div>

      {/* AI Result */}
      <div
        className="
          text-gray-800
          text-base
          md:text-lg
          leading-relaxed
          
          [&>h3]:text-xl
          [&>h3]:md:text-2xl
          [&>h3]:font-extrabold
          [&>h3]:text-gray-900
          [&>h3]:mt-7
          [&>h3]:mb-3

          [&>p]:mb-4

          [&>ul]:list-disc
          [&>ul]:pl-6
          [&>ul]:mb-5

          [&>li]:mb-2

          [&_strong]:font-bold
          [&_strong]:text-gray-900
        "
      >
        <ReactMarkdown>{displayResult}</ReactMarkdown>
      </div>
    </div>
  );
}

export default ResultCard;
