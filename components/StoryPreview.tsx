"use client";

import React, { forwardRef, useState } from "react";
import { Mode, StoryTemplate } from "@/types";

interface StoryPreviewProps {
  previewUrl: string | null;
  result: string | null;
  mode: Mode | null;
  templateId?: StoryTemplate | null;
}

// ── Template configs (Clean & Minimal) ───────────────────────────────────────

type TS = {
  container: React.CSSProperties;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  photoBorderColor: string;
  cardBg: string;
  cardBorder: string;
  cardText: string;
  footerBadgeBg: string;
  footerBadgeText: string;
  tagline: string;
};

function getTemplateStyles(t: string): TS {
  switch (t) {
    case "Kasavu Gold":
      return {
        container: {
          background: "linear-gradient(165deg, #FFDB58 0%, #F5C518 45%, #E5A900 100%)",
          border: "5px solid #D49B00",
        },
        badgeBg: "#FFFFE3", badgeText: "#8C5E00", badgeBorder: "#D49B00",
        photoBorderColor: "#FFFFE3",
        cardBg: "#FFFFE3", cardBorder: "#D49B00", cardText: "#2C2208",
        footerBadgeBg: "#8C5E00", footerBadgeText: "#FFFFE3",
        tagline: "KASAVU GOLD ✨",
      };
    case "Floral Pookalam":
      return {
        container: {
          background: "radial-gradient(circle at 50% 15%, #FFDB58 0%, #FFC5D3 60%, #9FB873 100%)",
          border: "5px solid #9FB873",
        },
        badgeBg: "#FFFFE3", badgeText: "#3E571E", badgeBorder: "#9FB873",
        photoBorderColor: "#FFFFE3",
        cardBg: "#FFFFE3", cardBorder: "#FFC5D3", cardText: "#243312",
        footerBadgeBg: "#9FB873", footerBadgeText: "#FFFFE3",
        tagline: "POOKALAM VIBES 🌸",
      };
    case "Onam Classic":
      return {
        container: { backgroundColor: "#FFFFE3", border: "5px solid #9FB873" },
        badgeBg: "#9FB873", badgeText: "#FFFFE3", badgeBorder: "#9FB873",
        photoBorderColor: "#9FB873",
        cardBg: "#FFFFFF", cardBorder: "#9FB873", cardText: "#1F2F14",
        footerBadgeBg: "#FFDB58", footerBadgeText: "#332B00",
        tagline: "ONAM CLASSIC 🌴",
      };
    default:
      return {
        container: { backgroundColor: "#FFFFE3", border: "5px solid #FFDB58" },
        badgeBg: "#FFDB58", badgeText: "#4A3B00", badgeBorder: "#FFDB58",
        photoBorderColor: "#FFDB58",
        cardBg: "#FFFFFF", cardBorder: "#FFDB58", cardText: "#1F2937",
        footerBadgeBg: "#FFDB58", footerBadgeText: "#4A3B00",
        tagline: "ONAM UNFILTERED 🌼",
      };
  }
}

// ── Component ─────────────────────────────────────────────────────────────────

