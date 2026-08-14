"use client";

import React from "react";
import { Mode } from "@/types";
import ModeButton from "./ModeButton";

interface ModeSelectorProps {
  selectedMode: Mode | null;
  loading: boolean;
  disabled?: boolean;
  onSelectMode: (mode: Mode) => void;
}

export function ModeSelector({
  selectedMode,
  loading,
  disabled = false,
  onSelectMode,
}: ModeSelectorProps) {
  return (
    <section className="w-full max-w-md mx-auto px-4 my-6">
      <h2 className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
        What do you want to know?
      </h2>

      <div className="flex flex-col sm:flex-row gap-4">
        <ModeButton
          mode="roast"
          label="🔥 ROAST ME"
          sublabel="Unfiltered Onam humor"
          icon="🔥"
          isSelected={selectedMode === "roast"}
          disabled={disabled || loading}
          onClick={onSelectMode}
        />

        <ModeButton
          mode="vibe"
          label="✨ CHECK VIBE"
          sublabel="Authentic festival energy"
          icon="✨"
          isSelected={selectedMode === "vibe"}
          disabled={disabled || loading}
          onClick={onSelectMode}
        />
      </div>
    </section>
  );
}

export default ModeSelector;
