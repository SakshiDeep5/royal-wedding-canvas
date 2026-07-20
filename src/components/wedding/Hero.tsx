import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CornerFlourish, GoldenDustField, PalaceSilhouette, AmbientGlow, MonogramFrame } from "./Ornaments";
import { wedding } from "./data";

export function Hero({ onCTA: _onCTA }: { onCTA: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return (
    <section ref={ref} id="hero" className="relative min-h-screen overflow-hidden bg-burgundy">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/85 via-burgundy/65 to-burgundy" />
      </motion.div>
      <AmbientGlow intensity={0.35} />
      <GoldenDustField count={30} />
      <PalaceSilhouette className="opacity-30" opacity={0.35} />
      <CornerFlourish className="absolute left-4 top-4 h-24 w-24 text-gold/70" />
      <CornerFlourish className="absolute right-4 top-4 h-24 w-24 text-gold/70 -scale-x-100" />
      <CornerFlourish className="absolute bottom-4 left-4 h-24 w-24 text-gold/70 -scale-y-100" />
      <CornerFlourish className="absolute bottom-4 right-4 h-24 w-24 text-gold/70 -scale-100" />

      <motion.div style={{ opacity }} className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-ivory">
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }}>
          <MonogramFrame initials={`${wedding.groomInitial} | ${wedding.brideInitial}`} className="h-28 w-28 md:h-36 md:w-36" />
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, letterSpacing: "0.5em" }} transition={{ duration: 1.4, delay: 0.3 }} className="mt-8 text-xs uppercase text-gold" style={{ fontFamily: "var(--font-display)" }}>The Wedding of</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.5 }} className="mt-6 text-6xl md:text-9xl font-light italic leading-none gold-text" style={{ fontFamily: "var(--font-serif)" }}>{wedding.groomName}</motion.h1>
        <motion.p initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.75 }} className="my-3 text-3xl md:text-5xl text-rose-gold italic" style={{ fontFamily: "var(--font-serif)" }}>&</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.7 }} className="text-6xl md:text-9xl font-light italic leading-none gold-text" style={{ fontFamily: "var(--font-serif)" }}>{wedding.brideName}</motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-10 flex flex-col items-center gap-2">
          <p className="text-base md:text-lg tracking-[0.4em] uppercase text-ivory/90" style={{ fontFamily: "var(--font-display)" }}>{wedding.weddingDate}</p>
          <p className="text-xs md:text-sm tracking-[0.35em] uppercase text-ivory/70" style={{ fontFamily: "var(--font-display)" }}>{wedding.venue} · {wedding.city}</p>
        </motion.div>
      </motion.div>
    </section>
  );
}