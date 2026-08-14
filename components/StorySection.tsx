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

export function StorySection({
  previewUrl,
  result,
  mode,
  selectedTemplate,
  onChangeStyle,
  onDownload,
  onShare,
}: StorySectionProps) {
  return (
    <section className="w-full max-w-md mx-auto px-4 my-8 text-center border-t border-gray-200 pt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        Instagram Story Preview
      </h2>
      <p className="text-xs text-gray-500 mb-6">
        [ Placeholder: 9:16 layout frame for Instagram Story creation ]
      </p>

      <StoryPreview
        previewUrl={previewUrl}
        result={result}
        mode={mode}
        templateId={selectedTemplate}
      />

      <StoryActions
        onChangeStyle={onChangeStyle}
        onDownload={onDownload}
        onShare={onShare}
      />
    </section>
  );
}

export default StorySection;
