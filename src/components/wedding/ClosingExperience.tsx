import { motion } from "framer-motion";
import { GoldenDustField, Lotus } from "./Ornaments";
import { wedding } from "./data";
export function ClosingExperience() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-burgundy to-black py-32 text-ivory">
      {/* Rotating mandala backdrop */}
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-15 animate-[mandala-spin_120s_linear_infinite]">
        <svg viewBox="0 0 400 400" className="w-full h-full text-gold">
          <g fill="none" stroke="currentColor" strokeWidth="0.6">
            <circle cx="200" cy="200" r="180"/><circle cx="200" cy="200" r="140"/>
            <circle cx="200" cy="200" r="100"/><circle cx="200" cy="200" r="60"/>
            {Array.from({length:24}).map((_,i)=>(<line key={i} x1="200" y1="20" x2="200" y2="60" transform={`rotate(${i*15} 200 200)`}/>))}
            {Array.from({length:12}).map((_,i)=>(<path key={i} d="M200 70 Q212 100 200 130 Q188 100 200 70 Z" transform={`rotate(${i*30} 200 200)`}/>))}
          </g>
        </svg>
      </div>
      {/* Radial warm glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(212,175,55,0.25), transparent 60%), radial-gradient(circle at 15% 85%, rgba(183,110,121,0.2), transparent 45%)"
      }} />
      <GoldenDustField count={40} />
      <Lotus className="left-1/2 top-8 -translate-x-1/2 w-16 opacity-80 drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Namaste</p>
        <h2 className="mt-6 text-6xl md:text-8xl font-light" style={{ fontFamily: "var(--font-serif)" }}>Thank You</h2>
        <p className="mt-6 text-xl italic text-ivory/80" style={{ fontFamily: "var(--font-serif)" }}>See you soon at our celebration.</p>
        <p className="mt-16 text-sm tracking-[0.3em] uppercase text-gold/80" style={{ fontFamily: "var(--font-display)" }}>{wedding.brideName} &amp; {wedding.groomName}</p>
      </motion.div>
    </section>
  );
}
