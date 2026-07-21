import { motion } from "framer-motion";
import { GoldenDustField, FloralCorner, PalaceSilhouette, MonogramFrame, AmbientGlow, SectionDivider } from "./Ornaments";
import { MagneticButton } from "./MagneticButton";
import { wedding } from "./data";
import ganeshaImg from "../../assets/ganesha.png";

export function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <section className="relative min-h-screen overflow-hidden paper-bg mandala-bg">
      <AmbientGlow intensity={0.22} />
      {/* Deep warm background glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.18), transparent 60%), radial-gradient(circle at 15% 85%, rgba(183,110,121,0.18), transparent 45%), radial-gradient(circle at 85% 15%, rgba(212,175,55,0.15), transparent 45%)"
      }} />
      <GoldenDustField count={26} />
      <PalaceSilhouette className="opacity-30" opacity={0.3} />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-6xl items-center justify-center px-4 py-8 md:py-12">
        {/* Layered invitation card */}
        <div className="relative w-full max-w-2xl">
          {/* Back paper layers with layered shadows */}
          <div aria-hidden className="absolute -inset-x-3 -inset-y-2 rounded-[28px] bg-[#EBE1D5] rotate-[-1.5deg] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]" />
          <div aria-hidden className="absolute -inset-x-1 -inset-y-1 rounded-[26px] bg-[#F4E9DC] rotate-[0.8deg] shadow-[0_15px_30px_-10px_rgba(0,0,0,0.4)]" />

          {/* Outer glow halo */}
          <div aria-hidden className="absolute -inset-6 rounded-[32px] pointer-events-none" style={{
            background: "radial-gradient(ellipse at center, rgba(212,175,55,0.35), transparent 65%)",
            filter: "blur(20px)",
            animation: "gold-glow-pulse 5s ease-in-out infinite",
          }} />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative invitation-card gold-glow rounded-[24px] px-6 py-10 md:px-12 md:py-14 text-center bg-[#FDFBF7]"
          >
            {/* Shimmering border */}
            <div className="absolute inset-0 rounded-[24px] overflow-hidden pointer-events-none">
               <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(212,175,55,0.4)_360deg)] animate-[spin_8s_linear_infinite]" />
               <div className="absolute inset-[2px] rounded-[22px] bg-[#FDFBF7]" />
            </div>

            {/* Overlapping Floral Corners */}
            <FloralCorner pos="tl" className="w-32 md:w-48 -translate-x-8 -translate-y-8 absolute top-0 left-0 z-20 drop-shadow-xl" opacity={0.95} />
            <FloralCorner pos="br" className="w-32 md:w-48 translate-x-8 translate-y-8 absolute bottom-0 right-0 z-20 drop-shadow-xl" opacity={0.9} />

            {/* Gold inner border */}
            <div aria-hidden className="pointer-events-none absolute inset-4 md:inset-5 rounded-[18px] border border-gold/40 z-10" />
            <div aria-hidden className="pointer-events-none absolute inset-5 md:inset-6 rounded-[14px] border border-gold/15 z-10" />

            <div className="relative z-10 flex flex-col items-center">
              
              {/* Ganesha with glowing halo */}
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1 }} className="mb-4 relative">
                <div aria-hidden className="absolute -inset-4 rounded-full" style={{
                  background: "radial-gradient(circle, rgba(212,175,55,0.55), transparent 65%)",
                  filter: "blur(12px)",
                  animation: "gold-glow-pulse 3.5s ease-in-out infinite",
                }} />
                <div className="absolute inset-0 rounded-full border border-gold/50 scale-125" style={{ boxShadow: "0 0 24px rgba(212,175,55,0.55), inset 0 0 12px rgba(212,175,55,0.35)" }} />
                <div className="absolute inset-0 rounded-full border border-gold/25 scale-[1.55] animate-[ring-breathe_4s_ease-in-out_infinite]" />
                <img src={ganeshaImg} alt="Lord Ganesha" className="relative w-14 h-14 md:w-20 md:h-20 object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.6)]" />
              </motion.div>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-2 text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>
                Together with their families
              </motion.p>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.75 }} className="mt-3 text-4xl md:text-6xl italic gold-text leading-[1.05] embossed-text" style={{ fontFamily: "var(--font-serif)" }}>
                {wedding.groomName} <span className="not-italic text-rose-gold text-3xl md:text-4xl">&</span> {wedding.brideName}
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.95 }} className="mt-4 text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>
                invite you to celebrate their wedding
              </motion.p>

              <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 1.1 }} className="mt-4 text-3xl md:text-4xl text-maroon tracking-[0.15em]" style={{ fontFamily: "var(--font-serif)" }}>
                {wedding.weddingDateShort}
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.25 }} className="mt-2 text-[10px] uppercase tracking-[0.45em] text-burgundy/70" style={{ fontFamily: "var(--font-display)" }}>
                {wedding.city}
              </motion.p>

              <div className="mt-5 w-3/4"><SectionDivider label={wedding.hashtag} /></div>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.5 }} className="mt-4">
                <p className="text-[9px] uppercase tracking-[0.45em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Welcome</p>
                <p className="mt-1 text-xl md:text-2xl italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>Dear {wedding.guestName}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.9 }} className="mt-6">
                <MagneticButton onClick={onEnter}>Open Invitation</MagneticButton>
              </motion.div>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 2.1 }} className="mt-4 text-[9px] tracking-[0.5em] uppercase text-burgundy/50" style={{ fontFamily: "var(--font-display)" }}>
                Scroll to unfold ↓
              </motion.p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
