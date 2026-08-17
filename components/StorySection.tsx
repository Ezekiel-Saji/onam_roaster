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

// ── Subtle, Elegant Kasavu Gold & Onam Floral Motifs ────────────────────────

/** Delicate Corner Pookalam Mandala (Kasavu Gold & Sage Green Geometry) */
function CornerPookalamMandala({
  size = 180,
  flip = false,
  bottom = false,
}: {
  size?: number;
  flip?: boolean;
  bottom?: boolean;
}) {
  const transform = `${flip ? "scaleX(-1) " : ""}${bottom ? "scaleY(-1)" : ""}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        display: "block",
        transform: transform || undefined,
        opacity: 0.55,
      }}
    >
      {/* Concentric pookalam circles */}
      <circle cx="0" cy="0" r="190" stroke="#D8BC6D" strokeWidth="1.5" strokeDasharray="4 6" />
      <circle cx="0" cy="0" r="160" stroke="#9FB873" strokeWidth="1.8" />
      <circle cx="0" cy="0" r="130" stroke="#D8BC6D" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="95" stroke="#E5A93C" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="0" cy="0" r="60" stroke="#9FB873" strokeWidth="2" fill="#FAF4E4" fillOpacity="0.4" />

      {/* Radiating floral petals along the outer arc */}
      {[15, 30, 45, 60, 75].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 130 * Math.cos(rad);
        const cy = 130 * Math.sin(rad);
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx="7"
            ry="14"
            fill={i % 2 === 0 ? "#F59E0B" : "#FBBF24"}
            opacity="0.75"
            transform={`rotate(${angle} ${cx} ${cy})`}
          />
        );
      })}

      {[22.5, 37.5, 52.5, 67.5].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 160 * Math.cos(rad);
        const cy = 160 * Math.sin(rad);
        return (
          <circle
            key={`dot-${i}`}
            cx={cx}
            cy={cy}
            r="4.5"
            fill={i % 2 === 0 ? "#9FB873" : "#F472B6"}
            opacity="0.8"
          />
        );
      })}
    </svg>
  );
}

/** Layered Golden Marigold (Chendumalli) */
function MarigoldFlower({
  size = 36,
  color = "#F59E0B",
  innerColor = "#D97706",
}: {
  size?: number;
  color?: string;
  innerColor?: string;
}) {
  const outerPetals = [0, 45, 90, 135, 180, 225, 270, 315];
  const innerPetals = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        display: "block",
        filter: "drop-shadow(0 3px 6px rgba(217,119,6,0.20))",
      }}
    >
      {/* Outer petal ring */}
      {outerPetals.map((ang, idx) => (
        <circle
          key={`out-${idx}`}
          cx="20"
          cy="9"
          r="6.5"
          fill={color}
          transform={`rotate(${ang} 20 20)`}
        />
      ))}
      {/* Inner petal ring */}
      {innerPetals.map((ang, idx) => (
        <circle
          key={`in-${idx}`}
          cx="20"
          cy="12"
          r="5.5"
          fill={innerColor}
          transform={`rotate(${ang} 20 20)`}
        />
      ))}
      {/* Flower core */}
      <circle cx="20" cy="20" r="5" fill="#B45309" />
      <circle cx="20" cy="20" r="2.5" fill="#FEF3C7" opacity="0.9" />
    </svg>
  );
}

/** Soft Jasmine Floral Accent (Mulla Poo cluster) */
function JasmineCluster({
  size = 28,
}: {
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.06))" }}
    >
      {/* 5 Ivory star petals */}
      {[0, 72, 144, 216, 288].map((ang, idx) => (
        <ellipse
          key={idx}
          cx="16"
          cy="7"
          rx="4"
          ry="7"
          fill="#FFFDF5"
          stroke="#E5D9B6"
          strokeWidth="0.8"
          transform={`rotate(${ang} 16 16)`}
        />
      ))}
      <circle cx="16" cy="16" r="3.5" fill="#F59E0B" />
    </svg>
  );
}

/** Gentle Floating Petal */
function SoftPetal({
  size = 18,
  color = "#F472B6",
  angle = 30,
}: {
  size?: number;
  color?: string;
  angle?: number;
}) {
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 16 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        display: "block",
        transform: `rotate(${angle}deg)`,
        opacity: 0.65,
        filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.05))",
      }}
    >
      <path
        d="M8 0 C13 5 16 13 14 18 C12 22 4 22 2 18 C0 13 3 5 8 0Z"
        fill={color}
      />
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
        background: "linear-gradient(180deg, #FFFDF8 0%, #FAF6EB 50%, #F5EEDC 100%)",
        borderTop: "1px solid rgba(216,188,109,0.35)",
        paddingTop: 36,
        paddingBottom: 48,
      }}
    >
      {/* ── Elegant Kasavu Pookalam Mandala Corners ───────────────────────── */}
      <div style={{ position: "absolute", top: -20, left: -20, zIndex: 1, pointerEvents: "none" }}>
        <CornerPookalamMandala size={200} />
      </div>
      <div style={{ position: "absolute", top: -20, right: -20, zIndex: 1, pointerEvents: "none" }}>
        <CornerPookalamMandala size={200} flip />
      </div>
      <div style={{ position: "absolute", bottom: -20, left: -20, zIndex: 1, pointerEvents: "none" }}>
        <CornerPookalamMandala size={180} bottom />
      </div>
      <div style={{ position: "absolute", bottom: -20, right: -20, zIndex: 1, pointerEvents: "none" }}>
        <CornerPookalamMandala size={180} flip bottom />
      </div>

      {/* ── Tasteful Scattered Onam Flowers (Marigold, Jasmine & Soft Petals) ── */}

      {/* Top Margin Flowers */}
      <div style={{ position: "absolute", top: 22, left: 140, zIndex: 1, pointerEvents: "none" }}>
        <MarigoldFlower size={30} color="#F59E0B" innerColor="#D97706" />
      </div>
      <div style={{ position: "absolute", top: 40, left: 190, zIndex: 1, pointerEvents: "none" }}>
        <SoftPetal size={16} color="#F472B6" angle={-25} />
      </div>
      <div style={{ position: "absolute", top: 20, right: 140, zIndex: 1, pointerEvents: "none" }}>
        <JasmineCluster size={26} />
      </div>
      <div style={{ position: "absolute", top: 48, right: 190, zIndex: 1, pointerEvents: "none" }}>
        <SoftPetal size={15} color="#F59E0B" angle={40} />
      </div>

      {/* Left Margin Flowers */}
      <div style={{ position: "absolute", top: "35%", left: 24, zIndex: 1, pointerEvents: "none" }}>
        <MarigoldFlower size={32} color="#FBBF24" innerColor="#F59E0B" />
      </div>
      <div style={{ position: "absolute", top: "45%", left: 50, zIndex: 1, pointerEvents: "none" }}>
        <JasmineCluster size={24} />
      </div>
      <div style={{ position: "absolute", top: "58%", left: 28, zIndex: 1, pointerEvents: "none" }}>
        <SoftPetal size={18} color="#9FB873" angle={-15} />
      </div>

      {/* Right Margin Flowers */}
      <div style={{ position: "absolute", top: "35%", right: 26, zIndex: 1, pointerEvents: "none" }}>
        <MarigoldFlower size={32} color="#F59E0B" innerColor="#D97706" />
      </div>
      <div style={{ position: "absolute", top: "48%", right: 48, zIndex: 1, pointerEvents: "none" }}>
        <SoftPetal size={18} color="#F472B6" angle={60} />
      </div>
      <div style={{ position: "absolute", top: "60%", right: 28, zIndex: 1, pointerEvents: "none" }}>
        <JasmineCluster size={24} />
      </div>

      {/* Bottom Margin Flowers */}
      <div style={{ position: "absolute", bottom: 25, left: 120, zIndex: 1, pointerEvents: "none" }}>
        <SoftPetal size={16} color="#F59E0B" angle={-50} />
      </div>
      <div style={{ position: "absolute", bottom: 18, left: 165, zIndex: 1, pointerEvents: "none" }}>
        <JasmineCluster size={26} />
      </div>
      <div style={{ position: "absolute", bottom: 20, right: 140, zIndex: 1, pointerEvents: "none" }}>
        <MarigoldFlower size={28} color="#FBBF24" innerColor="#F59E0B" />
      </div>

      {/* ── Story Section Content ────────────────────────────────────────── */}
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
              background: "linear-gradient(135deg, #1C1917 0%, #292524 100%)",
              color: "#FAF5E8",
              border: "1px solid rgba(216,188,109,0.50)",
              fontSize: 13,
              fontWeight: 600,
              padding: "10px 20px",
              borderRadius: 14,
              boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
              display: "flex",
              alignItems: "center",
              gap: 8,
              whiteSpace: "nowrap",
              animation: "toastSlideUp 0.3s ease",
            }}
          >
            <span>✨</span>
            <span>{toastMessage}</span>
          </div>
        )}

        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#2C2208", marginBottom: 4, letterSpacing: "-0.02em" }}>
          Instagram Story Preview
        </h2>
        <p style={{ fontSize: 12.5, color: "#786538", marginBottom: 22 }}>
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
