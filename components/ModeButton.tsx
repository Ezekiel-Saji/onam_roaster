"use client";

import React from "react";
import { Mode } from "@/types";

interface ModeButtonProps {
  mode: Mode;
  label: string;
  sublabel?: string;
  icon?: string;
  disabled?: boolean;
  isSelected?: boolean;
  onClick: (mode: Mode) => void;
}

export function ModeButton({
  mode,
  label,
  sublabel,
  icon,
  disabled = false,
  isSelected = false,
  onClick,
}: ModeButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onClick(mode)}
      className={`w-full flex-1 p-4 rounded-xl border-2 text-left sm:text-center transition-all ${
        isSelected
          ? "border-amber-600 bg-amber-50 shadow-md ring-2 ring-amber-400"
          : "border-gray-200 bg-white hover:border-amber-300 hover:bg-amber-50/50 shadow-sm"
      } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <div className="flex sm:flex-col items-center justify-center space-x-3 sm:space-x-0 sm:space-y-2">
        {icon && <span className="text-3xl">{icon}</span>}
        <div>
          <div className="font-bold text-gray-900 text-lg">{label}</div>
          {sublabel && (
            <div className="text-xs text-gray-500 font-normal">{sublabel}</div>
          )}
        </div>
      </div>
    </button>
  );
}

export default ModeButton;
