import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { wedding } from "./data";

// Alternating L/M/L/M/L image heights (matches reference proportions)
const VARIANTS = [
  { imgH: 210 }, // Large
  { imgH: 180 }, // Medium
  { imgH: 218 }, // Large
  { imgH: 176 }, // Medium
  { imgH: 210 }, // Large (fallback)
];

// Year label area fixed height so the line position is predictable
const YEAR_AREA_H = 22; // px — year text + its margin
const DOT_RADIUS = 6;   // px — half of 12px dot
const LINE_TOP = YEAR_AREA_H + DOT_RADIUS; // = 28px from gallery-container top

export function LoveStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef  = useRef<HTMLDivElement>(null);
  const isInView  = useInView(sectionRef, { once: true, amount: 0.25 });
  const stories   = wedding.loveStory;
  const total     = stories.length;

  /* ── navigation ── */
  const goTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, idx));
    setActiveIdx(clamped);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement;
    if (child) child.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  /* ── touch/swipe ── */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let sx = 0;
    const onStart = (e: TouchEvent) => { sx = e.touches[0].clientX; };
    const onEnd   = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) goTo(activeIdx + (dx < 0 ? 1 : -1));
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend",   onEnd,   { passive: true });
    return () => { el.removeEventListener("touchstart", onStart); el.removeEventListener("touchend", onEnd); };
  }, [activeIdx]);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative overflow-hidden bg-[#FAF8F4] py-10 md:py-14"
    >
      {/* ambient warm glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 65%)" }}
      />

      <div className="relative mx-auto max-w-[1320px] px-4 md:px-10">

        {/* ══ HEADER ══ */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col items-center text-center"
        >
          <div className="mb-2 flex items-center gap-3">
            <div className="h-px w-10 bg-[#D4AF37]" />
            <p
              className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our Journey
            </p>
            <div className="h-px w-10 bg-[#D4AF37]" />
          </div>
          <h2
            className="text-[clamp(2.4rem,5vw,3.6rem)] leading-tight text-[#4A0E17]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Love Story
          </h2>
          <p
            className="mt-2 text-sm italic text-[#4A0E17]/65 md:text-base"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Every chapter of our forever.
          </p>
        </motion.div>

        {/* ══ GALLERY ══ */}
        <div className="relative">

          {/* Gold timeline line — sits exactly through connector-dot centres */}
          <div
            className="pointer-events-none absolute left-0 right-0 z-0"
            style={{ top: `${LINE_TOP}px` }}
          >
            {/* Faint track */}
            <div className="h-px w-full bg-[#D4AF37]/18" />
            {/* Animated gold fill */}
            <motion.div
              className="absolute inset-y-0 left-0 h-px bg-gradient-to-r from-[#D4AF37]/80 via-[#D4AF37] to-[#D4AF37]/80"
              initial={{ width: "0%" }}
              animate={isInView ? { width: "100%" } : {}}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            />
          </div>

          {/* Scroll track — snaps on mobile, stretches on desktop */}
          <div
            ref={trackRef}
            className="flex touch-pan-x overflow-x-auto snap-x snap-mandatory no-scrollbar md:overflow-visible"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {stories.map((item, i) => {
              const v        = VARIANTS[i % VARIANTS.length];
              const isActive = i === activeIdx;
              const year     = item.date.split(" ").pop() ?? item.date;

              return (
                <div
                  key={i}
                  className="relative flex shrink-0 flex-col items-center snap-center md:flex-1"
                  style={{ minWidth: "min(100vw, 240px)" }}
                >
                  {/* YEAR — fixed height so line top offset is stable */}
                  <motion.span
                    className="block text-center text-[10px] tracking-[0.22em] text-[#4A0E17]/45"
                    style={{
                      fontFamily: "var(--font-display)",
                      height:     `${YEAR_AREA_H}px`,
                      lineHeight: `${YEAR_AREA_H}px`,
                    }}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.12 }}
                  >
                    {year}
                  </motion.span>

                  {/* CONNECTOR DOT — on the line */}
                  <motion.div
                    className="relative z-10 mb-2"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.65 + i * 0.15, type: "spring", stiffness: 280, damping: 18 }}
                  >
                    <div
                      className={`rounded-full border-[1.5px] border-white transition-all duration-300 ${
                        isActive
                          ? "bg-[#D4AF37] shadow-[0_0_10px_3px_rgba(212,175,55,0.55)]"
                          : "bg-[#C9A84C]/75"
                      }`}
                      style={{ width: DOT_RADIUS * 2, height: DOT_RADIUS * 2 }}
                    />
                  </motion.div>

                  {/* IMAGE FRAME */}
                  <motion.button
                    onClick={() => setActiveIdx(i)}
                    className="group relative focus:outline-none"
                    animate={{
                      scale:   isActive ? 1 : 0.91,
                      opacity: isActive ? 1 : 0.68,
                    }}
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div
                      className="overflow-hidden transition-all duration-400"
                      style={{
                        width:        "clamp(128px, 16vw, 185px)",
                        height:       isActive ? `${v.imgH}px` : `${v.imgH - 18}px`,
                        borderRadius: "76px 76px 6px 6px",
                        border:       isActive
                          ? "1.5px solid rgba(212,175,55,0.85)"
                          : "1.5px solid rgba(248,244,235,0.95)",
                        boxShadow: isActive
                          ? "0 16px 44px rgba(0,0,0,0.2), 0 0 0 3px rgba(212,175,55,0.18)"
                          : "0 5px 18px rgba(0,0,0,0.09)",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                      />
                      {/* Active warm overlay */}
                      {isActive && (
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: "linear-gradient(to bottom, rgba(212,175,55,0.06), transparent 35%)",
                          }}
                        />
                      )}
                    </div>
                  </motion.button>

                  {/* TEXT — date · title · description */}
                  <motion.div
                    className="mt-3.5 w-full max-w-[185px] px-1 text-center"
                    animate={{ opacity: isActive ? 1 : 0.58 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p
                      className="text-[9px] uppercase tracking-[0.28em] text-[#D4AF37]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.date}
                    </p>

                    <h4
                      className="mt-1 text-[clamp(0.82rem,1.4vw,1rem)] leading-snug text-[#4A0E17]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {item.title}
                    </h4>

                    {/* thin ornament divider */}
                    <div className="my-2 flex items-center justify-center gap-1">
                      <div className="h-px w-5 bg-[#D4AF37]/45" />
                      <div className="h-[5px] w-[5px] rotate-45 border border-[#D4AF37]/55" />
                      <div className="h-px w-5 bg-[#D4AF37]/45" />
                    </div>

                    <p
                      className="line-clamp-3 text-[clamp(0.58rem,1vw,0.65rem)] italic leading-relaxed text-[#4A0E17]/58"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {item.text}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ══ NAVIGATION ══ */}
        <div className="mt-10 flex items-center justify-center gap-5">
          {/* Previous */}
          <button
            onClick={() => goTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            className="group flex h-10 min-w-[110px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/55 bg-white/80 px-4 text-[10px] uppercase tracking-[0.2em] text-[#4A0E17] shadow-sm backdrop-blur transition-all hover:border-[#D4AF37] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-30"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <ChevronLeft size={14} strokeWidth={1.8} />
            <span>Previous</span>
          </button>

          {/* Slide counter */}
          <div className="flex items-center gap-2">
            <div className="h-px w-5 bg-[#D4AF37]/50" />
            <div className="h-[5px] w-[5px] rotate-45 border border-[#D4AF37]/65" />
            <span
              className="text-[clamp(0.8rem,1.5vw,0.9rem)] tracking-[0.1em] text-[#4A0E17]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <div className="h-[5px] w-[5px] rotate-45 border border-[#D4AF37]/65" />
            <div className="h-px w-5 bg-[#D4AF37]/50" />
          </div>

          {/* Next */}
          <button
            onClick={() => goTo(activeIdx + 1)}
            disabled={activeIdx === total - 1}
            className="group flex h-10 min-w-[110px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/55 bg-white/80 px-4 text-[10px] uppercase tracking-[0.2em] text-[#4A0E17] shadow-sm backdrop-blur transition-all hover:border-[#D4AF37] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-30"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span>Next</span>
            <ChevronRight size={14} strokeWidth={1.8} />
          </button>
        </div>

      </div>
    </section>
  );
}
