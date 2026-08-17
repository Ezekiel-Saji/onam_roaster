"use client";

import React from "react";
import { Mode } from "@/types";

interface StoryPreviewProps {
  previewUrl: string | null;
  result: string | null;
  mode: Mode | null;
  templateId?: string | null;
}

/* Template configs */
const TEMPLATES: Record<
  string,
  {
    bg: string;
    accent: string;
    textColor: string;
    borderColor: string;
    tag: string;
  }
> = {
  Default: {
    bg: "linear-gradient(180deg, #1a0a00 0%, #3d1505 40%, #1a0a00 100%)",
    accent: "#f5c842",
    textColor: "#fff8e8",
    borderColor: "rgba(212,135,10,0.6)",
    tag: "🔥",
  },
  "Kasavu Gold": {
    bg: "linear-gradient(180deg, #1a1000 0%, #3a2800 40%, #1a1000 100%)",
    accent: "#f5c842",
    textColor: "#fff9e0",
    borderColor: "rgba(245,200,66,0.6)",
    tag: "✨",
  },
  "Floral Pookalam": {
    bg: "linear-gradient(180deg, #0c1a0c 0%, #1a3a1a 40%, #0c1a0c 100%)",
    accent: "#7ed98a",
    textColor: "#f0ffe0",
    borderColor: "rgba(126,217,138,0.5)",
    tag: "🌸",
  },
  "Onam Classic": {
    bg: "linear-gradient(180deg, #1a0808 0%, #3a1010 40%, #1a0808 100%)",
    accent: "#ff9933",
    textColor: "#fff3e0",
    borderColor: "rgba(255,153,51,0.5)",
    tag: "🏵️",
  },
};

/* Floral border SVG overlay */
function FloralBorderOverlay({ accent }: { accent: string }) {
  const flowers = [
    { cx: 15, cy: 12 },
    { cx: 85, cy: 12 },
    { cx: 15, cy: 88 },
    { cx: 85, cy: 88 },
    { cx: 50, cy: 5 },
    { cx: 50, cy: 95 },
  ];
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
    >
      {flowers.map((f, i) => (
        <g key={i}>
          {[0, 60, 120, 180, 240, 300].map((deg, j) => (
            <ellipse
              key={j}
              cx={f.cx}
              cy={f.cy}
              rx="2.2"
              ry="5"
              fill={accent}
              opacity="0.55"
              transform={`rotate(${deg} ${f.cx} ${f.cy})`}
            />
          ))}
          <circle cx={f.cx} cy={f.cy} r="2" fill={accent} opacity="0.8" />
        </g>
      ))}
      {/* Kasavu border lines */}
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        rx="4"
        ry="4"
        fill="none"
        stroke={accent}
        strokeWidth="0.6"
        opacity="0.4"
      />
      <rect
        x="5"
        y="5"
        width="90"
        height="90"
        rx="3"
        ry="3"
        fill="none"
        stroke={accent}
        strokeWidth="0.25"
        opacity="0.25"
      />
    </svg>
  );
}

export function StoryPreview({
  previewUrl,
  result,
  mode,
  templateId,
}: StoryPreviewProps) {
  const tpl = TEMPLATES[templateId || "Default"] || TEMPLATES["Default"];
  const isRoast = mode === "roast";

  return (
    /* Phone frame outer */
    <div className="flex justify-center">
      <div
        className="
          relative w-56 rounded-[2.5rem] p-2
          bg-gradient-to-b from-gray-800 to-gray-900
          shadow-[0_0_0_3px_#333,0_20px_60px_rgba(0,0,0,0.7)]
        "
        style={{ aspectRatio: "9/19.5" }}
      >
        {/* Phone notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-gray-900 rounded-full z-30 flex items-center justify-center gap-1">
          <div className="w-2 h-2 rounded-full bg-gray-800 border border-gray-700" />
          <div className="w-1.5 h-1.5 rounded-full bg-gray-700" />
        </div>

        {/* Story screen */}
        <div
          className="relative w-full h-full rounded-[2rem] overflow-hidden"
          style={{ background: tpl.bg }}
        >
          {/* Floral border overlay */}
          <FloralBorderOverlay accent={tpl.accent} />

          {/* Top bar */}
          <div className="relative z-20 flex items-center justify-between px-3 pt-7 pb-2">
            <div className="flex items-center gap-1.5">
              <div
                className="w-5 h-5 rounded-md flex items-center justify-center text-[8px] font-black text-gray-900"
                style={{ background: tpl.accent }}
              >
                I
              </div>
              <span className="text-[8px] font-bold tracking-wide text-white/90 uppercase">
                IEDC
              </span>
            </div>
            <span className="text-[8px] text-white/60">
              {tpl.tag} {isRoast ? "Roast" : "Heart"}
            </span>
          </div>

          {/* Title */}
          <div className="relative z-20 text-center px-3 mb-2">
            <p
              className="font-onam text-[11px] font-bold tracking-wide"
              style={{ color: tpl.accent }}
            >
              {isRoast ? "Onam Unfiltered 🔥" : "Onam Unfiltered 💛"}
            </p>
          </div>

          {/* Photo */}
          <div
            className="relative z-20 mx-3 rounded-xl overflow-hidden border"
            style={{
              borderColor: tpl.borderColor,
              aspectRatio: "1/1.1",
            }}
          >
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Story photo"
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-1 text-white/30"
                style={{ background: "rgba(0,0,0,0.4)" }}
              >
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span className="text-[7px]">Photo here</span>
              </div>
            )}
          </div>

          {/* Generated text */}
          <div
            className="relative z-20 mx-3 mt-2 px-2.5 py-2 rounded-xl"
            style={{
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(6px)",
              border: `1px solid ${tpl.borderColor}`,
            }}
          >
            <p
              className="font-onam text-[8px] leading-snug text-center line-clamp-4"
              style={{ color: tpl.textColor }}
            >
              {result || "Your generated caption will appear here..."}
            </p>
          </div>

          {/* Bottom IEDC branding */}
          <div className="relative z-20 absolute bottom-0 left-0 right-0 px-3 py-2 text-center">
            <p
              className="text-[7px] tracking-[0.15em] uppercase font-bold"
              style={{ color: tpl.accent, opacity: 0.8 }}
            >
              #OnamUnfiltered · IEDC
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StoryPreview;
