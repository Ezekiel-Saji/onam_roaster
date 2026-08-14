"use client";

import React from "react";
import { Mode } from "@/types";

interface StoryPreviewProps {
  previewUrl: string | null;
  result: string | null;
  mode: Mode | null;
  templateId?: string | null;
}

export function StoryPreview({
  previewUrl,
  result,
  mode,
  templateId,
}: StoryPreviewProps) {
  return (
    <div className="w-full max-w-xs mx-auto aspect-[9/16] bg-gray-900 border-4 border-amber-500/40 rounded-2xl overflow-hidden shadow-2xl relative flex flex-col justify-between p-4 text-white">
      {/* Decorative Area Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none z-0" />
      <div className="absolute top-2 right-2 text-xs bg-amber-500/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded z-10 font-mono">
        Template: {templateId || "Default"}
      </div>

      {/* Top Branding Placeholder */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-amber-500 rounded text-xs font-bold flex items-center justify-center text-black">
            IEDC
          </div>
          <span className="text-xs font-bold tracking-wide uppercase">
            Onam Unfiltered
          </span>
        </div>
        <span className="text-xs opacity-75">
          {mode === "roast" ? "🔥 Roast" : "✨ Vibe"}
        </span>
      </div>

      {/* Uploaded Photo Display */}
      <div className="relative z-10 my-auto w-full aspect-square bg-gray-800 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center">
        {previewUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={previewUrl}
            alt="Story Preview"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-xs text-gray-400">[ Photo Placeholder ]</div>
        )}
      </div>

      {/* Generated Text & Bottom Decorative / Footer Placeholder */}
      <div className="relative z-10 space-y-2 bg-black/60 backdrop-blur-sm p-3 rounded-xl border border-white/10 text-center">
        <p className="text-xs font-medium leading-snug line-clamp-4">
          {result || "[ Generated Result Text Placeholder ]"}
        </p>
        <div className="text-[10px] text-amber-300/80 font-sans tracking-wider">
          #OnamUnfiltered • IEDC Onam 2026
        </div>
      </div>
    </div>
  );
}

export default StoryPreview;
