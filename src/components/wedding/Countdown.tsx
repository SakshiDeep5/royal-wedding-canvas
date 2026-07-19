import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FloatingPetals } from "./Ornaments";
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
    <section id="countdown" className="relative overflow-hidden bg-burgundy py-24 md:py-32 text-ivory">
      <FloatingPetals count={20} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.2), transparent 60%)" }} />
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Counting Down</p>
        <h2 className="mt-4 text-4xl md:text-6xl" style={{ fontFamily: "var(--font-serif)" }}>Until We Say <span className="italic gold-text">I Do</span></h2>
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((i) => (
            <motion.div key={i.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-3xl border border-gold/40 bg-ivory/5 backdrop-blur px-4 py-8 shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <motion.div key={i.val} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4 }} className="text-5xl md:text-7xl gold-text drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]" style={{ fontFamily: "var(--font-serif)" }}>{String(i.val).padStart(2, "0")}</motion.div>
              <p className="mt-2 text-xs uppercase tracking-[0.4em] text-ivory/70" style={{ fontFamily: "var(--font-display)" }}>{i.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
