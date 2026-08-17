"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

type Mode = "roast" | "vibe";
type StoryTemplate = "Default" | "Kasavu Gold" | "Floral Pookalam" | "Onam Classic";

interface ResultData {
  previewUrl: string | null;
  result: string;
  mode: Mode;
}

/* ── Colour tokens (Clean Festive) ── */
const C = {
  bg:         "#fcfaf5", // Ultra clean off-white background
  cardBg:     "#ffffff", // Clean white card
  cardBorder: "#f0dbb0", // Soft golden beige
  yellow:     "#f5b800", // Vibrant gold
  pink:       "#e8729a", // Festive pink
  text:       "#3d2010", // Deep brown/black
  textSoft:   "#8a6045", // Soft brown
};

/* ── SVG Helpers ── */
function PookalamRing({ size = 96 }: { size?: number }) {
  const petalColors = [C.pink, C.yellow, "#ff9a9e", "#ffd166", C.pink, C.yellow,
                       "#ff9a9e", "#ffd166", C.pink, C.yellow, "#ff9a9e", "#ffd166"];
  return (
    <svg viewBox="0 0 120 120" width={size} height={size}>
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={i} cx="60" cy="60" rx="7" ry="22"
          fill={petalColors[i]} opacity="0.8"
          transform={`rotate(${(i/12)*360} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="10" fill={C.yellow} />
      <circle cx="60" cy="60" r="5"  fill="#fff" />
    </svg>
  );
}

function LotusFlower({ x = 0, y = 0, scale = 1, rotation = 0 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${rotation})`}>
      {/* Back petals */}
      <path d="M 0 0 Q -30 -30, -10 -60 Q 0 -30, 0 0" fill="#f472b6" opacity="0.8"/>
      <path d="M 0 0 Q 30 -30, 10 -60 Q 0 -30, 0 0" fill="#f472b6" opacity="0.8"/>
      
      {/* Mid petals */}
      <path d="M 0 0 Q -40 -40, -30 -70 Q -10 -40, 0 0" fill="#e8729a" opacity="0.9"/>
      <path d="M 0 0 Q 40 -40, 30 -70 Q 10 -40, 0 0" fill="#e8729a" opacity="0.9"/>

      {/* Front petals */}
      <path d="M 0 0 Q -25 -50, -15 -90 Q 0 -50, 0 0" fill="#be185d" opacity="0.9"/>
      <path d="M 0 0 Q 25 -50, 15 -90 Q 0 -50, 0 0" fill="#be185d" opacity="0.9"/>
      
      {/* Center petal */}
      <path d="M 0 0 Q -15 -60, 0 -100 Q 15 -60, 0 0" fill="#9d174d"/>
      
      {/* Bottom sepals */}
      <path d="M 0 0 Q -20 10, -35 5 Q -15 -10, 0 0" fill="#fbcfe8"/>
      <path d="M 0 0 Q 20 10, 35 5 Q 15 -10, 0 0" fill="#fbcfe8"/>
    </g>
  );
}

function HangingLotusChain({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 400" width="100%" height="100%" className={className}>
      <g>
        {/* Stems */}
        <path d="M 100 -50 Q 80 50, 120 150 T 80 300 T 110 400" fill="none" stroke="#84cc16" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        <path d="M 100 -50 Q 120 80, 80 200 T 130 380" fill="none" stroke="#84cc16" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />

        {/* Lotus 1 (Top) */}
        <LotusFlower x={100} y={80} scale={0.7} rotation={15} />
        
        {/* Lotus 2 */}
        <LotusFlower x={80} y={220} scale={0.6} rotation={-10} />
        
        {/* Lotus 3 (Bottom) */}
        <LotusFlower x={110} y={350} scale={0.75} rotation={5} />
      </g>
    </svg>
  );
}

function SmallFlower({ color = "#f472b6", size = 40, className = "" }: { color?: string, size?: number, className?: string }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className}>
      <g transform="translate(50, 50)">
        {[...Array(5)].map((_, i) => (
          <ellipse key={i} cx="0" cy="-20" rx="15" ry="25" fill={color} transform={`rotate(${i * 72})`} />
        ))}
        <circle cx="0" cy="0" r="12" fill={color === "#f472b6" ? "#fcd34d" : "#fff"} />
      </g>
    </svg>
  );
}

function KasavuStripe() {
  return (
    <div className="w-full flex" style={{ height: "4px" }}>
      <div className="flex-1" style={{ background: C.yellow }} />
      <div style={{ width: "25%", background: `linear-gradient(90deg,${C.yellow},${C.pink},${C.yellow})` }} />
      <div className="flex-1" style={{ background: C.yellow }} />
    </div>
  );
}

