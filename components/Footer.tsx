"use client";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#174D39] text-white">

      {/* ================= ONAM DECORATIONS ================= */}

      {/* Large pookalam at bottom center */}
      <div className="pointer-events-none absolute -bottom-36 left-1/2 h-80 w-80 -translate-x-1/2 sm:-bottom-44 sm:h-96 sm:w-96">

        <div className="absolute inset-0 animate-[slowSpin_25s_linear_infinite] rounded-full border-[22px] border-[#D7A62F]/10" />

        <div className="absolute inset-7 animate-[slowSpinReverse_18s_linear_infinite] rounded-full border-[18px] border-[#D86C45]/10" />

        <div className="absolute inset-14 animate-[slowSpin_14s_linear_infinite] rounded-full border-[14px] border-[#E8C75B]/10" />

        <div className="absolute inset-24 animate-[slowSpinReverse_10s_linear_infinite] rounded-full border-[10px] border-[#8CAF70]/10" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="animate-[flowerPulse_4s_ease-in-out_infinite] text-5xl opacity-20">
            🌼
          </span>
        </div>

      </div>

      {/* Floating flowers */}
      <span className="pointer-events-none absolute left-[8%] top-8 animate-[floatPetal_5s_ease-in-out_infinite] text-xl opacity-40">
        🌼
      </span>

      <span className="pointer-events-none absolute left-[25%] bottom-10 animate-[floatPetal_4s_ease-in-out_infinite_reverse] text-sm opacity-30">
        🌸
      </span>

      <span className="pointer-events-none absolute right-[12%] top-10 animate-[floatPetal_4.5s_ease-in-out_infinite] text-xl opacity-40">
        🌺
      </span>

      <span className="pointer-events-none absolute right-[30%] bottom-12 animate-[floatPetal_5.5s_ease-in-out_infinite_reverse] text-sm opacity-30">
        🌼
      </span>

      {/* Nilavilakku */}
      <div className="pointer-events-none absolute left-1/2 top-5 hidden -translate-x-1/2 flex-col items-center sm:flex">

        <div className="animate-[lampGlow_2s_ease-in-out_infinite] text-2xl">
          🪔
        </div>

      </div>

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12">

        <div className="flex flex-col items-center justify-between gap-8 text-center sm:flex-row sm:text-left">

          {/* IEDC */}
          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-white p-1.5 shadow-sm">
              <img
                src="/logo/iedc_onam.png"
                alt="IEDC RIT Kottayam"
                className="h-10 w-auto object-contain sm:h-12"
              />
            </div>

            <div>
              <p className="text-sm font-bold tracking-wide">
                IEDC RIT KOTTAYAM
              </p>

              <p className="mt-1 text-xs text-white/55">
                Ideas • Innovation • Impact
              </p>
            </div>

          </div>

          {/* Onam message */}
          <div className="relative">

            <div className="flex items-center justify-center gap-2 sm:justify-end">

              <span className="text-[#E7BE4C]">
                🌼
              </span>

              <p className="font-serif text-lg font-bold text-[#F1CD63]">
                Happy Onam!
              </p>

              <span className="text-[#E7BE4C]">
                🌼
              </span>

            </div>

            <p className="mt-2 text-xs text-white/55">
              Come for the compliments. Stay for the roast. 🔥
            </p>

          </div>

        </div>

        {/* Decorative divider */}
        <div className="my-7 flex items-center justify-center gap-3">

          <div className="h-px flex-1 bg-white/10" />

          <span className="animate-pulse text-sm text-[#D7A62F]/60">
            🌼
          </span>

          <div className="h-px flex-1 bg-white/10" />

        </div>

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-white/45 sm:flex-row">

          <p>
            © 2026 IEDC RIT Kottayam
          </p>

          <p>
            Made with 🌼 for Onam
          </p>

        </div>

      </div>

      {/* ================= FOOTER ANIMATIONS ================= */}

      <style jsx global>{`
        @keyframes slowSpin {
          from {
            transform: translateX(-50%) rotate(0deg);
          }

          to {
            transform: translateX(-50%) rotate(360deg);
          }
        }

        @keyframes slowSpinReverse {
          from {
            transform: translateX(-50%) rotate(360deg);
          }

          to {
            transform: translateX(-50%) rotate(0deg);
          }
        }

        @keyframes floatPetal {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }

          50% {
            transform: translateY(-10px) rotate(10deg);
          }
        }

        @keyframes flowerPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.2;
          }

          50% {
            transform: scale(1.15);
            opacity: 0.35;
          }
        }

        @keyframes lampGlow {
          0%,
          100% {
            transform: scale(1);
            filter: drop-shadow(0 0 2px rgba(235, 190, 70, 0.2));
          }

          50% {
            transform: scale(1.12);
            filter: drop-shadow(0 0 12px rgba(235, 190, 70, 0.65));
          }
        }
      `}</style>

    </footer>
  );
}