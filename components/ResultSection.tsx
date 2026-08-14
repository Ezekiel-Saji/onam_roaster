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

export function ResultSection({
  result,
  mode,
  onRegenerate,
  onCreateStory,
}: ResultSectionProps) {
  return (
    <section className="w-full max-w-md mx-auto px-4 my-6">
      <ResultCard result={result} mode={mode} />
      <ResultActions
        resultText={result}
        onRegenerate={onRegenerate}
        onCreateStory={onCreateStory}
      />
    </section>
  );
}

export default ResultSection;
