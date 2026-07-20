import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CornerFlourish, GoldenDustField, PalaceSilhouette, AmbientGlow, MonogramFrame } from "./Ornaments";
import { wedding } from "./data";

// function Clouds() {
//   return (
//     <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1] opacity-40">
//       <motion.div animate={{ x: ["-10%", "100%"] }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute top-[20%] w-[300px] h-[100px] opacity-20 blur-2xl rounded-full bg-white/30" />
//       <motion.div animate={{ x: ["-50%", "100%"] }} transition={{ duration: 90, repeat: Infinity, ease: "linear" }} className="absolute top-[40%] w-[500px] h-[150px] opacity-10 blur-3xl rounded-full bg-white/20" />
//     </div>
//   );
// }

// function MughalArch() {
//   return (
//     <div className="absolute top-0 left-0 w-full h-[120px] md:h-[180px] pointer-events-none z-[2] opacity-80" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0,0 L100,0 L100,20 C85,20 75,60 50,60 C25,60 15,20 0,20 Z' fill='%232a0510' opacity='0.7'/%3E%3Cpath d='M0,0 L100,0 L100,18 C85,18 75,58 50,58 C25,58 15,18 0,18 Z' fill='%23D4AF37' opacity='0.3'/%3E%3C/svg%3E\")", backgroundSize: "100% 100%" }} />
//   );
// }

export function Hero({ onCTA: _onCTA }: { onCTA: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return (
    <section ref={ref} id="hero" className="relative min-h-screen overflow-hidden bg-burgundy">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0208] via-burgundy to-[#3a0510]" />
        {/* Moonlight Glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] pointer-events-none z-[1]" />
      </motion.div>

      {/* <Clouds /> */}
      <AmbientGlow intensity={0.4} />
      <GoldenDustField count={45} />

      {/* Palace with Golden Backlight */}
      <div className="absolute bottom-0 left-0 right-0 z-[2] flex justify-center">
        <div className="absolute bottom-0 w-full max-w-4xl h-[400px] bg-gold/20 blur-[80px]" />
        <PalaceSilhouette className="opacity-70 drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]" opacity={0.7} />
      </div>

      {/* <MughalArch /> */}

      <CornerFlourish className="absolute left-4 top-4 h-24 w-24 text-gold/70 z-[3]" />
      <CornerFlourish className="absolute right-4 top-4 h-24 w-24 text-gold/70 -scale-x-100 z-[3]" />

      {/* Bottom Fog */}
      <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-burgundy via-burgundy/80 to-transparent z-[5] pointer-events-none" />

      <motion.div style={{ opacity }} className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-ivory">
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }}>
          <MonogramFrame initials={`${wedding.groomInitial} | ${wedding.brideInitial}`} className="h-28 w-28 md:h-36 md:w-36 drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] bg-burgundy/40 rounded-full backdrop-blur-sm" />
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1, letterSpacing: "0.5em" }} transition={{ duration: 1.4, delay: 0.3 }} className="mt-8 text-xs uppercase text-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]" style={{ fontFamily: "var(--font-display)" }}>The Wedding of</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.5 }} className="mt-6 text-6xl md:text-9xl font-light italic leading-none gold-text drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]" style={{ fontFamily: "var(--font-serif)" }}>{wedding.groomName}</motion.h1>
        <motion.p initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.75 }} className="my-3 text-4xl md:text-6xl text-rose-gold italic drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]" style={{ fontFamily: "var(--font-serif)" }}>&</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.7 }} className="text-6xl md:text-9xl font-light italic leading-none gold-text drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]" style={{ fontFamily: "var(--font-serif)" }}>{wedding.brideName}</motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="mt-10 flex flex-col items-center gap-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          <p className="text-base md:text-lg tracking-[0.4em] uppercase text-ivory/90 font-bold" style={{ fontFamily: "var(--font-display)" }}>{wedding.weddingDate}</p>
          <p className="text-xs md:text-sm tracking-[0.35em] uppercase text-ivory/90 font-semibold" style={{ fontFamily: "var(--font-display)" }}>{wedding.venue} · {wedding.city}</p>
        </motion.div>
      </motion.div>
    </section>
  );
}