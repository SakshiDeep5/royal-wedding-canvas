import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CornerFlourish, FloatingPetals } from "./Ornaments";
import { MagneticButton } from "./MagneticButton";
import { wedding } from "./data";

export function Hero({ onCTA }: { onCTA: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return (
    <section ref={ref} id="hero" className="relative min-h-screen overflow-hidden bg-burgundy">
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={wedding.couplePhoto} alt={`${wedding.brideName} and ${wedding.groomName}`} className="h-full w-full object-cover" width={1024} height={1024} />
        <div className="absolute inset-0 bg-gradient-to-b from-burgundy/40 via-burgundy/20 to-burgundy/80" />
      </motion.div>
      <FloatingPetals count={12} />
      <CornerFlourish className="absolute left-4 top-4 h-24 w-24 text-gold/70" />
      <CornerFlourish className="absolute right-4 top-4 h-24 w-24 text-gold/70 -scale-x-100" />
      <CornerFlourish className="absolute bottom-4 left-4 h-24 w-24 text-gold/70 -scale-y-100" />
      <CornerFlourish className="absolute bottom-4 right-4 h-24 w-24 text-gold/70 -scale-100" />
      <motion.div style={{ opacity }} className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-ivory">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, letterSpacing: "0.5em" }} transition={{ duration: 1.4 }} className="text-xs uppercase text-gold" style={{ fontFamily: "var(--font-display)" }}>The Wedding of</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.3 }} className="mt-6 text-6xl md:text-9xl font-light leading-none" style={{ fontFamily: "var(--font-serif)" }}>{wedding.brideName}</motion.h1>
        <motion.p initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.6 }} className="my-4 text-4xl md:text-6xl gold-text" style={{ fontFamily: "var(--font-serif)" }}>&</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.5 }} className="text-6xl md:text-9xl font-light leading-none" style={{ fontFamily: "var(--font-serif)" }}>{wedding.groomName}</motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-10 flex flex-col items-center gap-2">
          <p className="text-lg tracking-[0.3em] uppercase text-ivory/90" style={{ fontFamily: "var(--font-display)" }}>{wedding.weddingDate}</p>
          <p className="text-sm tracking-[0.3em] text-ivory/70">{wedding.venue} · {wedding.city}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.3 }} className="mt-12">
          <MagneticButton onClick={onCTA}>View Events</MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
