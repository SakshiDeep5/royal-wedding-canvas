import { motion } from "framer-motion";
import { FloralCorner, PalaceSilhouette, GoldenDustField, AmbientGlow, SectionDivider, Lotus } from "./Ornaments";
import { wedding } from "./data";

export function SaveTheDate() {
  return (
    <section id="save-the-date" className="relative overflow-hidden paper-bg py-24 md:py-32">
      <AmbientGlow intensity={0.15} />
      <GoldenDustField count={22} />
      <FloralCorner pos="tl" className="w-40 md:w-56 opacity-70" />
      <FloralCorner pos="br" className="w-40 md:w-56 opacity-70" />

      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Date Reveal</motion.p>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-4 text-4xl md:text-6xl italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>Save the Date</motion.h2>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-6"><SectionDivider /></motion.div>
      </div>

      <div className="relative mx-auto mt-16 max-w-2xl px-4">
        {/* Revealed invitation */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[4/5] md:aspect-[16/11] invitation-card rounded-[18px] flex flex-col items-center justify-center text-center px-6 py-10 shadow-2xl"
        >
          <div aria-hidden className="pointer-events-none absolute inset-3 md:inset-4 rounded-[14px] border border-gold/40" />
          <div aria-hidden className="pointer-events-none absolute inset-4 md:inset-6 rounded-[10px] border border-gold/15" />
          
          <Lotus className="absolute top-6 md:top-8 left-1/2 -translate-x-1/2 w-14 h-14 opacity-90" />
          
          <div className="mt-12 md:mt-16 z-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Save the Date</p>
            <p className="mt-6 text-5xl md:text-7xl text-maroon tracking-[0.14em]" style={{ fontFamily: "var(--font-serif)" }}>{wedding.weddingDateShort}</p>
            <p className="mt-4 text-xs md:text-sm uppercase tracking-[0.5em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>{wedding.city}</p>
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