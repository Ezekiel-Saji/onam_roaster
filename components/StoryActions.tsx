"use client";

import React from "react";
import { exportStory } from "@/lib/story";

interface StoryActionsProps {
  onChangeStyle?: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

export function StoryActions({
  onChangeStyle,
  onDownload,
  onShare,
}: StoryActionsProps) {
  const handleDownloadDefault = async () => {
    if (onDownload) {
      onDownload();
    } else {
      await exportStory();
      alert("Placeholder: Downloading story canvas image...");
    }
  };

  const handleShareDefault = () => {
    if (onShare) {
      onShare();
    } else {
      alert("Placeholder: Native share / Instagram export trigger...");
    }
  };

  return (
    <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
      <button
        type="button"
        onClick={onChangeStyle}
        className="w-full sm:w-auto px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
      >
        🎨 Change Style
      </button>

      <button
        type="button"
        onClick={handleDownloadDefault}
        className="w-full sm:w-auto px-4 py-2 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm transition-colors"
      >
        ⬇️ Download Story
      </button>

      <button
        type="button"
        onClick={handleShareDefault}
        className="w-full sm:w-auto px-4 py-2 text-sm font-semibold text-gray-800 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors"
      >
        📲 Share
      </button>
    </div>
  );
}

export default StoryActions;
