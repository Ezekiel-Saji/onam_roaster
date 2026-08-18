"use client";

export default function Header() {
  return (
    <header className="relative w-full overflow-hidden border-b border-[#E8D9B5] bg-white">

      {/* ================= ONAM DECORATIONS ================= */}

      {/* Pookalam - right side */}
      <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 sm:-right-4 sm:-top-20 sm:h-56 sm:w-56">

        <div className="absolute inset-0 animate-[slowSpin_20s_linear_infinite] rounded-full border-[10px] border-[#D6A62F]/10" />

        <div className="absolute inset-5 animate-[slowSpinReverse_14s_linear_infinite] rounded-full border-[8px] border-[#D86C45]/10" />

        <div className="absolute inset-10 animate-[slowSpin_10s_linear_infinite] rounded-full border-[6px] border-[#6C955B]/10" />

        <div className="absolute inset-[58px] flex items-center justify-center">
          <span className="animate-[flowerPulse_3s_ease-in-out_infinite] text-2xl opacity-50">
            🌼
          </span>
        </div>

      </div>

      {/* Floating flowers */}
      <span className="pointer-events-none absolute left-[42%] top-2 hidden animate-[floatPetal_4s_ease-in-out_infinite] text-sm opacity-50 sm:block">
        🌼
      </span>

      <span className="pointer-events-none absolute left-[52%] bottom-2 hidden animate-[floatPetal_5s_ease-in-out_infinite_reverse] text-xs opacity-40 sm:block">
        🌸
      </span>

      <span className="pointer-events-none absolute right-[30%] top-4 hidden animate-[floatPetal_4.5s_ease-in-out_infinite] text-xs opacity-40 md:block">
        🌺
      </span>

      {/* Small gold dots */}
      <div className="pointer-events-none absolute left-[35%] top-5 h-1.5 w-1.5 animate-pulse rounded-full bg-[#D7A62F]/40" />

      <div className="pointer-events-none absolute left-[57%] bottom-4 h-1 w-1 animate-pulse rounded-full bg-[#D86C45]/40" />

      {/* ================= HEADER CONTENT ================= */}

      <div className="relative z-10 mx-auto flex min-h-[76px] w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">

        {/* IEDC Logo */}
        <div className="flex items-center">
          <img
            src="/logo/iedc_onam.png"
            alt="IEDC RIT Kottayam"
            className="h-11 w-auto object-contain sm:h-14"
          />
        </div>

        {/* Desktop greeting */}
        <div className="hidden items-center gap-3 sm:flex">

          <span className="animate-[flowerPulse_3s_ease-in-out_infinite] text-lg">
            🌼
          </span>

          <div className="text-center">
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#9A8456]">
              Wishing you a
            </p>

            <p className="font-serif text-xl font-bold text-[#174D39]">
              Happy Onam!
            </p>
          </div>

          <span className="animate-[flowerPulse_3s_ease-in-out_infinite_0.5s] text-lg">
            🌼
          </span>

        </div>

        {/* Mobile greeting */}
        <div className="flex items-center gap-2 sm:hidden">
          <span className="animate-pulse text-sm">
            🌼
          </span>

          <span className="font-serif text-base font-bold text-[#174D39]">
            Happy Onam!
          </span>
        </div>

      </div>

      {/* Decorative bottom line */}
      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2">
        <span className="h-px w-8 bg-[#D7A62F]/30" />
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D7A62F]/60" />
        <span className="h-px w-8 bg-[#D7A62F]/30" />
      </div>

      {/* ================= ANIMATIONS ================= */}

      <style jsx global>{`
        @keyframes slowSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes slowSpinReverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes floatPetal {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }

          50% {
            transform: translateY(-8px) rotate(8deg);
          }
        }

        @keyframes flowerPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.5;
          }

          50% {
            transform: scale(1.15);
            opacity: 0.9;
          }
        }
      `}</style>

    </header>
  );
}