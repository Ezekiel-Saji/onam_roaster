"use client";

import React, { useState, useRef } from "react";
import { Mode, StoryTemplate } from "@/types";
import StoryPreview from "./StoryPreview";
import StoryActions from "./StoryActions";
import { exportStory, shareStory } from "@/lib/story";

interface StorySectionProps {
  previewUrl: string | null;
  result: string | null;
  mode: Mode | null;
  selectedTemplate: StoryTemplate | null;
  onChangeStyle: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

// ── Bright & Vibrant Decorative Motifs (Matching reference design) ──────────

/** Tall graceful lotus stem with stacked bright magenta lotus blossoms & green vines */
function LotusVineBranch({
  height = 360,
  flip = false,
}: {
  height?: number;
  flip?: boolean;
}) {
  return (
    <svg
      width={120}
      height={height}
      viewBox="0 0 120 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        display: "block",
        transform: flip ? "scaleX(-1)" : undefined,
        filter: "drop-shadow(0 4px 10px rgba(233,30,99,0.18))",
      }}
    >
      {/* Graceful curved green vine stem */}
      <path
        d="M60 360 C50 280 85 240 65 170 C45 100 80 50 65 10"
        stroke="#4CAF50"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Secondary vine curl */}
      <path
        d="M65 170 C90 140 105 100 90 70"
        stroke="#66BB6A"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M58 270 C30 250 18 210 32 180"
        stroke="#81C784"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Top Lotus Blossom (Bright Magenta/Fuchsia) */}
      <g transform="translate(65, 30)">
        {/* Outer petals */}
        <path d="M0 0 C-22 -10 -25 -32 0 -45 C25 -32 22 -10 0 0Z" fill="#D81B60" />
        <path d="M0 0 C-30 -18 -35 -40 -12 -50 C2 -42 0 -15 0 0Z" fill="#E91E63" />
        <path d="M0 0 C30 -18 35 -40 12 -50 C-2 -42 0 -15 0 0Z" fill="#E91E63" />
        {/* Mid petals */}
        <path d="M0 0 C-16 -12 -20 -38 0 -48 C20 -38 16 -12 0 0Z" fill="#FF2D78" />
        {/* Inner glow / petal */}
        <path d="M0 0 C-8 -10 -10 -30 0 -40 C10 -30 8 -10 0 0Z" fill="#FF6097" />
        <circle cx="0" cy="-6" r="4.5" fill="#FFD600" />
      </g>

      {/* Middle Lotus Blossom */}
      <g transform="translate(68, 150)">
        <path d="M0 0 C-20 -8 -22 -28 0 -40 C22 -28 20 -8 0 0Z" fill="#D81B60" />
        <path d="M0 0 C-26 -15 -30 -35 -10 -44 C2 -36 0 -12 0 0Z" fill="#E91E63" />
        <path d="M0 0 C26 -15 30 -35 10 -44 C-2 -36 0 -12 0 0Z" fill="#E91E63" />
        <path d="M0 0 C-14 -10 -18 -32 0 -42 C18 -32 14 -10 0 0Z" fill="#FF2D78" />
        <path d="M0 0 C-7 -8 -8 -24 0 -34 C8 -24 7 -8 0 0Z" fill="#FF6097" />
        <circle cx="0" cy="-5" r="4" fill="#FFD600" />
      </g>

      {/* Lower Lotus Blossom */}
      <g transform="translate(60, 270)">
        <path d="M0 0 C-22 -10 -24 -30 0 -42 C24 -30 22 -10 0 0Z" fill="#C2185B" />
        <path d="M0 0 C-28 -16 -32 -38 -12 -46 C2 -38 0 -14 0 0Z" fill="#E91E63" />
        <path d="M0 0 C28 -16 32 -38 12 -46 C-2 -38 0 -14 0 0Z" fill="#E91E63" />
        <path d="M0 0 C-15 -10 -18 -34 0 -44 C18 -34 15 -10 0 0Z" fill="#FF2D78" />
        <circle cx="0" cy="-5" r="4" fill="#FFD600" />
      </g>
    </svg>
  );
}

