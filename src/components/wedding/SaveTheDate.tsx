import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FloralCorner, PalaceSilhouette, GoldenDustField, AmbientGlow, SectionDivider, Lotus } from "./Ornaments";
import { wedding } from "./data";

export function SaveTheDate() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Progress through the section: 0 (closed) → 1 (fully open)
  const openY = useTransform(scrollYProgress, [0.15, 0.55], [0, 1]);
  const leftRotate = useTransform(openY, [0, 1], [0, -155]);
  const rightRotate = useTransform(openY, [0, 1], [0, 155]);
  const revealOpacity = useTransform(openY, [0.35, 0.75], [0, 1]);
  const revealY = useTransform(openY, [0.35, 0.85], [40, 0]);

  return (
    <section id="save-the-date" ref={ref} className="relative overflow-hidden paper-bg py-24 md:py-32">
      <AmbientGlow intensity={0.15} />
      <GoldenDustField count={22} />
      <FloralCorner pos="tl" className="w-40 md:w-56 opacity-70" />
      <FloralCorner pos="br" className="w-40 md:w-56 opacity-70" />

      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Date Reveal</p>
        <h2 className="mt-4 text-4xl md:text-6xl italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>Save the Date</h2>
        <div className="mt-6"><SectionDivider /></div>
        <p className="mt-6 text-burgundy/70 text-lg" style={{ fontFamily: "var(--font-serif)" }}>Scroll gently, and let the invitation unfold…</p>
      </div>

      <div className="relative mx-auto mt-16 max-w-4xl px-4" style={{ perspective: "1600px" }}>
        <div className="relative aspect-[16/10] w-full">
          {/* Inner revealed invitation */}
          <motion.div
            style={{ opacity: revealOpacity, y: revealY }}
            className="absolute inset-4 md:inset-8 invitation-card rounded-[18px] flex flex-col items-center justify-center text-center px-6 py-10"
          >
            <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[14px] border border-gold/40" />
            <Lotus className="top-6 left-1/2 -translate-x-1/2 w-14 h-14 opacity-90" />
            <div className="mt-16">
              <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Save the Date</p>
              <p className="mt-6 text-5xl md:text-7xl text-maroon tracking-[0.14em]" style={{ fontFamily: "var(--font-serif)" }}>{wedding.weddingDateShort}</p>
              <p className="mt-3 text-xs md:text-sm uppercase tracking-[0.5em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>{wedding.city}</p>
            </div>
            <div className="relative mt-6 h-24 w-full opacity-70">
              <PalaceSilhouette opacity={0.7} />
            </div>
            <p className="mt-2 italic text-burgundy/70 text-lg" style={{ fontFamily: "var(--font-serif)" }}>We can't wait to celebrate with you.</p>
          </motion.div>

          {/* Left fold */}
          <motion.div
            className="absolute left-0 top-0 h-full w-1/2 origin-right"
            style={{
              rotateY: leftRotate,
              transformStyle: "preserve-3d",
              background: "linear-gradient(90deg, #FBF6EC 0%, #F5EAD6 100%)",
              boxShadow: "inset -20px 0 30px -20px rgba(78,16,39,0.35), 0 20px 50px -20px rgba(78,16,39,0.35)",
              borderTopLeftRadius: "18px",
              borderBottomLeftRadius: "18px",
            }}
          >
            <div className="absolute inset-3 rounded-md border border-gold/40" />
            <div className="absolute inset-6 rounded-md border border-gold/15" />
            <FloralCorner pos="tl" className="w-32 md:w-48 opacity-90" />
            <FloralCorner pos="bl" className="w-32 md:w-48 opacity-80" />
          </motion.div>

          {/* Right fold */}
          <motion.div
            className="absolute right-0 top-0 h-full w-1/2 origin-left"
            style={{
              rotateY: rightRotate,
              transformStyle: "preserve-3d",
              background: "linear-gradient(-90deg, #FBF6EC 0%, #F5EAD6 100%)",
              boxShadow: "inset 20px 0 30px -20px rgba(78,16,39,0.35), 0 20px 50px -20px rgba(78,16,39,0.35)",
              borderTopRightRadius: "18px",
              borderBottomRightRadius: "18px",
            }}
          >
            <div className="absolute inset-3 rounded-md border border-gold/40" />
            <div className="absolute inset-6 rounded-md border border-gold/15" />
            <FloralCorner pos="tr" className="w-32 md:w-48 opacity-90" />
            <FloralCorner pos="br" className="w-32 md:w-48 opacity-80" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}