/* ── Typewriter hook ── */
function useTypewriter(text: string, speed = 25) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed(""); setDone(false);
    if (!text) return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(iv); setDone(true); }
    }, speed);
    return () => clearInterval(iv);
  }, [text, speed]);
  return { displayed, done };
}


export default function ResultsPage() {
  const router = useRouter();
  const [data, setData] = useState<ResultData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("onam_result");
      if (raw) setData(JSON.parse(raw) as ResultData);
    } catch { /* ignore */ }
  }, []);

  const demo: ResultData = {
    previewUrl: "https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?auto=format&fit=crop&q=80&w=600",
    mode: "roast",
    result: "മച്ചാ, നീ ഓണത്തിന് ഇറങ്ങിയത് കണ്ടപ്പോ ആ കസവ് മുണ്ടും, ടൂ സൈസ് വലുതായ ഷർട്ടും, പൊട്ടിയ ചെരിപ്പും — ഇതൊക്കെ കണ്ടിട്ട് മഹാബലി 'ഇതൊന്നും ഞാൻ കണ്ടിട്ടില്ല' എന്ന് പറഞ്ഞ് തിരിച്ച് പോയി. പൂക്കളം ഓടിയില്ല, പക്ഷേ കണ്ണ് ചിമ്മിക്കിടന്നു. 🔥",
  };

  const active = data || demo;
  const isRoast = active.mode === "roast";
  const { displayed, done } = useTypewriter(active.result);

  const handleRegenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setData(prev => ({
        ...(prev || demo),
        result: isRoast
          ? "ഡാ, നിൻ്റെ ഓണം ഫോട്ടോ കണ്ടപ്പോ തൃശൂർ പൂരം ഒരു ഗ്ലാസ് വെള്ളം കഴിച്ചിട്ട് 'ഇനി ഞാൻ ഇല്ല' എന്ന് ഓടിപ്പോയി. പുലിക്കളി കണ്ടവൻ പോലും നിൻ്റെ ഔട്ട്ഫിറ്റ് കണ്ടിട്ട് ആ ചായം ഒഴിഞ്ഞ് കളഞ്ഞു. 🔥"
          : "ഈ ഓണ പ്രഭാതത്തിൽ നിന്നെ കാണുമ്പോൾ, നനഞ്ഞ വരമ്പിലൂടെ ഒഴുകുന്ന ഒരു നേർത്ത മഴ ഓർമ്മ വരുന്നു — ശാന്തം, സ്നേഹം, കേരളം ഒരിക്കലും മറക്കാത്തത്. 💛",
      }));
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ background: C.bg }}>
      
      {/* Background Window Decorations */}
      {/* Top Right Hanging Lotus */}
      <div className="fixed top-0 right-0 w-[120px] md:w-[200px] h-[300px] md:h-[500px] pointer-events-none z-0 transform translate-x-6 -translate-y-2">
         <HangingLotusChain />
      </div>

      {/* Scattered Small Flowers */}
      <div className="fixed top-12 left-12 pointer-events-none animate-pulse z-0">
         <SmallFlower color="#f472b6" size={32} />
      </div>
      <div className="fixed top-1/3 left-8 pointer-events-none animate-bounce z-0" style={{ animationDuration: '4s' }}>
         <SmallFlower color="#fcd34d" size={24} />
      </div>
      <div className="fixed bottom-24 left-1/4 pointer-events-none animate-pulse z-0">
         <SmallFlower color="#fcd34d" size={40} />
      </div>
      <div className="fixed top-32 right-1/4 pointer-events-none animate-bounce z-0" style={{ animationDuration: '3.5s' }}>
         <SmallFlower color="#f472b6" size={28} />
      </div>
      <div className="fixed bottom-12 right-12 pointer-events-none animate-pulse z-0">
         <SmallFlower color="#fcd34d" size={20} />
      </div>
      
      {/* ── Nav ── */}
      <nav className="sticky top-0 z-50 w-full flex items-center justify-between px-5 py-3 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <button type="button" onClick={() => router.push("/")} className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-black transition-colors">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>

        <div className="flex items-center gap-2">
          {/* IEDC Logo Placeholder */}
          <div className="w-8 h-8 rounded-full flex items-center justify-center border border-dashed border-[#b06030] bg-[#fff9da] text-[8px] font-bold text-[#b06030]">
            LOGO
          </div>
          <span style={{ fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:"1.05rem", color: C.text }}>
            Onam Unfiltered
          </span>
        </div>

        <div className="w-[60px]" /> {/* Spacer for centering */}
      </nav>

      {/* ── Main Content (Mobile Focused) ── */}
      <main className="flex-1 w-full max-w-md mx-auto px-5 py-8 flex flex-col items-center justify-center">
        
        {/* Header */}
        <div className="text-center mb-6 z-10 relative">
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"1.4rem", fontWeight:700, color: C.pink }}>
            {isRoast ? "✦ Your Roast is Ready 🔥" : "✦ Your Vibe is Ready ✨"}
          </h1>
        </div>

        {/* The Vertical Card */}
        <div className="w-full bg-white rounded-3xl overflow-hidden shadow-xl relative z-10" style={{ border: `1px solid ${C.cardBorder}` }}>

          {/* Top: Photo Area */}
          <div className="w-full flex justify-center pt-8 pb-4 relative bg-transparent">
            <div className="relative overflow-hidden rounded-2xl shadow-md border" style={{ width: "65%", aspectRatio: "4/5", borderColor: C.cardBorder }}>
              {active.previewUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={active.previewUrl} alt="Uploaded Photo" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-2 bg-gray-50">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5" />
                    <circle cx="8.5" cy="8.5" r="1.5" strokeWidth="1.5" />
                    <path d="M21 15l-5-5L5 21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm">No photo uploaded</span>
                </div>
              )}
              
              {/* Absolute badge on photo */}
              <div className="absolute top-2 right-2 bg-[#fff9da] border border-dashed border-[#b06030] w-8 h-8 rounded-full flex items-center justify-center text-[8px] font-bold text-[#b06030] shadow-sm scale-90 origin-top-right">
                LOGO
              </div>
            </div>
          </div>

          <div className="px-8"><KasavuStripe /></div>

          {/* Bottom: Roast Text Area */}
          <div className="p-7 text-center relative" style={{ background: "linear-gradient(to bottom, #fff, #fffbf2)" }}>
            
            {loading ? (
              <div className="py-10 flex flex-col items-center justify-center">
                <div style={{ animation: "spin-slow 3s linear infinite" }}>
                  <PookalamRing size={48} />
                </div>
                <p className="mt-4 text-sm font-medium" style={{ color: C.textSoft }}>Generating magic...</p>
              </div>
            ) : (
              <>
                <p className="relative z-10 min-h-[3rem]"
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontSize: "1rem",
                    lineHeight: 1.5,
                    color: C.text,
                  }}
                >
                  {displayed}
                  {!done && (
                    <span className="inline-block w-0.5 h-5 ml-1 align-middle rounded-full"
                      style={{ background: C.pink, animation: "blink 0.8s step-end infinite" }} />
                  )}
                </p>
                <div className="mt-4 flex justify-center opacity-30">
                  <svg width="40" height="10" viewBox="0 0 40 10" fill="none">
                    <circle cx="20" cy="5" r="3" fill={C.pink} />
                    <line x1="0" y1="5" x2="14" y2="5" stroke={C.yellow} strokeWidth="1.5" />
                    <line x1="26" y1="5" x2="40" y2="5" stroke={C.yellow} strokeWidth="1.5" />
                  </svg>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Actions (Stacked for mobile) */}
        <div className="w-full mt-6 flex flex-col gap-3">
          
          {/* Share to Instagram (Primary) */}
          <button type="button" 
            className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-bold text-white transition-transform active:scale-[0.98] shadow-lg"
            style={{ background: `linear-gradient(135deg, ${C.pink}, ${C.yellow})` }}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            Share to Instagram Story
          </button>

          <div className="flex gap-3">
            {/* Regenerate */}
            <button type="button" onClick={handleRegenerate}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-transform active:scale-[0.98] bg-white border shadow-sm"
              style={{ borderColor: C.cardBorder, color: C.text }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4v6h6M20 20v-6h-6" />
                <path d="M4.93 19.07A10 10 0 1 1 19.07 4.93" />
              </svg>
              Regenerate
            </button>
            
            {/* Copy */}
            <button type="button" onClick={() => navigator.clipboard.writeText(active.result)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-transform active:scale-[0.98] bg-white border shadow-sm"
              style={{ borderColor: C.cardBorder, color: C.text }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Copy Text
            </button>
          </div>
        </div>

        {/* Footer info */}
        <p className="mt-8 text-[10px] tracking-widest uppercase font-semibold text-center" style={{ color: C.textSoft, opacity: 0.6 }}>
          IEDC · Onam Unfiltered · 2026
        </p>

      </main>
    </div>
  );
}
