import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mandala } from "./Ornaments";
import { wedding } from "./data";

export function OpeningExperience({ onEnter }: { onEnter: () => void }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOpening(true), 2000); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!opening) return;
    const t = setTimeout(() => { setGone(true); onEnter(); }, 1800);
    return () => clearTimeout(t);
  }, [opening, onEnter]);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-burgundy" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.35), transparent 55%)" }} />
          <motion.div className="absolute left-0 top-0 h-full w-1/2" style={{ background: "linear-gradient(90deg, #4E1027 0%, #6D071A 60%, #2a0510 100%)", borderRight: "2px solid #D4AF37", boxShadow: "inset -30px 0 60px rgba(0,0,0,0.5)" }} initial={{ x: 0 }} animate={{ x: opening ? "-100%" : 0 }} transition={{ duration: 1.6, ease: [0.7, 0, 0.2, 1] }}>
            <div className="absolute right-8 top-1/2 -translate-y-1/2 text-gold/60"><Mandala className="h-64 w-64" /></div>
          </motion.div>
          <motion.div className="absolute right-0 top-0 h-full w-1/2" style={{ background: "linear-gradient(-90deg, #4E1027 0%, #6D071A 60%, #2a0510 100%)", borderLeft: "2px solid #D4AF37", boxShadow: "inset 30px 0 60px rgba(0,0,0,0.5)" }} initial={{ x: 0 }} animate={{ x: opening ? "100%" : 0 }} transition={{ duration: 1.6, ease: [0.7, 0, 0.2, 1] }}>
            <div className="absolute left-8 top-1/2 -translate-y-1/2 text-gold/60"><Mandala className="h-64 w-64" /></div>
          </motion.div>
          <motion.div className="relative z-10 text-center text-ivory px-6" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: opening ? 0 : 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.3 }}>
            <p className="text-xs uppercase tracking-[0.5em] text-gold mb-6" style={{ fontFamily: "var(--font-display)" }}>Shubh Vivah</p>
            <h1 className="text-5xl md:text-7xl font-light" style={{ fontFamily: "var(--font-serif)" }}>{wedding.brideName} <span className="text-gold">&</span> {wedding.groomName}</h1>
            <p className="mt-6 text-sm tracking-[0.4em] text-ivory/70">Opening the doors…</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
