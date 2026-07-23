import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GoldenDustField, AmbientGlow } from "./Ornaments";
import { wedding } from "./data";
function diff(target: Date) {
  const t = target.getTime() - Date.now();
  if (t <= 0) return { d: 0, h: 0, m: 0, s: 0 };
  return { d: Math.floor(t / 86400000), h: Math.floor((t / 3600000) % 24), m: Math.floor((t / 60000) % 60), s: Math.floor((t / 1000) % 60) };
}
export function Countdown() {
  const target = new Date(wedding.targetDate);
  const [t, setT] = useState(diff(target));
  useEffect(() => { const i = setInterval(() => setT(diff(target)), 1000); return () => clearInterval(i); }, []); // eslint-disable-line
  const items = [{ label: "Days", val: t.d }, { label: "Hours", val: t.h }, { label: "Minutes", val: t.m }, { label: "Seconds", val: t.s }];
  return (
    <section id="countdown" className="relative overflow-hidden bg-[#FAF8F4] py-24 md:py-32">
      <GoldenDustField count={36} />
      <AmbientGlow intensity={0.2} />
      {/* Rotating mandala background */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{
        backgroundImage: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 70%)",
      }} />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] opacity-[0.09] animate-[mandala-spin_80s_linear_infinite]">
        <svg viewBox="0 0 400 400" className="w-full h-full text-gold">
          <g fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.9">
            <circle cx="200" cy="200" r="180"/><circle cx="200" cy="200" r="140"/>
            <circle cx="200" cy="200" r="100"/><circle cx="200" cy="200" r="60"/>
            {Array.from({length:24}).map((_,i)=>(<line key={i} x1="200" y1="20" x2="200" y2="60" transform={`rotate(${i*15} 200 200)`}/>))}
            {Array.from({length:12}).map((_,i)=>(<path key={i} d="M200 70 Q212 100 200 130 Q188 100 200 70 Z" transform={`rotate(${i*30} 200 200)`}/>))}
          </g>
        </svg>
      </div>
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-[#D4AF37]" style={{ fontFamily: "var(--font-display)" }}>Counting Down</p>
        <h2 className="mt-4 text-4xl md:text-6xl text-[#4A0E17]" style={{ fontFamily: "var(--font-serif)" }}>Until We Say <span className="italic gold-text">I Do</span></h2>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((i, idx) => (
            <motion.div
              key={i.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, scale: 1.04 }}
              className="group relative rounded-3xl border border-gold/50 bg-gradient-to-br from-[#3a0510]/60 to-[#1a0208]/60 backdrop-blur-md px-4 py-8 gold-glow overflow-hidden"
            >
              {/* Corner ornaments */}
              <div aria-hidden className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t border-l border-gold/70" />
              <div aria-hidden className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t border-r border-gold/70" />
              <div aria-hidden className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b border-l border-gold/70" />
              <div aria-hidden className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gold/70" />
              {/* Inner hairline */}
              <div aria-hidden className="pointer-events-none absolute inset-2 rounded-2xl border border-gold/20" />
              {/* Shimmer sweep on hover */}
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{
                background: "linear-gradient(115deg, transparent 40%, rgba(212,175,55,0.28) 50%, transparent 60%)",
              }} />
              <div className="relative h-16 md:h-24 overflow-hidden" style={{ perspective: "600px" }}>
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={i.val}
                    initial={{ y: "-60%", rotateX: 90, opacity: 0 }}
                    animate={{ y: 0, rotateX: 0, opacity: 1 }}
                    exit={{ y: "60%", rotateX: -90, opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center justify-center text-5xl md:text-7xl gold-text drop-shadow-[0_0_14px_rgba(212,175,55,0.9)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {String(i.val).padStart(2, "0")}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-2 mx-auto h-px w-8 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <p className="mt-2 text-[10px] uppercase tracking-[0.5em] text-ivory/80" style={{ fontFamily: "var(--font-display)" }}>{i.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
