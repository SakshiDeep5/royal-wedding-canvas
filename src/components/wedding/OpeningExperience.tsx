import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mandala, MonogramFrame, GoldenDustField } from "./Ornaments";
import { wedding } from "./data";

export function OpeningExperience({ onEnter }: { onEnter: () => void }) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opening) return;
    const t = setTimeout(() => { setGone(true); onEnter(); }, 2200);
    return () => clearTimeout(t);
  }, [opening, onEnter]);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-burgundy" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.4), transparent 55%), linear-gradient(180deg, #2a0510 0%, #4E1027 60%, #1a0208 100%)" }} />
          <GoldenDustField count={40} />

          {/* Left ornate door */}
          <motion.div
            className="absolute left-0 top-0 h-full w-1/2 origin-left"
            style={{
              background: "linear-gradient(100deg, #4E1027 0%, #6D071A 55%, #2a0510 100%)",
              borderRight: "1px solid #D4AF37",
              boxShadow: "inset -30px 0 60px rgba(0,0,0,0.6), inset 0 0 0 12px rgba(212,175,55,0.15), inset 0 0 0 14px rgba(212,175,55,0.35)",
              transformStyle: "preserve-3d",
            }}
            initial={{ rotateY: 0 }}
            animate={{ rotateY: opening ? -110 : 0 }}
            transition={{ duration: 2, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="absolute inset-6 border border-gold/40 rounded-sm" />
            <div className="absolute inset-10 border border-gold/25 rounded-sm" />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gold/70"><Mandala className="h-56 w-56 md:h-72 md:w-72" /></div>
          </motion.div>

          {/* Right ornate door */}
          <motion.div
            className="absolute right-0 top-0 h-full w-1/2 origin-right"
            style={{
              background: "linear-gradient(-100deg, #4E1027 0%, #6D071A 55%, #2a0510 100%)",
              borderLeft: "1px solid #D4AF37",
              boxShadow: "inset 30px 0 60px rgba(0,0,0,0.6), inset 0 0 0 12px rgba(212,175,55,0.15), inset 0 0 0 14px rgba(212,175,55,0.35)",
              transformStyle: "preserve-3d",
            }}
            initial={{ rotateY: 0 }}
            animate={{ rotateY: opening ? 110 : 0 }}
            transition={{ duration: 2, ease: [0.7, 0, 0.2, 1] }}
          >
            <div className="absolute inset-6 border border-gold/40 rounded-sm" />
            <div className="absolute inset-10 border border-gold/25 rounded-sm" />
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gold/70"><Mandala className="h-56 w-56 md:h-72 md:w-72" /></div>
          </motion.div>

          <motion.div className="relative z-10 flex flex-col items-center text-center text-ivory px-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: opening ? 0 : 1, y: opening ? -20 : 0 }} transition={{ duration: 1.1 }}>
            {/* <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }}>
              <MonogramFrame initials={`${wedding.groomInitial} | ${wedding.brideInitial}`} className="h-32 w-32 md:h-40 md:w-40 mx-auto" />
            </motion.div> */}
            <p className="mt-8 text-[10px] md:text-xs uppercase tracking-[0.7em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Shubh Vivah</p>
            <h1 className="mt-6 text-5xl md:text-7xl font-light" style={{ fontFamily: "var(--font-serif)" }}>{wedding.groomName} <span className="text-gold italic">&</span> {wedding.brideName}</h1>

            <motion.button
              onClick={() => setOpening(true)}
              className="mt-12 relative h-16 w-16 group outline-none"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 rounded-full transition-transform group-hover:scale-105" style={{ background: "radial-gradient(circle at 35% 30%, #A5324B, #6D071A 65%, #3a0510)", boxShadow: "0 8px 20px -6px rgba(78,16,39,0.55), inset -4px -6px 10px rgba(0,0,0,0.4), inset 4px 4px 8px rgba(255,180,180,0.15)" }} />
              <div className="absolute inset-0 grid place-items-center text-gold/90" style={{ fontFamily: "var(--font-display)" }}>
                <span className="text-lg tracking-widest">{wedding.groomInitial}&amp;{wedding.brideInitial}</span>
              </div>
              <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.6em] uppercase text-ivory/60" style={{ fontFamily: "var(--font-display)" }}>Click to Open</p>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
