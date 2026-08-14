"use client";

import React, { useState } from "react";

interface ResultActionsProps {
  resultText: string | null;
  onRegenerate: () => void;
  onCreateStory: () => void;
}

export function ResultActions({
  resultText,
  onRegenerate,
  onCreateStory,
}: ResultActionsProps) {
  const [copied, setCopied] = useState(false);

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

  return (
    <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
      <button
        type="button"
        onClick={onRegenerate}
        className="w-full sm:w-auto px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        🔄 Regenerate
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="w-full sm:w-auto px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        {copied ? "✓ Copied!" : "📋 Copy"}
      </button>

      <button
        type="button"
        onClick={onCreateStory}
        className="w-full sm:w-auto px-6 py-2 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm transition-colors"
      >
        🎨 Create Story
      </button>
    </div>
  );
}

export default ResultActions;
