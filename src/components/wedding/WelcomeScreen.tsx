import { motion } from "framer-motion";
import { GoldenDustField, FloralCorner, PalaceSilhouette, MonogramFrame, AmbientGlow, SectionDivider } from "./Ornaments";
import { MagneticButton } from "./MagneticButton";
import { wedding } from "./data";

export function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <section className="relative min-h-screen overflow-hidden paper-bg">
      <AmbientGlow intensity={0.18} />
      <GoldenDustField count={26} />
      <PalaceSilhouette className="opacity-30" opacity={0.3} />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-16 md:py-24">
        {/* Layered invitation card */}
        <div className="relative w-full max-w-3xl">
          {/* Back paper layers */}
          <div aria-hidden className="absolute -inset-x-3 -inset-y-2 rounded-[28px] bg-blush/40 rotate-[-1.5deg] shadow-xl" />
          <div aria-hidden className="absolute -inset-x-1 -inset-y-1 rounded-[26px] bg-warm-white rotate-[0.8deg] shadow-lg" />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative invitation-card rounded-[24px] px-6 py-14 md:px-16 md:py-20 text-center"
          >
            <FloralCorner pos="tl" className="w-40 md:w-64 -translate-x-4 -translate-y-4" opacity={0.95} />
            <FloralCorner pos="br" className="w-40 md:w-64 translate-x-4 translate-y-4" opacity={0.9} />

            {/* Gold inner border */}
            <div aria-hidden className="pointer-events-none absolute inset-4 md:inset-6 rounded-[18px] border border-gold/40" />
            <div aria-hidden className="pointer-events-none absolute inset-6 md:inset-8 rounded-[14px] border border-gold/15" />

            <div className="relative z-10">
              <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }}>
                <MonogramFrame initials={`${wedding.groomInitial} | ${wedding.brideInitial}`} className="h-24 w-24 md:h-32 md:w-32 mx-auto" />
              </motion.div>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-6 text-[10px] md:text-xs uppercase tracking-[0.5em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>
                Together with their families
              </motion.p>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.75 }} className="mt-4 text-5xl md:text-7xl italic gold-text leading-[1.05] embossed-text" style={{ fontFamily: "var(--font-serif)" }}>
                {wedding.groomName} <span className="not-italic text-rose-gold">&</span> {wedding.brideName}
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.95 }} className="mt-5 text-[10px] md:text-xs uppercase tracking-[0.5em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>
                invite you to celebrate their wedding
              </motion.p>

              <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 1.1 }} className="mt-6 text-4xl md:text-5xl text-maroon tracking-[0.15em]" style={{ fontFamily: "var(--font-serif)" }}>
                {wedding.weddingDateShort}
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.25 }} className="mt-2 text-xs uppercase tracking-[0.45em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>
                {wedding.city}
              </motion.p>

              <div className="mt-8"><SectionDivider label={wedding.hashtag} /></div>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.5 }} className="mt-6">
                <p className="text-[10px] uppercase tracking-[0.45em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Welcome</p>
                <p className="mt-2 text-2xl italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>Dear {wedding.guestName}</p>
              </motion.div>

              {/* Wax seal + string */}
              <motion.div initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 1.7 }} className="relative mx-auto mt-10 h-16 w-16">
                <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle at 35% 30%, #A5324B, #6D071A 65%, #3a0510)", boxShadow: "0 8px 20px -6px rgba(78,16,39,0.55), inset -4px -6px 10px rgba(0,0,0,0.4), inset 4px 4px 8px rgba(255,180,180,0.15)" }} />
                <div className="absolute inset-0 grid place-items-center text-gold/90" style={{ fontFamily: "var(--font-display)" }}>
                  <span className="text-lg tracking-widest">{wedding.groomInitial}&amp;{wedding.brideInitial}</span>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.9 }} className="mt-10">
                <MagneticButton onClick={onEnter}>Open Invitation</MagneticButton>
              </motion.div>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 2.1 }} className="mt-4 text-[10px] tracking-[0.5em] uppercase text-burgundy/50" style={{ fontFamily: "var(--font-display)" }}>
                Scroll to unfold ↓
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
