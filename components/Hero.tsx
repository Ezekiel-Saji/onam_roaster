"use client";

import React, { useEffect, useState } from "react";
import { Mode } from "@/types";

interface HeroProps {
  previewUrl: string | null;
  loading: boolean;
  selectedMode: Mode | null;
  onPhotoSelect: (file: File) => void;
  onChangePhoto: () => void;
  onSelectMode: (mode: Mode) => void;
}

export default function Hero({
  previewUrl,
  loading,
  selectedMode,
  onPhotoSelect,
  onChangePhoto,
  onSelectMode,
}: HeroProps) {
  const [showIntro, setShowIntro] = useState(true);
  const [introClosing, setIntroClosing] = useState(false);

  useEffect(() => {
    const closeTimer = setTimeout(() => {
      setIntroClosing(true);
    }, 1800);

    const hideTimer = setTimeout(() => {
      setShowIntro(false);
    }, 2400);

    return () => {
      clearTimeout(closeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const validTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
    ];

    if (!validTypes.includes(file.type)) {
      alert("Please upload a JPG, JPEG or PNG image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Image size should be less than 10MB.");
      return;
    }

    onPhotoSelect(file);
  };

  return (
    <>
      {/* ================= INTRO ================= */}

      {showIntro && (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#FFF9EC] transition-all duration-700 ${
            introClosing
              ? "scale-110 opacity-0"
              : "scale-100 opacity-100"
          }`}
        >
          {/* Glow */}

          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E7B944]/15 blur-3xl" />

          {/* Flowers */}

          <div className="absolute left-[15%] top-[20%] animate-[flowerFloat_3s_ease-in-out_infinite] text-3xl">
            🌼
          </div>

          <div className="absolute right-[15%] top-[25%] animate-[flowerFloat_3.5s_ease-in-out_infinite] text-2xl">
            🌸
          </div>

          <div className="absolute bottom-[25%] left-[20%] animate-[flowerFloat_4s_ease-in-out_infinite] text-2xl">
            🌼
          </div>

          <div className="absolute bottom-[20%] right-[20%] animate-[flowerFloat_3.2s_ease-in-out_infinite] text-3xl">
            🌺
          </div>

          {/* Pookalam */}

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 animate-[pookalamIn_1.2s_ease-out_forwards] rounded-full border-[45px] border-[#D7A936]/20" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 animate-[pookalamIn_1.4s_ease-out_forwards] rounded-full border-[35px] border-[#D86E48]/20" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[160px] w-[160px] -translate-x-1/2 -translate-y-1/2 animate-[pookalamIn_1.6s_ease-out_forwards] rounded-full border-[25px] border-[#6D9C55]/20" />

          {/* Intro text */}

          <div className="relative z-10 text-center">
            <div className="animate-[fadeUp_0.8s_ease-out] text-5xl">
              🌼
            </div>

            <p className="mt-5 animate-[fadeUp_0.9s_ease-out] text-sm font-semibold uppercase tracking-[0.35em] text-[#80651E]">
              IEDC presents
            </p>

            <h1 className="mt-5 animate-[fadeUp_1s_ease-out] font-serif text-5xl font-black text-[#D09C26] sm:text-7xl">
              Happy Onam
            </h1>

            <p className="mt-4 animate-[fadeUp_1.2s_ease-out] text-lg text-[#52675B]">
              🌼 Celebrate. Click. Unfilter. 🌼
            </p>
          </div>
        </div>
      )}

      {/* ================= MAIN HERO ================= */}

      <main className="relative overflow-hidden bg-[#FFF9EC]">

        {/* Background */}

        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-180px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#E8B94E]/20 blur-3xl" />

          <div className="absolute -left-24 top-[35%] h-52 w-52 animate-[slowRotate_18s_linear_infinite] rounded-full border-[28px] border-[#D9A93F]/10" />

          <div className="absolute -right-28 top-[20%] h-64 w-64 animate-[slowRotateReverse_22s_linear_infinite] rounded-full border-[30px] border-[#176044]/5" />

          <div className="absolute bottom-[-300px] left-1/2 h-[600px] w-[600px] -translate-x-1/2 animate-[slowRotate_30s_linear_infinite] rounded-full border-[70px] border-[#D7A62F]/10" />

          <div className="absolute bottom-[-220px] left-1/2 h-[440px] w-[440px] -translate-x-1/2 animate-[slowRotateReverse_24s_linear_infinite] rounded-full border-[55px] border-[#D96B43]/10" />
        </div>

        {/* Content */}

        <section className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl flex-col items-center px-5 pb-16 pt-8 text-center">

          {/* IEDC */}

          <div className="flex animate-[fadeDown_0.7s_ease-out] items-center justify-center">
          <img
            src="logo/iedc_onam.png"
            alt="IEDC RIT Kottayam"
            className="h-16 w-auto object-contain sm:h-20"
          />
        </div>

          {/* Badge */}

          <div className="mt-10 flex animate-[fadeUp_0.8s_ease-out] items-center gap-2 rounded-full border border-[#E1C66F] bg-white/80 px-4 py-2 text-xs font-semibold text-[#735B1C] shadow-sm">
            <span className="animate-pulse">🌼</span>
            ONAM UNFILTERED
            <span className="animate-pulse">🌼</span>
          </div>

          {/* Heading */}

          <h1 className="mt-7 animate-[heroTitle_1s_ease-out] font-serif text-[3.5rem] font-black leading-[0.88] tracking-tight sm:text-7xl md:text-8xl">
            <span className="block text-[#D29D27]">
              ONAM
            </span>

            <span className="block text-[#174D39]">
              UNFILTERED
            </span>
          </h1>

          {/* Subtitle */}

          <p className="mt-7 max-w-xl animate-[fadeUp_1.2s_ease-out] text-base leading-relaxed text-[#657269] sm:text-lg">
            Your Onam look.
            <br />

            <span className="font-semibold text-[#174D39]">
              Come for the compliments. Stay for the roast. 🔥
            </span>
          </p>

          {/* ================= UPLOAD ================= */}

          <div className="mt-9 w-full max-w-xl animate-[uploadIn_1.3s_ease-out]">

            {!previewUrl ? (
              <label
                htmlFor="hero-photo-upload"
                className="group relative flex min-h-[270px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[32px] border-2 border-dashed border-[#D9BD68] bg-white/80 px-6 shadow-[0_20px_60px_rgba(34,70,50,0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#B98B20] hover:bg-white hover:shadow-[0_25px_70px_rgba(34,70,50,0.15)]"
              >
                <span className="absolute right-8 top-6 animate-[flowerFloat_3s_ease-in-out_infinite] text-xl opacity-70">
                  🌼
                </span>

                <span className="absolute bottom-8 left-8 animate-[flowerFloat_4s_ease-in-out_infinite] text-lg opacity-60">
                  🌸
                </span>

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F8E9B0] text-4xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                  📸
                </div>

                <h2 className="mt-5 text-xl font-bold text-[#174D39]">
                  Upload your Onam look
                </h2>

                <p className="mt-2 text-sm text-[#7B877F]">
                  Drop a photo or choose one from your device
                </p>

                <div className="mt-5 rounded-full bg-[#174D39] px-7 py-3 text-sm font-bold text-white shadow-md transition-all group-hover:scale-105">
                  Choose Photo
                </div>

                <p className="mt-3 text-[10px] tracking-wide text-[#A09D91]">
                  JPG • JPEG • PNG • MAX 10MB
                </p>

                <input
                  id="hero-photo-upload"
                  type="file"
                  accept="image/jpeg,image/jpg,image/png"
                  capture="environment"
                  onChange={handleUpload}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="animate-[photoReveal_0.7s_ease-out]">

                <div className="relative overflow-hidden rounded-[32px] border border-[#D9CA99] bg-white p-3 shadow-[0_25px_70px_rgba(34,70,50,0.15)]">

                  <img
                    src={previewUrl}
                    alt="Uploaded Onam photo"
                    className="max-h-[430px] w-full rounded-[24px] object-cover"
                  />

                  <div className="absolute left-7 top-7 animate-[fadeUp_0.5s_ease-out] rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-[#174D39] shadow-md">
                    🌼 Your Onam look
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onChangePhoto}
                  className="mt-4 text-sm font-semibold text-[#6E7B72] underline underline-offset-4 transition-colors hover:text-[#174D39]"
                >
                  Change Photo
                </button>

              </div>
            )}

          </div>

          {/* ================= MODES ================= */}

          <div
            className={`mt-9 w-full max-w-xl transition-all duration-700 ${
              previewUrl
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-6 opacity-0"
            }`}
          >

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#7A877E]">
              What do you want to know?
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">

              {/* Roast */}

              <button
                type="button"
                disabled={!previewUrl || loading}
                onClick={() => onSelectMode("roast")}
                className={`group relative overflow-hidden rounded-[26px] border border-[#E4B7A9] bg-[#FFF8F5] p-5 text-left transition-all duration-300 hover:-translate-y-2 hover:border-[#D98970] hover:shadow-[0_20px_50px_rgba(150,70,50,0.15)] active:scale-95 disabled:cursor-not-allowed sm:p-6 ${
                  previewUrl
                    ? "animate-[modeLeft_0.6s_ease-out]"
                    : ""
                }`}
              >
                <div className="mb-4 text-3xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6">
                  🔥
                </div>

                <h3 className="text-lg font-black text-[#853B2A]">
                  ROAST ME
                </h3>

                <p className="mt-1 text-xs text-[#9D7166]">
                  No mercy.
                </p>

                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#E8A995]/20 transition-transform duration-500 group-hover:scale-[2]" />
              </button>

              {/* Vibe */}

              <button
                type="button"
                disabled={!previewUrl || loading}
                onClick={() => onSelectMode("vibe")}
                className={`group relative overflow-hidden rounded-[26px] border border-[#C7D6A9] bg-[#F8FBEF] p-5 text-left transition-all duration-300 hover:-translate-y-2 hover:border-[#9EB775] hover:shadow-[0_20px_50px_rgba(70,100,50,0.15)] active:scale-95 disabled:cursor-not-allowed sm:p-6 ${
                  previewUrl
                    ? "animate-[modeRight_0.6s_ease-out]"
                    : ""
                }`}
              >
                <div className="mb-4 text-3xl transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
                  ✨
                </div>

                <h3 className="text-lg font-black text-[#45672F]">
                  CHECK VIBE
                </h3>

                <p className="mt-1 text-xs text-[#748660]">
                  Let&apos;s be nice.
                </p>

                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#C9D8A7]/30 transition-transform duration-500 group-hover:scale-[2]" />
              </button>

            </div>

          </div>

          {/* Selected mode */}

          {selectedMode && !loading && (
            <div className="mt-5 animate-[fadeUp_0.4s_ease-out] text-xs font-semibold text-[#718078]">
              {selectedMode === "roast"
                ? "🔥 AI is getting ready to judge..."
                : "✨ Reading your Onam vibes..."}
            </div>
          )}

          {/* Footer */}

          <div className="mt-auto pt-14">
            <div className="flex items-center justify-center gap-3 text-xs text-[#929A94]">
              <span>🌼</span>
              <span>Made for Onam • IEDC</span>
              <span>🌼</span>
            </div>
          </div>

        </section>

        {/* ================= ANIMATIONS ================= */}

        <style jsx global>{`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(25px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes heroTitle {
            from {
              opacity: 0;
              transform: translateY(30px) scale(0.96);
            }

            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes uploadIn {
            from {
              opacity: 0;
              transform: translateY(35px) scale(0.97);
            }

            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes photoReveal {
            from {
              opacity: 0;
              transform: scale(0.94) translateY(20px);
            }

            to {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }

          @keyframes modeLeft {
            from {
              opacity: 0;
              transform: translateX(-35px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes modeRight {
            from {
              opacity: 0;
              transform: translateX(35px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes pookalamIn {
            from {
              opacity: 0;
              transform: translate(-50%, -50%) scale(0.4);
            }

            to {
              opacity: 1;
              transform: translate(-50%, -50%) scale(1);
            }
          }

          @keyframes flowerFloat {
            0%,
            100% {
              transform: translateY(0) rotate(0deg);
            }

            50% {
              transform: translateY(-12px) rotate(8deg);
            }
          }

          @keyframes slowRotate {
            from {
              transform: translateX(-50%) rotate(0deg);
            }

            to {
              transform: translateX(-50%) rotate(360deg);
            }
          }

          @keyframes slowRotateReverse {
            from {
              transform: translateX(-50%) rotate(360deg);
            }

            to {
              transform: translateX(-50%) rotate(0deg);
            }
          }
        `}
        </style>

      </main>
    </>
  );
}