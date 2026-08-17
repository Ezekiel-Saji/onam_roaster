"use client";

import React from "react";
import { Mode, StoryTemplate } from "@/types";
import StoryPreview from "./StoryPreview";
import StoryActions from "./StoryActions";

interface StorySectionProps {
  previewUrl: string | null;
  result: string | null;
  mode: Mode | null;
  selectedTemplate: StoryTemplate | null;
  onChangeStyle: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

const TEMPLATES = ["Default", "Kasavu Gold", "Floral Pookalam", "Onam Classic"];

const TEMPLATE_ICONS: Record<string, string> = {
  Default: "🔥",
  "Kasavu Gold": "✨",
  "Floral Pookalam": "🌸",
  "Onam Classic": "🏵️",
};

export function StorySection({
  previewUrl,
  result,
  mode,
  selectedTemplate,
  onChangeStyle,
  onDownload,
  onShare,
}: StorySectionProps) {
  const current = selectedTemplate || "Default";

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0c0c08] via-[#141410] to-[#0c0c08]">
      {/* Top kasavu stripe */}
      <div
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, #d4870a, #f5c842, #d4870a, transparent)",
        }}
      />

      <div className="relative z-10 w-full max-w-lg mx-auto px-5 py-10 animate-slide-up-fade">
        {/* Header */}
        <div className="text-center mb-6">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-yellow-400/60 mb-1">
            ✦ Story Preview ✦
          </p>
          <h2 className="font-onam text-2xl font-bold text-yellow-100">
            Your Instagram Story
          </h2>
          <p className="mt-1 text-xs text-white/40">
            9:16 · Ready to share
          </p>
        </div>

        {/* Template switcher pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl}
              type="button"
              onClick={onChangeStyle}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                border transition-all duration-200
                ${
                  tpl === current
                    ? "border-yellow-500 bg-yellow-500/20 text-yellow-200 scale-105"
                    : "border-white/10 bg-white/5 text-white/40 hover:border-white/30 hover:text-white/70"
                }
              `}
            >
              <span>{TEMPLATE_ICONS[tpl]}</span>
              <span>{tpl}</span>
            </button>
          ))}
        </div>

        {/* Phone frame preview */}
        <StoryPreview
          previewUrl={previewUrl}
          result={result}
          mode={mode}
          templateId={current}
        />

        {/* Actions */}
        <StoryActions
          onChangeStyle={onChangeStyle}
          onDownload={onDownload}
          onShare={onShare}
        />

        {/* Disclaimer */}
        <p className="text-center text-[10px] text-white/25 mt-6 leading-relaxed">
          Download and share on Instagram Stories · Tag us{" "}
          <span className="text-yellow-400/50">@iedcrec</span>
        </p>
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

export default StorySection;
