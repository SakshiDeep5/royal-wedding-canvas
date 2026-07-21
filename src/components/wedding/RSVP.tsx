import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, GoldenDustField, AmbientGlow } from "./Ornaments";

// ─── Gold sparkle particle ────────────────────────────────────────────────────
function GoldParticle({ delay = 0, size = 4, x = "50%", startY = "80%" }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ width: size, height: size, left: x, top: startY, background: "radial-gradient(circle, #FFE082, #D4AF37)" }}
      initial={{ opacity: 0, scale: 0, y: 0 }}
      animate={{ opacity: [0, 1, 0.8, 0], scale: [0, 1, 0.8, 0], y: [0, -80 - Math.random() * 120], x: [(Math.random() - 0.5) * 60] }}
      transition={{ delay, duration: 2.5 + Math.random(), ease: "easeOut", repeat: Infinity, repeatDelay: Math.random() * 4 }}
    />
  );
}

// ─── Rose petal ───────────────────────────────────────────────────────────────
function RosePetal({ delay = 0, x = "30%" }) {
  return (
    <motion.div
      className="absolute pointer-events-none text-rose-300/60 text-2xl select-none"
      style={{ left: x, top: "-5%" }}
      initial={{ opacity: 0, y: -20, rotate: 0 }}
      animate={{ opacity: [0, 0.7, 0.5, 0], y: ["0%", "110vh"], rotate: [0, 180, 360, 540] }}
      transition={{ delay, duration: 6 + Math.random() * 4, ease: "linear", repeat: Infinity, repeatDelay: Math.random() * 8 }}
    >
      🌸
    </motion.div>
  );
}

// ─── Wax seal crack fragment ───────────────────────────────────────────────────
function SealFragment({ angle, delay }: { angle: number; delay: number }) {
  const rad = (angle * Math.PI) / 180;
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 w-3 h-1.5 rounded-sm pointer-events-none"
      style={{ background: "linear-gradient(90deg, #8B1A2E, #D4AF37)", transformOrigin: "left center" }}
      initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: angle }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], x: Math.cos(rad) * 60, y: Math.sin(rad) * 60 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
    />
  );
}

