"use client";

import React from "react";

interface StoryActionsProps {
  onChangeStyle?: () => void;
  onDownload?: () => void;
  onShare?: () => void;
  isDownloading?: boolean;
  isSharing?: boolean;
}

export function StoryActions({
  onChangeStyle,
  onDownload,
  onShare,
  isDownloading = false,
  isSharing = false,
}: StoryActionsProps) {
  return (
    <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center items-center">
      <button
        type="button"
        onClick={onChangeStyle}
        className="w-full sm:w-auto px-4 py-2.5 text-sm font-semibold text-gray-800 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl transition-all shadow-sm flex items-center justify-center space-x-2 active:scale-95"
      >
        <span>🎨</span>
        <span>Change Style</span>
      </button>

      <button
        type="button"
        onClick={onDownload}
        disabled={isDownloading}
        className="w-full sm:w-auto px-5 py-2.5 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-700 disabled:opacity-50 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2 active:scale-95"
      >
        {isDownloading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span>Exporting HD Story...</span>
          </>
        ) : (
          <>
            <span>⬇️</span>
            <span>Download Story</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={onShare}
        disabled={isSharing}
        className="w-full sm:w-auto px-4 py-2.5 text-sm font-semibold text-amber-950 bg-amber-200 hover:bg-amber-300 border border-amber-400/50 disabled:opacity-50 rounded-xl transition-all shadow-sm flex items-center justify-center space-x-2 active:scale-95"
      >
        {isSharing ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-amber-900"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span>Preparing Share...</span>
          </>
        ) : (
          <>
            <span>📲</span>
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}

export default StoryActions;
