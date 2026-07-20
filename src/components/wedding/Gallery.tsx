import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, AmbientGlow, GoldenDustField, SectionDivider } from "./Ornaments";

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
  const [idx, setIdx] = useState<number | null>(null);
  const imgs = wedding.gallery;
  return (
    <section id="gallery" className="relative paper-bg py-24 md:py-32">
      <AmbientGlow intensity={0.1} />
      <GoldenDustField count={16} />
      <FloralCorner pos="tr" className="w-40 md:w-52 opacity-55" />
      <FloralCorner pos="bl" className="w-40 md:w-52 opacity-55" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="An Editorial" title="Moments in Frame" subtitle="A curated journal of memories, from first dates to wedding morning." />

        {/* Editorial layout: hero + magazine grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: large hero */}
          <motion.button
            onClick={() => setIdx(0)}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative lg:col-span-7 lg:row-span-2 overflow-hidden rounded-[20px] gold-frame"
          >
            <img src={imgs[0]} alt={captions[0]} loading="lazy" width={1200} height={1400} className="h-[520px] md:h-[640px] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy/70 via-burgundy/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-left text-ivory">
              <p className="text-[10px] uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Chapter One</p>
              <p className="mt-2 text-3xl md:text-4xl italic" style={{ fontFamily: "var(--font-serif)" }}>{captions[0]}</p>
            </div>
          </motion.button>

          {/* Right column: two tall */}
          {[1, 2].map((i) => (
            <motion.button
              key={i}
              onClick={() => setIdx(i)}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 * i }}
              className="group relative lg:col-span-5 overflow-hidden rounded-[20px] gold-frame"
            >
              <img src={imgs[i]} alt={captions[i]} loading="lazy" width={900} height={700} className="h-[248px] md:h-[312px] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.05]" />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy/60 via-transparent to-transparent opacity-90" />
              <p className="absolute bottom-4 left-5 text-ivory italic text-lg md:text-xl" style={{ fontFamily: "var(--font-serif)" }}>{captions[i]}</p>
            </motion.button>
          ))}

          {/* Divider ribbon */}
          <div className="lg:col-span-12 my-2"><SectionDivider label="More moments" /></div>

          {/* Magazine row */}
          {imgs.slice(3).map((src, k) => {
            const i = k + 3;
            const spans = ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-6", "lg:col-span-3", "lg:col-span-3"];
            const heights = ["h-64 md:h-80", "h-64 md:h-96", "h-64 md:h-72", "h-72 md:h-96", "h-56 md:h-72", "h-56 md:h-72"];
            return (
              <motion.button
                key={i}
                onClick={() => setIdx(i)}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: (k % 6) * 0.05 }}
                className={`group relative ${spans[k % spans.length]} overflow-hidden rounded-[16px] gold-frame`}
              >
                <img src={src} alt={captions[i] ?? `Moment ${i + 1}`} loading="lazy" width={900} height={900} className={`${heights[k % heights.length]} w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.06]`} />
                <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/25" />
                {captions[i] && (
                  <p className="absolute bottom-3 left-4 right-4 text-ivory/95 italic opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ fontFamily: "var(--font-serif)" }}>{captions[i]}</p>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {idx !== null && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIdx(null)}>
            <button onClick={() => setIdx(null)} aria-label="Close" className="absolute right-6 top-6 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20"><X className="h-6 w-6" /></button>
            <button onClick={(e) => { e.stopPropagation(); setIdx((idx - 1 + imgs.length) % imgs.length); }} aria-label="Previous" className="absolute left-6 top-1/2 -translate-y-1/2 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20"><ChevronLeft className="h-6 w-6" /></button>
            <button onClick={(e) => { e.stopPropagation(); setIdx((idx + 1) % imgs.length); }} aria-label="Next" className="absolute right-6 top-1/2 -translate-y-1/2 rounded-full bg-ivory/10 p-3 text-ivory hover:bg-ivory/20"><ChevronRight className="h-6 w-6" /></button>
            <motion.img key={idx} src={imgs[idx]} alt={`Wedding moment ${idx + 1}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
