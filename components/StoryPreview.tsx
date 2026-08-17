"use client";

import React, { forwardRef, useState } from "react";
import { Mode, StoryTemplate } from "@/types";

interface StoryPreviewProps {
  previewUrl: string | null;
  result: string | null;
  mode: Mode | null;
  templateId?: StoryTemplate | null;
}

// ── Template styles with Ivory, Kasavu Gold, Sage & Rose palettes ───────────

type TS = {
  containerBg: string;
  containerBorder: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  photoBorderColor: string;
  cardBg: string;
  cardBorder: string;
  cardText: string;
  quoteColor: string;
  footerBadgeBg: string;
  footerBadgeText: string;
  tagline: string;
};

function getTemplateStyles(t: string): TS {
  switch (t) {
    case "Kasavu Gold":
      return {
        containerBg: "linear-gradient(170deg, #FFFDF5 0%, #F8EED4 45%, #DFBA55 100%)",
        containerBorder: "6px solid #C99726",
        badgeBg: "#FFFDF5",
        badgeText: "#7C5200",
        badgeBorder: "#C99726",
        photoBorderColor: "#FFFDF5",
        cardBg: "#FFFDF5",
        cardBorder: "#C99726",
        cardText: "#2C2208",
        quoteColor: "#7C5200",
        footerBadgeBg: "#7C5200",
        footerBadgeText: "#FFFDF5",
        tagline: "KASAVU GOLD ✨",
      };
    case "Floral Pookalam":
      return {
        containerBg: "linear-gradient(175deg, #FFFDF5 0%, #FDE4EB 45%, #C2D6A8 100%)",
        containerBorder: "6px solid #9FB873",
        badgeBg: "#FFFDF5",
        badgeText: "#2E4712",
        badgeBorder: "#9FB873",
        photoBorderColor: "#FFFDF5",
        cardBg: "#FFFDF5",
        cardBorder: "#E8A7B8",
        cardText: "#1F2E10",
        quoteColor: "#9FB873",
        footerBadgeBg: "#9FB873",
        footerBadgeText: "#FFFDF5",
        tagline: "POOKALAM VIBES 🌸",
      };
    case "Onam Classic":
      return {
        containerBg: "linear-gradient(180deg, #FFFDF5 0%, #F4F7EB 60%, #E2EBD5 100%)",
        containerBorder: "6px solid #9FB873",
        badgeBg: "#9FB873",
        badgeText: "#FFFDF5",
        badgeBorder: "#9FB873",
        photoBorderColor: "#9FB873",
        cardBg: "#FFFFFF",
        cardBorder: "#9FB873",
        cardText: "#1A2910",
        quoteColor: "#9FB873",
        footerBadgeBg: "#E5C86E",
        footerBadgeText: "#332B00",
        tagline: "ONAM CLASSIC 🌴",
      };
    default: // Default: Elegant Ivory & Kasavu Gold border
      return {
        containerBg: "linear-gradient(180deg, #FFFDF7 0%, #FAF5E8 50%, #F4ECE0 100%)",
        containerBorder: "6px solid #D8BC6D",
        badgeBg: "#FAF4E4",
        badgeText: "#5C4608",
        badgeBorder: "#D8BC6D",
        photoBorderColor: "#FAF4E4",
        cardBg: "#FFFFFF",
        cardBorder: "#D8BC6D",
        cardText: "#1F2937",
        quoteColor: "#B88E28",
        footerBadgeBg: "#D8BC6D",
        footerBadgeText: "#4A3B00",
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
        {/* ── 9:16 Story Card (Fixed 340x604 Pixel-Accurate Positioning) ── */}
        <div
          ref={ref}
          id="onam-story-card"
          style={{
            background: s.containerBg,
            border: s.containerBorder,
            width: 340,
            height: 604,
            borderRadius: 28,
            overflow: "hidden",
            boxShadow: "0 22px 50px -10px rgba(0,0,0,0.25)",
            position: "relative",
            boxSizing: "border-box",
            userSelect: "none",
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          {/* ── 1. Top Bar (top: 16px, height: 32px) ── */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              right: 16,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 10,
            }}
          >
            {/* Logo / IEDC Pill */}
            <div style={{ display: "flex", alignItems: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo/iedc.png"
                alt="IEDC Logo"
                crossOrigin="anonymous"
                style={{ height: 28, width: "auto", objectFit: "contain", display: logoLoaded ? "block" : "none" }}
                onLoad={() => setLogoLoaded(true)}
                onError={() => setLogoLoaded(false)}
              />
              {!logoLoaded && (
                <div
                  style={{
                    backgroundColor: s.badgeBg,
                    color: s.badgeText,
                    border: `1.5px solid ${s.badgeBorder}`,
                    padding: "4px 12px",
                    borderRadius: 20,
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    lineHeight: 1,
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: s.badgeText, display: "inline-block" }} />
                  <span>IEDC</span>
                </div>
              )}
            </div>

            {/* Tagline Pill */}
            <div
              style={{
                backgroundColor: s.badgeBg,
                color: s.badgeText,
                border: `1.5px solid ${s.badgeBorder}`,
                padding: "4px 12px",
                borderRadius: 20,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.06em",
                lineHeight: 1,
                display: "flex",
                alignItems: "center",
              }}
            >
              {s.tagline}
            </div>
          </div>

          {/* ── 2. Photo Box (top: 58px, size: 300x300, centered) ── */}
          <div
            style={{
              position: "absolute",
              top: 58,
              left: 20,
              width: 300,
              height: 300,
              borderRadius: 22,
              overflow: "hidden",
              boxShadow: "0 12px 28px rgba(0,0,0,0.18)",
              border: `4px solid ${s.photoBorderColor}`,
              backgroundColor: "#f5f5f7",
              zIndex: 10,
              boxSizing: "border-box",
            }}
          >
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Story Subject"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#9ca3af",
                  padding: 16,
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: 48, marginBottom: 8 }}>📸</span>
                <span style={{ fontSize: 13, fontWeight: 600 }}>No photo uploaded</span>
              </div>
            )}

            {/* Mode badge at bottom of photo */}
            <div
              style={{
                position: "absolute",
                bottom: 12,
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  padding: "4px 14px",
                  fontSize: 11,
                  fontWeight: 900,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  borderRadius: 20,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.30)",
                  backgroundColor: isRoast ? "#DC2626" : "#059669",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  lineHeight: 1,
                }}
              >
                <span>{isRoast ? "🔥" : "✨"}</span>
                <span>{isRoast ? "Roast Mode" : "Vibe Mode"}</span>
              </div>
            </div>
          </div>

          {/* ── 3. Result Text Card (top: 368px, size: 300x180, centered) ── */}
          <div
            style={{
              position: "absolute",
              top: 368,
              left: 20,
              width: 300,
              height: 180,
              borderRadius: 20,
              padding: "12px 16px",
              border: `2px solid ${s.cardBorder}`,
              backgroundColor: s.cardBg,
              boxShadow: "0 6px 16px rgba(0,0,0,0.06)",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 10,
            }}
          >
            <div
              style={{
                color: s.quoteColor,
                fontSize: 20,
                fontFamily: "Georgia, serif",
                fontWeight: 900,
                lineHeight: 1,
                alignSelf: "flex-start",
                opacity: 0.85,
              }}
            >
              &#8220;
            </div>
            <p
              style={{
                color: s.cardText,
                fontSize: 12.5,
                fontWeight: 600,
                lineHeight: 1.45,
                textAlign: "center",
                fontStyle: "italic",
                margin: "0 4px",
                wordBreak: "break-word",
                overflow: "hidden",
              }}
            >
              {result || "Happy Onam! Ready to roast or vibe with style. 🌼"}
            </p>
            <div
              style={{
                color: s.quoteColor,
                fontSize: 20,
                fontFamily: "Georgia, serif",
                fontWeight: 900,
                lineHeight: 1,
                alignSelf: "flex-end",
                opacity: 0.85,
              }}
            >
              &#8221;
            </div>
          </div>

          {/* ── 4. Footer (top: 558px, height: 32px, left: 16px, right: 16px) ── */}
          <div
            style={{
              position: "absolute",
              top: 558,
              left: 16,
              right: 16,
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 4,
              borderTop: "1px solid rgba(0,0,0,0.08)",
              zIndex: 10,
              boxSizing: "border-box",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ fontSize: 14 }}>🌼</span>
              <span style={{ fontSize: 11.5, fontWeight: 800, color: s.cardText, opacity: 0.9 }}>Onam Unfiltered</span>
            </div>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                fontSize: 10.5,
                fontWeight: 800,
                letterSpacing: "0.06em",
                backgroundColor: s.footerBadgeBg,
                color: s.footerBadgeText,
                lineHeight: 1,
              }}
            >
              #OnamRoaster
            </span>
          </div>
        </div>

        {/* Caption info below card */}
        <div style={{ marginTop: 14, fontSize: 11.5, color: "#6b7280", fontFamily: "monospace", letterSpacing: "0.05em" }}>
          Style: <span style={{ color: "#b45309", fontWeight: 700 }}>{currentTemplate}</span> • 9:16 HD Capture
        </div>
      </div>
    );
  }
);

StoryPreview.displayName = "StoryPreview";

export default StoryPreview;
