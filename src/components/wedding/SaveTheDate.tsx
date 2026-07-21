import { motion } from "framer-motion";
import { FloralCorner, PalaceSilhouette, GoldenDustField, AmbientGlow, SectionDivider, Lotus } from "./Ornaments";
import { wedding } from "./data";

export function SaveTheDate() {
  return (
    <section id="save-the-date" className="relative overflow-hidden paper-bg mandala-bg py-20 md:py-24">
      <AmbientGlow intensity={0.15} />
      <GoldenDustField count={22} />
      <FloralCorner pos="tl" className="w-40 md:w-56 opacity-70" />
      <FloralCorner pos="br" className="w-40 md:w-56 opacity-70" />

      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Date Reveal</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-4 text-4xl md:text-6xl italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>Save the Date</motion.h2>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-6"><SectionDivider /></motion.div>
      </div>

      <div className="relative mx-auto mt-10 md:mt-16 w-[92%] max-w-2xl group/std flex justify-center">
        {/* Outer glow halo */}
        <div aria-hidden className="absolute -inset-8 rounded-[32px] pointer-events-none opacity-70 group-hover/std:opacity-100 transition-opacity duration-700" style={{
          background: "radial-gradient(ellipse at center, rgba(212,175,55,0.45), transparent 60%)",
          filter: "blur(22px)",
          animation: "gold-glow-pulse 5s ease-in-out infinite",
        }} />
        {/* Revealed invitation */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ y: -8, scale: 1.015 }}
          className="relative w-full h-auto min-h-[380px] md:aspect-[16/11] invitation-card gold-glow rounded-[18px] flex flex-col items-center justify-center text-center px-4 py-12 shadow-2xl transition-shadow duration-500"
        >
          {/* Ornate double frame */}
          <div aria-hidden className="pointer-events-none absolute inset-3 md:inset-4 rounded-[14px] border border-gold/60" />
          <div aria-hidden className="pointer-events-none absolute inset-4 md:inset-6 rounded-[10px] border border-gold/25" />
          {/* Corner ornaments */}
          <svg aria-hidden viewBox="0 0 60 60" className="absolute top-2 left-2 w-10 h-10 text-gold/80"><path d="M4 4 L28 4 M4 4 L4 28 M4 4 Q20 8 24 24" fill="none" stroke="currentColor" strokeWidth="1"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/></svg>
          <svg aria-hidden viewBox="0 0 60 60" className="absolute top-2 right-2 w-10 h-10 text-gold/80 -scale-x-100"><path d="M4 4 L28 4 M4 4 L4 28 M4 4 Q20 8 24 24" fill="none" stroke="currentColor" strokeWidth="1"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/></svg>
          <svg aria-hidden viewBox="0 0 60 60" className="absolute bottom-2 left-2 w-10 h-10 text-gold/80 -scale-y-100"><path d="M4 4 L28 4 M4 4 L4 28 M4 4 Q20 8 24 24" fill="none" stroke="currentColor" strokeWidth="1"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/></svg>
          <svg aria-hidden viewBox="0 0 60 60" className="absolute bottom-2 right-2 w-10 h-10 text-gold/80 -scale-100"><path d="M4 4 L28 4 M4 4 L4 28 M4 4 Q20 8 24 24" fill="none" stroke="currentColor" strokeWidth="1"/><circle cx="10" cy="10" r="1.6" fill="currentColor"/></svg>
          
          <Lotus className="absolute top-6 md:top-8 left-1/2 -translate-x-1/2 w-14 h-14 opacity-90" />
          
          <div className="mt-12 md:mt-16 z-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Save the Date</p>
            <p className="mt-4 md:mt-6 text-[2.75rem] md:text-7xl text-maroon tracking-[0.14em] leading-tight" style={{ fontFamily: "var(--font-serif)" }}>{wedding.weddingDateShort}</p>
            <p className="mt-3 md:mt-4 text-[10px] md:text-sm uppercase tracking-[0.5em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>{wedding.city}</p>
          </div>
          
          <div className="relative mt-8 md:mt-10 h-24 md:h-32 w-full opacity-70 z-0">
            <PalaceSilhouette opacity={0.7} />
          </div>
          
          <p className="mt-4 italic text-burgundy/70 text-lg md:text-xl z-10" style={{ fontFamily: "var(--font-serif)" }}>We can't wait to celebrate with you.</p>
        </motion.div>
      </div>
    </section>
  );
}