import { useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";
const seed = [
  { name: "Aunt Priya & Uncle Ravi", msg: "Wishing you both a lifetime of endless joy, love, and laughter. God bless!" },
  { name: "Rahul Sharma", msg: "So happy for you two! Can't wait to dance at the Sangeet. Best wishes!" },
  { name: "The Kapoor Family", msg: "May your journey together be as beautiful and magical as this wedding." },
  { name: "Sneha & Amit", msg: "To a lifetime of beautiful moments and memories. Congratulations!" },
  { name: "Grandma", msg: "My heartfelt blessings to my dear grandchildren. May you always find happiness in each other." },
];
export function Blessings() {
  const [list, setList] = useState(seed);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!name || !msg) return; setList([{ name, msg }, ...list]); setName(""); setMsg(""); };
  const loop = [...list, ...list];
  return (
    <section id="blessings" className="relative overflow-hidden bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionTitle eyebrow="Shower Us With" title="Blessings" subtitle="Leave your wishes and blessings for the couple." />
        <form onSubmit={submit} className="mt-16 mx-auto max-w-xl space-y-4 rounded-3xl border border-gold/30 bg-white/60 backdrop-blur p-8">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" className="w-full rounded-full border border-gold/30 bg-ivory px-6 py-3 text-burgundy outline-none focus:border-gold" style={{ fontFamily: "var(--font-serif)" }} />
          <textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Your blessing" aria-label="Your blessing" rows={3} className="w-full rounded-2xl border border-gold/30 bg-ivory px-6 py-3 text-burgundy outline-none focus:border-gold resize-none" style={{ fontFamily: "var(--font-serif)" }} />
          <button type="submit" className="w-full rounded-full bg-gradient-to-br from-maroon to-burgundy px-8 py-3 text-sm uppercase tracking-[0.3em] text-ivory hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.5)]" style={{ fontFamily: "var(--font-display)" }}>Send Blessing</button>
        </form>
      </div>
      <div className="relative mt-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-ivory to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-ivory to-transparent" />
        <motion.div className="flex gap-6 w-max" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, ease: "linear", repeat: Infinity }}>
          {loop.map((b, i) => (
            <div key={i} className="w-80 shrink-0 rounded-2xl border-2 border-gold/60 bg-white/80 p-6 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              <p className="italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>"{b.msg}"</p>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold" style={{ fontFamily: "var(--font-display)" }}>— {b.name}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
