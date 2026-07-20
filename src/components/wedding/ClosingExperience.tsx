import { motion } from "framer-motion";
import { GoldenDustField, Lotus } from "./Ornaments";
import { wedding } from "./data";
export function ClosingExperience() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-burgundy to-black py-32 text-ivory">
      <GoldenDustField count={40} />
      <Lotus className="left-1/2 top-8 -translate-x-1/2 w-16 opacity-80" />
      <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2 }} className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Namaste</p>
        <h2 className="mt-6 text-6xl md:text-8xl font-light" style={{ fontFamily: "var(--font-serif)" }}>Thank You</h2>
        <p className="mt-6 text-xl italic text-ivory/80" style={{ fontFamily: "var(--font-serif)" }}>See you soon at our celebration.</p>
        <p className="mt-16 text-sm tracking-[0.3em] uppercase text-gold/80" style={{ fontFamily: "var(--font-display)" }}>{wedding.brideName} &amp; {wedding.groomName}</p>
      </motion.div>
    </section>
  );
}