export function RSVP() {
  const [phase, setPhase] = useState<"idle" | "cracking" | "opening" | "revealed">("idle");
  const [isClicking, setIsClicking] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Seal fragments at random angles
  const fragments = Array.from({ length: 12 }, (_, i) => ({ angle: i * 30, delay: 0.05 * i }));

  const handleSealClick = () => {
    if (phase !== "idle") return;
    // Vibrate if supported
    if (navigator.vibrate) navigator.vibrate([30, 20, 30]);
    setIsClicking(true);
    setTimeout(() => setIsClicking(false), 200);

    if (prefersReduced) {
      setPhase("revealed");
      setShowOverlay(true);
      return;
    }

    setShowOverlay(true);
    setPhase("cracking");
    setTimeout(() => setPhase("opening"), 250);
    setTimeout(() => setPhase("revealed"), 700);
  };

  const handleClose = () => {
    setShowOverlay(false);
    setTimeout(() => setPhase("idle"), 600);
  };

  const envelopeScale = showOverlay ? 1.05 : 1;

  return (
    <section ref={sectionRef} id="rsvp" className="relative overflow-hidden paper-bg py-20 md:py-24">
      <AmbientGlow intensity={0.12} />
      <GoldenDustField count={14} />
      <FloralCorner pos="tl" className="w-32 md:w-44 opacity-55" />
      <FloralCorner pos="br" className="w-32 md:w-44 opacity-55" />

      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionTitle
          eyebrow="Your Presence"
          title="RSVP"
          subtitle={`Dear ${wedding.guestName}, your presence is our greatest blessing.`}
        />

        <div className="mt-12 md:mt-16 flex justify-center items-center w-full">
          {/* ── Envelope ── */}
          <motion.div
            className="relative cursor-default select-none"
            style={{ width: "min(520px, 90vw)" }}
            animate={{ scale: envelopeScale }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          >
            {/* Idle floating animation */}
            <motion.div
              animate={phase === "idle" ? { y: [0, -8, 0] } : {}}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >

              {/* ── Envelope body ── */}
              <div
                className="relative rounded-[20px] overflow-visible"
                style={{
                  aspectRatio: "520/360",
                  background: "linear-gradient(160deg, #FDFAF4 0%, #F5E6CE 50%, #EDD9B8 100%)",
                  boxShadow: "0 40px 80px -20px rgba(78,16,39,0.4), 0 8px 32px -8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)",
                }}
              >
                {/* Thin gold foil border */}
                <div className="absolute inset-[2px] rounded-[18px] border border-gold/50 pointer-events-none" />
                <div className="absolute inset-[5px] rounded-[16px] border border-gold/20 pointer-events-none" />

                {/* Paper texture overlay */}
                <div className="absolute inset-0 rounded-[20px] opacity-[0.06] pointer-events-none"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />

                {/* Floral watercolor corners */}
                <div className="absolute top-3 left-3 w-20 h-20 md:w-24 md:h-24 opacity-30 pointer-events-none text-4xl leading-none select-none">🌸</div>
                <div className="absolute top-3 right-3 w-20 h-20 md:w-24 md:h-24 opacity-30 pointer-events-none text-4xl leading-none select-none rotate-90">🌸</div>
                <div className="absolute bottom-3 left-3 opacity-25 pointer-events-none text-3xl select-none -rotate-45">🌿</div>
                <div className="absolute bottom-3 right-3 opacity-25 pointer-events-none text-3xl select-none rotate-45">🌿</div>

                {/* ── Envelope flap (top triangle) ── */}
                <div className="absolute top-0 left-0 w-full overflow-hidden rounded-t-[20px]" style={{ height: "50%" }}>
                  <motion.div
                    className="absolute w-full origin-top"
                    style={{
                      height: "200%",
                      background: "linear-gradient(180deg, #F0D9B8 0%, #EBD0A8 100%)",
                      clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                    }}
                    animate={{
                      rotateX: phase === "opening" || phase === "revealed" ? -175 : 0,
                      z: phase === "opening" || phase === "revealed" ? 50 : 0,
                    }}
                    transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
                  />
                </div>

                {/* Bottom fold triangle */}
                <div className="absolute bottom-0 left-0 w-full pointer-events-none" style={{ height: "50%" }}>
                  <div
                    className="absolute bottom-0 w-full h-full rounded-b-[20px]"
                    style={{
                      background: "linear-gradient(0deg, #EDD9B8 0%, #F5E6CE 100%)",
                      clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
                    }}
                  />
                </div>

                {/* Side triangles */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute left-0 top-0 h-full" style={{ width: "50%", background: "linear-gradient(90deg, #EDD9B8, #F5E6CE)", clipPath: "polygon(0 0, 0 100%, 100% 50%)", opacity: 0.6 }} />
                  <div className="absolute right-0 top-0 h-full" style={{ width: "50%", background: "linear-gradient(-90deg, #EDD9B8, #F5E6CE)", clipPath: "polygon(100% 0, 100% 100%, 0 50%)", opacity: 0.6 }} />
                </div>

                {/* ── Burgundy velvet ribbon ── */}
                <AnimatePresence>
                  {phase !== "revealed" && (
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 left-[-12px] right-[-12px] z-20"
                      exit={{ x: 80, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeIn" }}
                    >
                      <div
                        className="h-10 md:h-12 flex items-center justify-center shadow-lg"
                        style={{
                          background: "linear-gradient(180deg, #7A1428 0%, #4E1027 45%, #7A1428 100%)",
                          boxShadow: "0 4px 12px rgba(78,16,39,0.5), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.2)",
                        }}
                      >
                        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
                      </div>
                      {/* Ribbon border lines */}
                      <div className="absolute inset-0 border-y border-gold/30 pointer-events-none" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Gold Wax Seal (THE BUTTON) ── */}
                <motion.button
                  onClick={handleSealClick}
                  disabled={phase !== "idle"}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer outline-none disabled:cursor-default group"
                  aria-label="Accept Invitation — Click the wax seal"
                  animate={{ scale: isClicking ? 0.92 : 1 }}
                  transition={{ duration: 0.1 }}
                  whileHover={phase === "idle" ? { scale: 1.06 } : {}}
                >
                  {/* Glow ring */}
                  <motion.div
                    className="absolute inset-[-8px] rounded-full pointer-events-none"
                    animate={phase === "idle" ? {
                      boxShadow: ["0 0 0 0 rgba(212,175,55,0)", "0 0 20px 8px rgba(212,175,55,0.3)", "0 0 0 0 rgba(212,175,55,0)"],
                    } : phase === "cracking" ? {
                      boxShadow: ["0 0 20px 10px rgba(212,175,55,0.6)", "0 0 40px 20px rgba(212,175,55,0.9)", "0 0 60px 30px rgba(212,175,55,0)"],
                    } : {}}
                    transition={{ duration: 3, repeat: phase === "idle" ? Infinity : 0, ease: "easeInOut" }}
                  />

                  {/* Seal disk */}
                  <motion.div
                    className="relative w-24 h-24 md:w-28 md:h-28 rounded-full flex flex-col items-center justify-center"
                    style={{
                      background: "radial-gradient(circle at 35% 25%, #D4AF37 0%, #B8960C 40%, #8B6914 70%, #5D4209 100%)",
                      boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.3), 0 0 0 3px rgba(212,175,55,0.6)",
                    }}
                    animate={phase === "cracking" ? { rotate: [0, -3, 3, -2, 2, 0] } : {}}
                    transition={{ duration: 0.3, repeat: phase === "cracking" ? 2 : 0 }}
                  >
                    {/* Inner embossed monogram ring */}
                    <div className="absolute inset-2 rounded-full border border-[#5D4209]/50 opacity-60" />
                    <div className="absolute inset-1 rounded-full border border-[#D4AF37]/30" />

                    {/* Monogram */}
                    <span className="text-[#2A1A00] font-bold text-base md:text-lg leading-none z-10" style={{ fontFamily: "var(--font-serif)", textShadow: "0 1px 0 rgba(255,255,255,0.3)" }}>
                      {wedding.groomInitial}&{wedding.brideInitial}
                    </span>
                    {/* Accept text */}
                    <span className="text-[8px] md:text-[9px] text-[#2A1A00]/80 uppercase tracking-[0.15em] mt-0.5 z-10 font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                      Accept
                    </span>

                    {/* Sparkles on hover — always rendered, opacity driven by group-hover */}
                    <div className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {["10%", "80%", "50%", "20%", "70%"].map((x, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 rounded-full bg-gold"
                          style={{ left: x, top: ["20%", "70%", "10%", "50%", "85%"][i] }}
                          animate={{ scale: [0, 1.5, 0], opacity: [0, 1, 0] }}
                          transition={{ duration: 1, delay: i * 0.15, repeat: Infinity }}
                        />
                      ))}
                    </div>

                    {/* Crack overlay */}
                    {(phase === "cracking" || phase === "opening") && (
                      <div className="absolute inset-0 rounded-full overflow-hidden">
                        <svg viewBox="0 0 100 100" className="w-full h-full opacity-70">
                          <path d="M50,50 L45,30 M50,50 L65,35 M50,50 L60,65 M50,50 L38,68 M50,50 L32,42" stroke="#2A1A00" strokeWidth="2" fill="none" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                  </motion.div>

                  {/* Seal fragments on crack */}
                  {phase === "cracking" && fragments.map((f, i) => (
                    <SealFragment key={i} angle={f.angle} delay={f.delay} />
                  ))}
                </motion.button>

                {/* Invitation label */}
                {phase === "idle" && (
                  <motion.p
                    className="absolute bottom-6 w-full text-center text-[9px] md:text-[10px] uppercase tracking-[0.5em] text-burgundy/50 pointer-events-none"
                    style={{ fontFamily: "var(--font-display)" }}
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    Click the seal to accept
                  </motion.p>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Full-screen overlay + thank you card ── */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ backdropFilter: "blur(8px)", background: "rgba(30,5,15,0.7)" }}
          >
            {/* Radial warm glow */}
            <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 60%, rgba(212,175,55,0.12) 0%, transparent 70%)" }} />

            {/* Golden particles */}
            {Array.from({ length: 20 }).map((_, i) => (
              <GoldParticle key={i} delay={i * 0.12} size={3 + Math.random() * 4} x={`${10 + Math.random() * 80}%`} startY={`${40 + Math.random() * 50}%`} />
            ))}

            {/* Rose petals */}
            {Array.from({ length: 6 }).map((_, i) => (
              <RosePetal key={i} delay={i * 1.5} x={`${5 + Math.random() * 90}%`} />
            ))}

            {/* Close button */}
            {phase === "revealed" && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={handleClose}
                aria-label="Close"
                className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            )}

            {/* Thank-you card */}
            <AnimatePresence>
              {phase === "revealed" && (
                <motion.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 80, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 40, scale: 0.95 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  className="relative w-full max-w-[340px] md:max-w-[440px] rounded-[24px] text-center overflow-hidden"
                  style={{
                    background: "linear-gradient(160deg, #FDFAF4 0%, #F7EDDA 60%, #F0E0C0 100%)",
                    boxShadow: "0 60px 120px -20px rgba(78,16,39,0.6), 0 0 0 1px rgba(212,175,55,0.3)",
                  }}
                >
                  {/* Double gold border */}
                  <div className="absolute inset-[4px] rounded-[20px] border border-gold/50 pointer-events-none z-10" />
                  <div className="absolute inset-[8px] rounded-[17px] border border-gold/25 pointer-events-none z-10" />

                  {/* Gold corner accents */}
                  <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold/60 pointer-events-none z-10" />
                  <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gold/60 pointer-events-none z-10" />
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gold/60 pointer-events-none z-10" />
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold/60 pointer-events-none z-10" />

                  {/* Floral watercolor corners */}
                  <div className="absolute top-4 left-4 text-3xl opacity-25 pointer-events-none select-none z-10">🌸</div>
                  <div className="absolute bottom-4 right-4 text-3xl opacity-25 pointer-events-none select-none z-10 rotate-180">🌸</div>

                  {/* Card shimmer overlay */}
                  <div className="absolute inset-0 rounded-[24px] pointer-events-none z-10" style={{ background: "linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)" }} />

                  <div className="relative z-20 px-8 py-10 md:px-12 md:py-14 flex flex-col items-center">
                    {/* Radial glow behind content */}
                    <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(212,175,55,0.08) 0%, transparent 70%)" }} />

                    <p className="text-[9px] uppercase tracking-[0.6em] text-gold" style={{ fontFamily: "var(--font-display)" }}>
                      With Gratitude
                    </p>

                    <h2 className="mt-3 text-3xl md:text-4xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>
                      Thank You
                    </h2>

                    <div className="mt-4 w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

                    <p className="mt-5 text-xs md:text-sm text-burgundy/70 leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>
                      Your invitation has been accepted.
                    </p>
                    <p className="mt-3 text-sm md:text-base italic text-burgundy/80 leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>
                      Your presence is the greatest gift we could receive.
                    </p>
                    <p className="mt-3 text-xs md:text-sm text-burgundy/65 leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>
                      We cannot wait to celebrate this beautiful day together.
                    </p>

                    <div className="mt-6 flex items-center gap-2">
                      <span className="text-base md:text-lg italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{wedding.brideName}</span>
                      <span className="text-red-400 text-lg">❤️</span>
                      <span className="text-base md:text-lg italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{wedding.groomName}</span>
                    </div>

                    <div className="mt-4 w-12 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

                    <p className="mt-4 text-[9px] uppercase tracking-[0.5em] text-gold/80" style={{ fontFamily: "var(--font-display)" }}>
                      See You Soon
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Envelope scaling during animation */}
            {phase !== "revealed" && (
              <motion.div
                className="text-center"
                initial={{ scale: 1 }}
                animate={{ scale: 1.05 }}
              >
                <motion.div
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-ivory/60 text-sm uppercase tracking-[0.5em] mt-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Opening…
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
