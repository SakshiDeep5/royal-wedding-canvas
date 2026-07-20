import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, AmbientGlow, GoldenDustField } from "./Ornaments";

const captions = [
  "Where it all began",
  "Golden hour, together",
  "Roka mornings",
  "Ring ceremony",
  "Family joy",
  "Sangeet rehearsals",
  "Us, always",
  "Little moments",
  "Forever begins here",
];

export function Gallery() {
  const imgs = wedding.gallery;
  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const stripRef = useRef<HTMLDivElement>(null);
  const THUMB_W = 120; // px width of each thumbnail + gap

  const goTo = useCallback((idx: number) => {
    if (idx === activeIdx) return;
    setDirection(idx > activeIdx ? 1 : -1);
    setPrevIdx(activeIdx);
    setActiveIdx(idx);
    // Scroll the thumbnail strip to keep selection visible
    if (stripRef.current) {
      const el = stripRef.current.children[idx] as HTMLElement;
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  }, [activeIdx]);

  const scrollStrip = (dir: 1 | -1) => {
    if (stripRef.current) {
      stripRef.current.scrollBy({ left: dir * THUMB_W * 3, behavior: "smooth" });
    }
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, scale: 1.04, x: d > 0 ? 30 : -30 }),
    center: { opacity: 1, scale: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, scale: 0.97, x: d > 0 ? -30 : 30 }),
  };

  return (
    <section id="gallery" className="relative paper-bg py-20 md:py-28 overflow-hidden">
      <AmbientGlow intensity={0.1} />
      <GoldenDustField count={24} />
      <FloralCorner pos="tr" className="w-40 md:w-52 opacity-45" />
      <FloralCorner pos="bl" className="w-40 md:w-52 opacity-45" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-8">
        <SectionTitle
          eyebrow="An Editorial"
          title="Moments in Frame"
          subtitle="A curated gallery of memories, crafted with love."
        />

        {/* Main Viewer Card */}
        <div className="mt-12 md:mt-16 rounded-[24px] overflow-hidden bg-white/60 backdrop-blur-md border border-gold/30 shadow-[0_30px_80px_-20px_rgba(78,16,39,0.35),0_0_0_1px_rgba(212,175,55,0.1)]">

          {/* Featured Image — locked 16:9 aspect */}
          <div className="relative w-full" style={{ paddingBottom: "60%" }}>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={activeIdx}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={imgs[activeIdx]}
                  alt={captions[activeIdx] ?? `Moment ${activeIdx + 1}`}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                {/* Caption overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 px-6 py-5 md:px-8 md:py-6">
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>
                    {String(activeIdx + 1).padStart(2, "0")} / {String(imgs.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-xl md:text-3xl italic text-ivory" style={{ fontFamily: "var(--font-serif)" }}>
                    {captions[activeIdx] ?? `Moment ${activeIdx + 1}`}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

          {/* Thumbnail Strip */}
          <div className="relative bg-[#FAF5EC]/80 px-12 md:px-16 py-4 md:py-5">
            {/* Left arrow */}
            <button
              onClick={() => scrollStrip(-1)}
              aria-label="Scroll thumbnails left"
              className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/80 backdrop-blur border border-gold/30 flex items-center justify-center text-burgundy hover:bg-gold hover:text-white hover:border-gold transition-all shadow-md"
            >
              <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
            </button>

            {/* Scrollable strip — hide scrollbar */}
            <div
              ref={stripRef}
              className="flex gap-3 md:gap-4 overflow-x-auto"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {imgs.map((src, i) => {
                const isActive = i === activeIdx;
                return (
                  <motion.button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={captions[i] ?? `Photo ${i + 1}`}
                    className="relative shrink-0 rounded-[12px] overflow-hidden focus:outline-none"
                    style={{ width: 100, height: 70 }}
                    animate={{
                      scale: isActive ? 1.08 : 1,
                      boxShadow: isActive
                        ? "0 0 0 2.5px #D4AF37, 0 0 18px rgba(212,175,55,0.55), 0 8px 24px -8px rgba(78,16,39,0.4)"
                        : "0 2px 8px rgba(0,0,0,0.12)",
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    whileHover={{ scale: isActive ? 1.08 : 1.04 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <img
                      src={src}
                      alt={captions[i] ?? `Moment ${i + 1}`}
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                    {/* Active glow overlay */}
                    {isActive && (
                      <motion.div
                        layoutId="thumb-glow"
                        className="absolute inset-0 bg-gold/10 pointer-events-none"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    {!isActive && (
                      <div className="absolute inset-0 bg-burgundy/20 pointer-events-none transition-opacity hover:opacity-0" />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Right arrow */}
            <button
              onClick={() => scrollStrip(1)}
              aria-label="Scroll thumbnails right"
              className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/80 backdrop-blur border border-gold/30 flex items-center justify-center text-burgundy hover:bg-gold hover:text-white hover:border-gold transition-all shadow-md"
            >
              <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </div>

        {/* Main prev/next navigation */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => goTo(Math.max(0, activeIdx - 1))}
            disabled={activeIdx === 0}
            aria-label="Previous image"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 border border-gold/30 text-burgundy text-xs uppercase tracking-[0.3em] hover:bg-gold hover:text-white hover:border-gold disabled:opacity-30 disabled:hover:bg-white/70 disabled:hover:text-burgundy disabled:hover:border-gold/30 transition-all shadow-sm backdrop-blur-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            onClick={() => goTo(Math.min(imgs.length - 1, activeIdx + 1))}
            disabled={activeIdx === imgs.length - 1}
            aria-label="Next image"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 border border-gold/30 text-burgundy text-xs uppercase tracking-[0.3em] hover:bg-gold hover:text-white hover:border-gold disabled:opacity-30 disabled:hover:bg-white/70 disabled:hover:text-burgundy disabled:hover:border-gold/30 transition-all shadow-sm backdrop-blur-sm"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <style>{`
        #gallery [data-scrollhide]::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