/** Bright 5-Petal Flower Motif (Bright Yellow or Pink) */
function BrightFlower({
  size = 32,
  color = "#FFC107",
  centerColor = "#D81B60",
}: {
  size?: number;
  color?: string;
  centerColor?: string;
}) {
  const petals = [0, 72, 144, 216, 288];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.12))" }}
    >
      {petals.map((ang, idx) => (
        <circle
          key={idx}
          cx="20"
          cy="10"
          r="7.5"
          fill={color}
          transform={`rotate(${ang} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="5.5" fill={centerColor} />
      <circle cx="20" cy="20" r="2.5" fill="#FFFFFF" opacity="0.8" />
    </svg>
  );
}

/** Bright Star Accent */
function BrightStar({
  size = 20,
  color = "#FFB300",
}: {
  size?: number;
  color?: string;
}) {
  const pts = Array.from({ length: 8 }, (_, i) => {
    const ang = (i * 45 - 90) * (Math.PI / 180);
    const r = i % 2 === 0 ? 12 : 5;
    return `${14 + r * Math.cos(ang)},${14 + r * Math.sin(ang)}`;
  }).join(" ");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", filter: "drop-shadow(0 2px 4px rgba(255,179,0,0.3))" }}
    >
      <polygon points={pts} fill={color} />
      <circle cx="14" cy="14" r="2.5" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export function StorySection({
  previewUrl,
  result,
  mode,
  selectedTemplate,
  onChangeStyle,
  onDownload,
  onShare,
}: StorySectionProps) {
  const storyRef = useRef<HTMLDivElement | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4500);
  };

  const handleDownloadDefault = async () => {
    if (onDownload) { onDownload(); return; }
    if (!storyRef.current) { showToast("Story preview is getting ready..."); return; }
    setIsDownloading(true);
    try {
      const success = await exportStory(storyRef.current, "onam-story.png");
      showToast(success ? "✓ Story downloaded in HD quality!" : "Failed to export story image.");
    } catch (err) {
      console.error(err);
      showToast("Error downloading story.");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShareDefault = async () => {
    if (onShare) { onShare(); return; }
    if (!storyRef.current) { showToast("Story preview is getting ready..."); return; }
    setIsSharing(true);
    try {
      const res = await shareStory(storyRef.current, "onam-story.png");
      if (res.message) showToast(res.message);
    } catch (err) {
      console.error(err);
      showToast("Error sharing story.");
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        background: "linear-gradient(180deg, #FFFDF0 0%, #FFFBE6 50%, #FFF8E7 100%)",
        borderTop: "1px solid rgba(255,219,88,0.4)",
        paddingTop: 36,
        paddingBottom: 44,
      }}
    >
      {/* ── Bright & Vivid Onam Background Motifs ─────────────────────────── */}

      {/* RIGHT SIDE: Tall graceful Lotus Vine (matching user screenshot) */}
      <div style={{ position: "absolute", top: 20, right: -10, zIndex: 1, pointerEvents: "none" }}>
        <LotusVineBranch height={380} />
      </div>

      {/* LEFT SIDE: Mirrored Lotus Vine */}
      <div style={{ position: "absolute", top: 40, left: -10, zIndex: 1, pointerEvents: "none" }}>
        <LotusVineBranch height={340} flip />
      </div>

      {/* TOP SCATTERED FLOWERS (Bright Pink & Golden Yellow) */}
      <div style={{ position: "absolute", top: 18, left: 90, zIndex: 1, pointerEvents: "none" }}>
        <BrightFlower size={28} color="#FF2D78" centerColor="#FFD600" />
      </div>
      <div style={{ position: "absolute", top: 60, left: 140, zIndex: 1, pointerEvents: "none" }}>
        <BrightStar size={20} color="#FFB800" />
      </div>
      <div style={{ position: "absolute", top: 22, right: 100, zIndex: 1, pointerEvents: "none" }}>
        <BrightFlower size={26} color="#FFC107" centerColor="#E91E63" />
      </div>
      <div style={{ position: "absolute", top: 75, right: 135, zIndex: 1, pointerEvents: "none" }}>
        <BrightStar size={22} color="#FF2D78" />
      </div>

      {/* MIDDLE SCATTERED FLOWERS */}
      <div style={{ position: "absolute", top: "45%", left: 24, zIndex: 1, pointerEvents: "none" }}>
        <BrightFlower size={30} color="#FFB800" centerColor="#D81B60" />
      </div>
      <div style={{ position: "absolute", top: "52%", right: 28, zIndex: 1, pointerEvents: "none" }}>
        <BrightFlower size={32} color="#FF2D78" centerColor="#FFD600" />
      </div>
      <div style={{ position: "absolute", top: "60%", left: 55, zIndex: 1, pointerEvents: "none" }}>
        <BrightStar size={18} color="#FFB300" />
      </div>

      {/* BOTTOM SCATTERED FLOWERS */}
      <div style={{ position: "absolute", bottom: 25, left: 30, zIndex: 1, pointerEvents: "none" }}>
        <BrightFlower size={34} color="#FF2D78" centerColor="#FFD600" />
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 90, zIndex: 1, pointerEvents: "none" }}>
        <BrightStar size={20} color="#FFB300" />
      </div>
      <div style={{ position: "absolute", bottom: 20, right: 35, zIndex: 1, pointerEvents: "none" }}>
        <BrightFlower size={32} color="#FFB800" centerColor="#E91E63" />
      </div>
      <div style={{ position: "absolute", bottom: 50, right: 90, zIndex: 1, pointerEvents: "none" }}>
        <BrightStar size={18} color="#FF2D78" />
      </div>

      {/* ── Content ──────────────────────────────────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: 512, margin: "0 auto", padding: "0 16px", textAlign: "center" }}>

        {/* Toast */}
        {toastMessage && (
          <div
            style={{
              position: "fixed",
              bottom: 28,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 9999,
              background: "linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)",
              color: "#FFDB58",
              border: "1px solid rgba(255,219,88,0.35)",
              fontSize: 13,
              fontWeight: 600,
              padding: "10px 20px",
              borderRadius: 14,
              boxShadow: "0 8px 32px rgba(0,0,0,0.45)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              whiteSpace: "nowrap",
              animation: "toastSlideUp 0.3s ease",
            }}
          >
            <span>ℹ️</span>
            <span>{toastMessage}</span>
          </div>
        )}

        <h2 style={{ fontSize: 21, fontWeight: 800, color: "#1f2937", marginBottom: 4, letterSpacing: "-0.02em" }}>
          Instagram Story Preview
        </h2>
        <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 22 }}>
          Capture your styled 9:16 Onam Story ready for Instagram
        </p>

        <StoryPreview
          ref={storyRef}
          previewUrl={previewUrl}
          result={result}
          mode={mode}
          templateId={selectedTemplate}
        />

        <StoryActions
          onChangeStyle={onChangeStyle}
          onDownload={handleDownloadDefault}
          onShare={handleShareDefault}
          isDownloading={isDownloading}
          isSharing={isSharing}
        />
      </div>
    </section>
  );
}

export default StorySection;
