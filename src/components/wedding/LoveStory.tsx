import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { wedding } from "./data";

/* ─── Story data is exactly 4 items ─── */
const STORIES = wedding.loveStory.slice(0, 4);
const CAPTIONS = ["The first glance", "Conversations", "Little moments", "Still choosing you"];
const NUMBERS = ["01", "02", "03", "04"];

/* ─── Floral SVG (minimal, matching luxury theme) ─── */
const FloralLine = () => (
  <svg viewBox="0 0 200 18" className="w-full max-w-[200px] opacity-40" aria-hidden>
    <line x1="0" y1="9" x2="70" y2="9" stroke="#D4AF37" strokeWidth="0.6" />
    <circle cx="80" cy="9" r="2.5" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
    <path d="M88 9 Q95 4 100 9 Q105 14 112 9" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
    <circle cx="120" cy="9" r="2.5" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
    <line x1="130" y1="9" x2="200" y2="9" stroke="#D4AF37" strokeWidth="0.6" />
  </svg>
);

export function LoveStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = STORIES.length;
  const mobileRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  
  // Refs for scrolling to active items on desktop
  const leftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightRefs = useRef<(HTMLDivElement | null)[]>([]);

  /* ─── Navigate ─── */
  const goTo = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setActiveIdx(clamped);
    
    // Smooth scroll the active items into view if we are on desktop
    if (window.innerWidth >= 768) {
      setTimeout(() => {
        const leftEl = leftRefs.current[clamped];
        if (leftEl) leftEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 50);
    }
  }, [total]);

  /* ─── Touch/swipe (mobile) ─── */
  useEffect(() => {
    const el = mobileRef.current;
    if (!el) return;
    const onStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
      touchStartY.current = e.touches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touchStartX.current;
      const dy = e.changedTouches[0].clientY - touchStartY.current;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
        goTo(activeIdx + (dx < 0 ? 1 : -1));
      }
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [activeIdx, goTo]);

  /* ─── Keyboard ─── */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo(activeIdx - 1);
      if (e.key === "ArrowRight") goTo(activeIdx + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, goTo]);

  return (
    <section
      id="story"
      aria-label="Our Love Story"
      className="relative overflow-x-hidden bg-[#FAF8F4] py-16 md:py-24"
      style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 60%)" }}
    >
      {/* Floral corner accents */}
      <div className="pointer-events-none absolute top-0 left-0 w-32 h-32 opacity-15" aria-hidden
        style={{ backgroundImage: "radial-gradient(circle at 0% 0%, rgba(212,175,55,0.4) 0%, transparent 70%)" }} />
      <div className="pointer-events-none absolute top-0 right-0 w-32 h-32 opacity-15" aria-hidden
        style={{ backgroundImage: "radial-gradient(circle at 100% 0%, rgba(212,175,55,0.4) 0%, transparent 70%)" }} />

      <div className="relative mx-auto max-w-[1280px] px-4 md:px-8">
        
        {/* ══ HEADER ══ */}
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <p className="text-[10px] uppercase tracking-[0.45em] text-[#D4AF37]" style={{ fontFamily: "var(--font-display)" }}>
              Our Journey
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
          <h2 className="text-[clamp(2.4rem,5vw,3.8rem)] leading-tight text-[#4A0E17]" style={{ fontFamily: "var(--font-serif)" }}>
            Love Story
          </h2>
        </div>

        {/* ══ DESKTOP 2-COLUMN LAYOUT (≥768px) ══ */}
        <div className="hidden md:flex gap-10 lg:gap-16 items-start justify-center">
          
          {/* ── LEFT: Film Strip (38-40%) ── */}
          <div className="w-[40%] max-w-[420px] flex-shrink-0">
            {/* Continuous black film container */}
            <div 
              className="relative rounded-[4px] overflow-hidden bg-[#0c0906] flex flex-col"
              style={{ padding: "20px 24px", boxShadow: "0 24px 64px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.08)" }}
            >
              {/* Film perforations and edge text - Left */}
              <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 flex flex-col items-center overflow-hidden" aria-hidden>
                {/* Text along edge */}
                <div className="absolute top-1/4 -rotate-90 text-[#e68a30] text-[8px] tracking-widest font-mono whitespace-nowrap opacity-80" style={{ transformOrigin: "center" }}>
                  KODAK PORTRA 400
                </div>
                <div className="absolute top-3/4 -rotate-90 text-[#e68a30] text-[8px] tracking-widest font-mono whitespace-nowrap opacity-80" style={{ transformOrigin: "center" }}>
                  11A
                </div>
                {/* Perforation holes */}
                <div className="absolute inset-y-0 flex flex-col justify-around py-4">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div key={i} className="w-[8px] h-[10px] bg-[#FAF8F4] rounded-[1px] opacity-10" />
                  ))}
                </div>
              </div>

              {/* Film perforations and edge text - Right */}
              <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 flex flex-col items-center overflow-hidden" aria-hidden>
                <div className="absolute top-1/2 -rotate-90 text-[#e68a30] text-[8px] tracking-widest font-mono whitespace-nowrap opacity-80" style={{ transformOrigin: "center" }}>
                  KODAK PORTRA 400
                </div>
                {/* Perforation holes */}
                <div className="absolute inset-y-0 flex flex-col justify-around py-4">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div key={i} className="w-[8px] h-[10px] bg-[#FAF8F4] rounded-[1px] opacity-10" />
                  ))}
                </div>
              </div>

              {/* Exactly 4 images stacked */}
              <div className="flex flex-col gap-5 z-10 w-full relative">
                {STORIES.map((story, i) => {
                  const isActive = i === activeIdx;
                  return (
                    <div 
                      key={i} 
                      ref={el => { leftRefs.current[i] = el; }}
                      className="relative w-full aspect-[4/3] rounded-[6px] overflow-hidden transition-all duration-600 cursor-pointer"
                      onClick={() => goTo(i)}
                      style={{
                        transform: isActive ? "scale(1)" : "scale(0.96)",
                        opacity: isActive ? 1 : 0.45,
                        filter: isActive ? "none" : "blur(0.8px)",
                        boxShadow: isActive ? "0 0 20px rgba(212,175,55,0.25), 0 0 0 1px rgba(212,175,55,0.4)" : "none",
                        willChange: "transform, opacity, filter"
                      }}
                    >
                      <img 
                        src={story.image} 
                        alt={story.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                        style={{ filter: isActive ? "saturate(1.05) brightness(1)" : "saturate(0.8) brightness(0.9)" }}
                      />
                      {/* Dark gradient for text readability */}
                      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom right, rgba(0,0,0,0.4) 0%, transparent 40%)" }} />
                      
                      {/* Handwritten caption (reference match) */}
                      <div className="absolute top-3 left-3 flex flex-col pointer-events-none" style={{ color: "#3d1c1c" }}>
                        <span className="text-[11px] font-bold tracking-wider" style={{ fontFamily: "var(--font-display)", color: "rgba(255,255,255,0.9)" }}>
                          {NUMBERS[i]}
                        </span>
                        <span className="text-[13px] leading-tight mt-1" style={{ fontFamily: "'Caveat', cursive, var(--font-serif)", color: "rgba(255,255,255,0.95)" }}>
                          {CAPTIONS[i]}
                        </span>
                        <span className="text-[12px] mt-1" style={{ color: "rgba(255,255,255,0.8)" }}>♡</span>
                      </div>

                      {/* Soft luxury glow when active */}
                      {isActive && (
                        <div className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 0 1px rgba(212,175,55,0.5)" }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Story Cards (60-62%) ── */}
          <div className="w-[60%] flex flex-col justify-between py-[20px]" style={{ minHeight: "100%" }}>
            {STORIES.map((story, i) => {
              const isActive = i === activeIdx;
              return (
                <div 
                  key={i}
                  ref={el => { rightRefs.current[i] = el; }}
                  className="relative p-6 rounded-[8px] transition-all duration-600 cursor-pointer flex flex-col justify-center"
                  onClick={() => goTo(i)}
                  style={{
                    height: "calc(25% - 15px)", // Match film strip spacing roughly
                    marginBottom: i < STORIES.length - 1 ? "20px" : "0",
                    transform: isActive ? "scale(1)" : "scale(0.95)",
                    opacity: isActive ? 1 : 0.4,
                    filter: isActive ? "none" : "blur(0.5px)",
                    background: isActive ? "linear-gradient(135deg, rgba(255,253,248,0.95) 0%, rgba(251,246,236,0.95) 100%)" : "transparent",
                    border: isActive ? "1px solid rgba(212,175,55,0.4)" : "1px solid transparent",
                    boxShadow: isActive ? "0 12px 40px rgba(78,16,39,0.08), 0 2px 8px rgba(212,175,55,0.08)" : "none",
                    willChange: "transform, opacity, filter"
                  }}
                >
                  <div className="flex gap-6 items-start">
                    {/* Torn paper style number */}
                    <div className="text-[4.5rem] leading-[0.8] select-none text-[#D4AF37]/20" style={{ fontFamily: "var(--font-serif)" }}>
                      {NUMBERS[i]}
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-1 font-bold" style={{ fontFamily: "var(--font-display)" }}>
                        {story.date}
                      </p>
                      <h3 className="text-[1.3rem] leading-tight text-[#4A0E17] mb-2" style={{ fontFamily: "var(--font-serif)" }}>
                        {story.title}
                      </h3>
                      {isActive && (
                        <p className="text-[#4A0E17]/70 text-[0.9rem] leading-relaxed italic" style={{ fontFamily: "var(--font-serif)" }}>
                          {story.text}
                        </p>
                      )}
                      
                      {/* Decorative elements */}
                      {isActive && (
                        <div className="mt-4 flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[#D4AF37]/60 text-sm">♡</span>
                            <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/30 to-transparent" />
                          </div>
                          <FloralLine />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ══ MOBILE LAYOUT (<768px) ══ */}
        <div className="md:hidden w-full max-w-[500px] mx-auto" ref={mobileRef} style={{ touchAction: "pan-y" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              {/* Image in Kodak frame */}
              <div 
                className="relative rounded-[4px] overflow-hidden bg-[#0c0906] flex flex-col p-4 w-full"
                style={{ boxShadow: "0 12px 32px rgba(0,0,0,0.25)" }}
              >
                {/* Perforations left/right */}
                <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-4 flex flex-col justify-around py-2" aria-hidden>
                  {Array.from({ length: 12 }).map((_, i) => <div key={i} className="w-[4px] h-[8px] bg-[#FAF8F4] rounded-[1px] opacity-15 mx-auto" />)}
                </div>
                <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-4 flex flex-col justify-around py-2" aria-hidden>
                  {Array.from({ length: 12 }).map((_, i) => <div key={i} className="w-[4px] h-[8px] bg-[#FAF8F4] rounded-[1px] opacity-15 mx-auto" />)}
                </div>

                <div className="relative w-full aspect-[4/3] rounded-[6px] overflow-hidden mx-auto" style={{ width: "calc(100% - 16px)" }}>
                  <img 
                    src={STORIES[activeIdx].image} 
                    alt={STORIES[activeIdx].title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to bottom right, rgba(0,0,0,0.4) 0%, transparent 40%)" }} />
                  <div className="absolute top-2 left-2 flex flex-col pointer-events-none">
                    <span className="text-[10px] font-bold tracking-wider" style={{ fontFamily: "var(--font-display)", color: "rgba(255,255,255,0.9)" }}>
                      {NUMBERS[activeIdx]}
                    </span>
                    <span className="text-[12px] leading-tight mt-0.5" style={{ fontFamily: "'Caveat', cursive, var(--font-serif)", color: "rgba(255,255,255,0.95)" }}>
                      {CAPTIONS[activeIdx]}
                    </span>
                    <span className="text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.8)" }}>♡</span>
                  </div>
                </div>
              </div>

              {/* Story Card */}
              <div 
                className="relative p-6 rounded-[8px] flex flex-col items-center text-center"
                style={{
                  background: "linear-gradient(135deg, rgba(255,253,248,0.98) 0%, rgba(251,246,236,0.98) 100%)",
                  border: "1px solid rgba(212,175,55,0.3)",
                  boxShadow: "0 8px 24px rgba(78,16,39,0.06)"
                }}
              >
                <div className="absolute top-3 left-4 text-[3.5rem] leading-[0.8] select-none text-[#D4AF37]/15" style={{ fontFamily: "var(--font-serif)" }}>
                  {NUMBERS[activeIdx]}
                </div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-2 font-bold z-10" style={{ fontFamily: "var(--font-display)" }}>
                  {STORIES[activeIdx].date}
                </p>
                <h3 className="text-[1.4rem] leading-tight text-[#4A0E17] mb-3 z-10" style={{ fontFamily: "var(--font-serif)" }}>
                  {STORIES[activeIdx].title}
                </h3>
                <p className="text-[#4A0E17]/75 text-[0.95rem] leading-relaxed italic z-10" style={{ fontFamily: "var(--font-serif)" }}>
                  {STORIES[activeIdx].text}
                </p>
                <div className="mt-4 flex flex-col gap-2 items-center w-full z-10">
                  <div className="flex items-center gap-2 w-full justify-center">
                    <div className="h-px w-8 bg-gradient-to-l from-[#D4AF37]/40 to-transparent" />
                    <span className="text-[#D4AF37]/60 text-sm">♡</span>
                    <div className="h-px w-8 bg-gradient-to-r from-[#D4AF37]/40 to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ══ NAVIGATION ══ */}
        <div className="mt-12 md:mt-16 flex items-center justify-center gap-6">
          <button
            onClick={() => goTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Previous story"
            className="group flex h-10 w-10 md:min-w-[120px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-white/80 px-0 md:px-5 text-[10px] uppercase tracking-[0.2em] text-[#4A0E17] shadow-sm backdrop-blur transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#FAF8F4] disabled:cursor-not-allowed disabled:opacity-30"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
            <span className="hidden md:inline">Previous</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="h-px w-4 md:w-6 bg-[#D4AF37]/40" />
            <span
              className="text-[1rem] md:text-[1.1rem] tracking-[0.15em] text-[#4A0E17]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {NUMBERS[activeIdx]} / 04
            </span>
            <div className="h-px w-4 md:w-6 bg-[#D4AF37]/40" />
          </div>

          <button
            onClick={() => goTo(activeIdx + 1)}
            disabled={activeIdx === total - 1}
            aria-label="Next story"
            className="group flex h-10 w-10 md:min-w-[120px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-white/80 px-0 md:px-5 text-[10px] uppercase tracking-[0.2em] text-[#4A0E17] shadow-sm backdrop-blur transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#FAF8F4] disabled:cursor-not-allowed disabled:opacity-30"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="hidden md:inline">Next</span>
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>

      </div>
    </section>
  );
}
