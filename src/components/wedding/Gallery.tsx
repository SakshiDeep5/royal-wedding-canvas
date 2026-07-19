import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
export function Gallery() {
  const [idx, setIdx] = useState<number | null>(null);
  const imgs = wedding.gallery;
  return (
    <section id="gallery" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Moments" title="Gallery" subtitle="A glimpse of our journey together." />
        <div className="mt-20 columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {imgs.map((src, i) => (
            <motion.button key={i} onClick={() => setIdx(i)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.6, delay: (i % 6) * 0.05 }} className="group block w-full overflow-hidden rounded-2xl border border-gold/20 bg-white/50 break-inside-avoid">
              <div className="relative overflow-hidden">
                <img src={src} alt={`Wedding moment ${i + 1}`} loading="lazy" width={800} height={800} className="h-auto w-full transition-transform duration-[1500ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-burgundy/0 transition-colors duration-500 group-hover:bg-burgundy/20" />
              </div>
            </motion.button>
          ))}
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