export const StoryPreview = forwardRef<HTMLDivElement, StoryPreviewProps>(
  ({ previewUrl, result, mode, templateId = "Default" }, ref) => {
    const [logoLoaded, setLogoLoaded] = useState(false);
    const isRoast = mode === "roast";
    const currentTemplate = (templateId || "Default") as StoryTemplate;
    const s = getTemplateStyles(currentTemplate);

    return (
      <div style={{ width: "100%", maxWidth: 340, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* ── 9:16 frame captured by html2canvas ── */}
        <div
          ref={ref}
          id="onam-story-card"
          style={{
            ...s.container,
            width: "100%",
            aspectRatio: "9 / 16",
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: "0 20px 45px -10px rgba(0,0,0,0.28)",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 16,
            boxSizing: "border-box",
            userSelect: "none",
            fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
          }}
        >
          {/* ── Top Bar ── */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo/iedc.png"
                alt="IEDC Logo"
                crossOrigin="anonymous"
                style={{ height: 26, width: "auto", objectFit: "contain", display: logoLoaded ? "block" : "none" }}
                onLoad={() => setLogoLoaded(true)}
                onError={() => setLogoLoaded(false)}
              />
              {!logoLoaded && (
                <div style={{
                  backgroundColor: s.badgeBg, color: s.badgeText,
                  border: `1px solid ${s.badgeBorder}`,
                  padding: "3px 10px", borderRadius: 999,
                  fontSize: 10, fontWeight: 800, letterSpacing: "0.1em",
                  textTransform: "uppercase", display: "flex", alignItems: "center", gap: 4,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: s.badgeText, display: "inline-block" }} />
                  <span>IEDC</span>
                </div>
              )}
            </div>
            <div style={{
              backgroundColor: s.badgeBg, color: s.badgeText,
              border: `1px solid ${s.badgeBorder}`,
              padding: "3px 10px", borderRadius: 999,
              fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
            }}>
              {s.tagline}
            </div>
          </div>

          {/* ── Photo + Result ── */}
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", flex: 1, paddingTop: 10, paddingBottom: 10,
            position: "relative", zIndex: 10,
          }}>
            {/* Enlarged Photo frame */}
            <div style={{
              width: 220, height: 220, borderRadius: 20, overflow: "hidden",
              boxShadow: "0 10px 24px rgba(0,0,0,0.22)",
              border: `4px solid ${s.photoBorderColor}`,
              backgroundColor: "rgba(0,0,0,0.06)",
              position: "relative", flexShrink: 0,
            }}>
              {previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={previewUrl}
                  alt="Story Subject"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              ) : (
                <div style={{
                  width: "100%", height: "100%", display: "flex",
                  flexDirection: "column", alignItems: "center", justifyContent: "center",
                  color: "#9ca3af", padding: 16, textAlign: "center",
                }}>
                  <span style={{ fontSize: 36, marginBottom: 6 }}>📸</span>
                  <span style={{ fontSize: 12, fontWeight: 500 }}>No photo uploaded</span>
                </div>
              )}
              {/* Mode pill */}
              <div style={{ position: "absolute", bottom: 8, left: 8, right: 8, display: "flex", justifyContent: "center" }}>
                <span style={{
                  padding: "3px 12px", fontSize: 10, fontWeight: 900,
                  textTransform: "uppercase", letterSpacing: "0.08em",
                  borderRadius: 999, boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                  backdropFilter: "blur(6px)",
                  backgroundColor: isRoast ? "rgba(220,38,38,0.92)" : "rgba(5,150,105,0.92)",
                  color: "#fff",
                }}>
                  {isRoast ? "🔥 Roast Mode" : "✨ Vibe Mode"}
                </span>
              </div>
            </div>

            {/* Result card */}
            <div style={{
              marginTop: 12, width: "100%", borderRadius: 16,
              padding: "12px 14px 10px",
              border: `2px solid ${s.cardBorder}`,
              backgroundColor: s.cardBg,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}>
              <div style={{ color: s.badgeText, fontSize: 16, fontFamily: "Georgia,serif", fontWeight: 900, lineHeight: 1, marginBottom: 2, opacity: 0.7 }}>&#8220;</div>
              <p style={{
                color: s.cardText, fontSize: 11, fontWeight: 600, lineHeight: 1.45,
                textAlign: "center", fontStyle: "italic", margin: 0,
                display: "-webkit-box", WebkitLineClamp: 4,
                WebkitBoxOrient: "vertical", overflow: "hidden",
                whiteSpace: "pre-line",
              }}>
                {result || "Happy Onam! Ready to roast or vibe with style. 🌼"}
              </p>
              <div style={{ color: s.badgeText, fontSize: 16, fontFamily: "Georgia,serif", fontWeight: 900, lineHeight: 1, marginTop: 2, textAlign: "right", opacity: 0.7 }}>&#8221;</div>
            </div>
          </div>

          {/* ── Footer ── */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "flex-end",
            paddingTop: 6, borderTop: "1px solid rgba(0,0,0,0.10)",
            position: "relative", zIndex: 10,
          }}>
            <span style={{
              padding: "2px 8px", borderRadius: 6, fontSize: 9, fontWeight: 700, letterSpacing: "0.08em",
              backgroundColor: s.footerBadgeBg, color: s.footerBadgeText,
            }}>
              #OnamRoaster
            </span>
          </div>
        </div>

        {/* Caption */}
        <div style={{ marginTop: 12, fontSize: 11, color: "#6b7280", fontFamily: "monospace", letterSpacing: "0.05em" }}>
          Style: <span style={{ color: "#d97706", fontWeight: 700 }}>{currentTemplate}</span> • 9:16 HD Capture
        </div>
      </div>
    );
  }
);

StoryPreview.displayName = "StoryPreview";

export default StoryPreview;
