import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { wedding } from "./data";
import palaceJpg from "@/assets/palace.jpg";

// ─── Utility ────────────────────────────────────────────────────────────────
function seeded(i: number, mod: number, offset = 0) {
  return ((i * 137.508 + offset) % mod);
}

// ─── Animated Mandala (SVG, very slow spin) ───────────────────────────────
// function HeroMandala() {
//   return (
//     <div
//       aria-hidden
//       className="pointer-events-none absolute inset-0 flex items-center justify-center"
//       style={{ zIndex: 4 }}
//     >
//       <svg
//         viewBox="0 0 400 400"
//         className="w-[min(150vw,1200px)] h-[min(150vw,1200px)] opacity-[0.08]"
//         style={{
//           color: "#D4AF37",
//           animation: "mandala-spin 100s linear infinite",
//           transformOrigin: "center center",
//         }}
//       >
//         <g fill="none" stroke="currentColor" strokeWidth="0.5">
//           {[180, 155, 128, 100, 72, 46, 22].map((r) => (
//             <circle key={r} cx="200" cy="200" r={r} />
//           ))}
//           {Array.from({ length: 16 }).map((_, i) => (
//             <line
//               key={`line-${i}`}
//               x1="200" y1="20" x2="200" y2="50"
//               transform={`rotate(${(360 / 16) * i} 200 200)`}
//             />
//           ))}
//           {Array.from({ length: 12 }).map((_, i) => (
//             <path
//               key={`petal-outer-${i}`}
//               d="M200 30 Q215 65 200 100 Q185 65 200 30 Z"
//               transform={`rotate(${(360 / 12) * i} 200 200)`}
//             />
//           ))}
//           {Array.from({ length: 8 }).map((_, i) => (
//             <path
//               key={`petal-inner-${i}`}
//               d="M200 110 Q210 140 200 165 Q190 140 200 110 Z"
//               transform={`rotate(${(360 / 8) * i} 200 200)`}
//             />
//           ))}
//           {Array.from({ length: 24 }).map((_, i) => (
//             <path
//               key={`diamond-${i}`}
//               d="M200 50 L204 58 L200 66 L196 58 Z"
//               transform={`rotate(${(360 / 24) * i} 200 200)`}
//             />
//           ))}
//           {Array.from({ length: 8 }).map((_, i) => (
//             <path
//               key={`lotus-${i}`}
//               d="M200 165 Q207 182 200 198 Q193 182 200 165 Z"
//               fill="currentColor"
//               fillOpacity="0.15"
//               transform={`rotate(${(360 / 8) * i} 200 200)`}
//             />
//           ))}
//         </g>
//       </svg>
//     </div>
//   );
// }

// ─── Hanging Lanterns ─────────────────────────────────────────────────────
function Lantern({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0"
      style={{
        [isLeft ? "left" : "right"]: "clamp(10px, 4vw, 60px)",
        zIndex: 7,
        transformOrigin: "top center",
        animation: isLeft
          ? "lantern-swing 8s ease-in-out infinite"
          : "lantern-swing-r 9s ease-in-out 1s infinite",
      }}
    >
      <svg
        width="48" height="160"
        viewBox="0 0 48 160"
        className="drop-shadow-[0_4px_16px_rgba(212,175,55,0.4)]"
      >
        <defs>
          <linearGradient id={`lanternGrad${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C8960C" />
            <stop offset="50%" stopColor="#F5D060" />
            <stop offset="100%" stopColor="#9A6B04" />
          </linearGradient>
          <radialGradient id={`candleGlow${side}`} cx="50%" cy="70%" r="50%">
            <stop offset="0%" stopColor="#FFF5C0" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#FFB800" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF6600" stopOpacity="0" />
          </radialGradient>
          <filter id={`lanternBlur${side}`}>
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {[0, 10, 20, 30].map((y) => (
          <g key={y}>
            <ellipse cx="24" cy={8 + y} rx="2" ry="3.5" fill="none" stroke={`url(#lanternGrad${side})`} strokeWidth="1" />
          </g>
        ))}

        <path d="M14 40 Q24 34 34 40 L36 46 Q24 42 12 46 Z" fill={`url(#lanternGrad${side})`} />
        <rect x="11" y="45" width="26" height="4" rx="2" fill={`url(#lanternGrad${side})`} />
        <path
          d="M13 49 Q6 70 6 90 Q6 110 13 118 L35 118 Q42 110 42 90 Q42 70 35 49 Z"
          fill={`url(#lanternGrad${side})`}
          fillOpacity="0.85"
        />
        <path
          d="M16 52 Q11 70 11 90 Q11 108 16 115 L32 115 Q37 108 37 90 Q37 70 32 52 Z"
          fill="#FFA000"
          fillOpacity="0.25"
        />
        <ellipse
          cx="24" cy="90" rx="14" ry="22"
          fill={`url(#candleGlow${side})`}
          style={{ animation: "candle-flicker 3s ease-in-out infinite" }}
        />
        {[-8, 0, 8].map((dx) => (
          <line
            key={`rib-${dx}`}
            x1={24 + dx} y1="49"
            x2={24 + dx * 0.7} y2="118"
            stroke={`url(#lanternGrad${side})`}
            strokeWidth="0.8"
            opacity="0.6"
          />
        ))}
        <rect x="11" y="117" width="26" height="4" rx="2" fill={`url(#lanternGrad${side})`} />
        <path d="M14 121 Q24 130 34 121 L36 127 Q24 136 12 127 Z" fill={`url(#lanternGrad${side})`} />
        <line x1="24" y1="130" x2="24" y2="145" stroke={`url(#lanternGrad${side})`} strokeWidth="1.5" />
        <circle cx="24" cy="146" r="3" fill={`url(#lanternGrad${side})`} />
        <ellipse cx="24" cy="90" rx="18" ry="28" fill="#FFB800" fillOpacity="0.12" filter={`url(#lanternBlur${side})`} />
      </svg>
    </div>
  );
}

// ─── Floating Particles ───────────────────────────────────────────────────
function FloatingParticles() {
  const items = Array.from({ length: 40 }, (_, i) => {
    const type = i % 3; // 0=sparkle, 1=petal, 2=dust
    const left = seeded(i, 96, 0);
    const top = seeded(i, 90, 10);
    const dur = 18 + seeded(i, 20, 5); // very slow
    const delay = seeded(i, 25, 0);
    const size = type === 1 ? 5 + seeded(i, 6, 0) : 3 + seeded(i, 3, 0);
    // Depth: some front, some back
    const zIndex = type === 1 ? 9 : 3;
    return { i, type, left, top, dur, delay, size, zIndex };
  });

  return (
    <>
      {items.map(({ i, type, left, top, dur, delay, size, zIndex }) => {
        if (type === 0) {
          // Sparkle
          return (
            <div
              key={i}
              aria-hidden
              className="pointer-events-none absolute"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                zIndex,
                animation: `sparkle-pulse ${dur}s ease-in-out ${delay}s infinite`,
              }}
            >
              <svg viewBox="0 0 10 10" width={size} height={size}>
                <path d="M5 0 L5.8 4.2 L10 5 L5.8 5.8 L5 10 L4.2 5.8 L0 5 L4.2 4.2 Z" fill="#D4AF37" opacity="0.8" />
              </svg>
            </div>
          );
        } else if (type === 1) {
          // Petal
          return (
            <div
              key={i}
              aria-hidden
              className="pointer-events-none absolute rounded-[50%_0_50%_0]"
              style={{
                left: `${left}%`,
                top: `-${size}px`,
                width: size,
                height: size * 1.5,
                background: `radial-gradient(ellipse at 40% 30%, #E8C4C4, #9B1B30 60%, #6D071A)`,
                opacity: 0.6,
                zIndex,
                animation: `petal-fall ${dur}s ease-in ${delay}s infinite`,
              }}
            />
          );
        } else {
          // Dust
          return (
            <span
              key={i}
              aria-hidden
              className="pointer-events-none absolute block rounded-full"
              style={{
                left: `${left}%`,
                bottom: `-${size}px`,
                width: size,
                height: size,
                background: "radial-gradient(circle, #FBEAB0, #D4AF37 40%, transparent 70%)",
                boxShadow: "0 0 8px rgba(212,175,55,0.6)",
                zIndex,
                animation: `dust-drift ${dur}s linear ${delay}s infinite`,
              }}
            />
          );
        }
      })}
    </>
  );
}

// ─── Corner Ornaments ─────────────────────────────────────────────────────
function AnimatedCorner({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const transforms: Record<string, string> = {
    tl: "none",
    tr: "scaleX(-1)",
    bl: "scaleY(-1)",
    br: "scale(-1,-1)",
  };
  const posStyles: Record<string, React.CSSProperties> = {
    tl: { top: 20, left: 20 },
    tr: { top: 20, right: 20 },
    bl: { bottom: 20, left: 20 },
    br: { bottom: 20, right: 20 },
  };
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute"
      style={{ ...posStyles[position], zIndex: 9, transform: transforms[position], width: 80, height: 80 }}
    >
      <svg viewBox="0 0 80 80" width="80" height="80">
        <defs>
          <linearGradient id={`cg${position}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5E7A8" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#cg${position})`} strokeWidth="0.8">
          <path d="M6 6 Q28 6 46 22 Q62 38 62 60" />
          <path d="M6 6 Q6 28 22 46 Q38 62 60 62" />
          <path d="M10 10 Q30 10 46 24 Q62 40 62 62" opacity="0.4" />
          <circle cx="20" cy="20" r="2.5" fill={`url(#cg${position})`} />
          <circle cx="14" cy="14" r="1.5" fill={`url(#cg${position})`} opacity="0.7" />
          <path d="M20 10 L24 14 L20 18 L16 14 Z" fill={`url(#cg${position})`} opacity="0.5" />
          <circle cx="36" cy="28" r="1" fill={`url(#cg${position})`} opacity="0.6" />
          <circle cx="28" cy="36" r="1" fill={`url(#cg${position})`} opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}

// ─── Scroll Indicator ─────────────────────────────────────────────────────
function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3.5, duration: 1.5 }}
      className="flex flex-col items-center gap-3 cursor-pointer"
      style={{ animation: "hero-scroll-float 4s ease-in-out infinite" }}
      onClick={() => {
        const next = document.getElementById("countdown") || document.getElementById("love-story");
        next?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      <div
        className="relative flex items-center justify-center rounded-full border"
        style={{
          width: 48,
          height: 48,
          borderColor: "rgba(212,175,55,0.4)",
          borderWidth: 1,
          background: "radial-gradient(circle, rgba(212,175,55,0.08), transparent 70%)",
          animation: "glow-ring 4s ease-in-out infinite",
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ animation: "arrow-bounce 2s ease-in-out infinite" }}
        >
          <path d="M12 4 L12 18 M6 13 L12 19 L18 13" />
        </svg>
      </div>
      <p
        className="text-[10px] md:text-xs uppercase tracking-[0.5em] text-gold/80"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Scroll to Begin
      </p>
    </motion.div>
  );
}

// ─── Main Hero Component ──────────────────────────────────────────────────
export function Hero({ onCTA: _onCTA }: { onCTA: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative overflow-hidden w-full min-h-[100svh] bg-[#140308]"
    >
      {/* ── BACKGROUND LAYER 1: Full-width Cinematic Palace ──────────── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1, y: parallaxY }}
      >
        {/* The palace image covers the full section but is anchored bottom */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `url(${palaceJpg})`,
            backgroundSize: "cover",
            backgroundPosition: "center bottom",
            filter: "blur(2px) contrast(1.05) brightness(0.8) sepia(10%)", // Max 2-3px blur
          }}
        />

        {/* Soft bloom behind palace structures */}
        <div
          className="absolute bottom-0 left-0 w-full h-[50%]"
          style={{
            background: "radial-gradient(ellipse 60% 70% at 50% 80%, rgba(212,175,55,0.15), transparent 70%)",
          }}
        />
      </motion.div>

      {/* ── BACKGROUND LAYER 2: Burgundy Gradient Overlay ────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          background: "linear-gradient(to bottom, rgba(48,8,18,0.35) 0%, rgba(30,5,12,0.55) 50%, rgba(20,3,8,0.72) 100%)",
        }}
      />

      {/* ── BACKGROUND LAYER 3: Atmospheric Fog near Palace ONLY ─────── */}
      <div
        className="absolute bottom-0 left-0 w-full h-[35%] pointer-events-none"
        style={{
          zIndex: 3,
          background: "linear-gradient(to top, rgba(20,3,8,0.95) 0%, rgba(20,3,8,0.6) 30%, transparent 100%)",
        }}
      />

      {/* ── LAYER 4: Radial Glow behind Names ─────────────────────────── */}
      <div
        className="absolute pointer-events-none"
        style={{
          zIndex: 4,
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "120vw",
          height: "80vh",
          background: "radial-gradient(ellipse, rgba(255,210,140,0.25) 0%, transparent 55%)",
          filter: "blur(50px)",
        }}
      />

      {/* ── LAYER 5: Faint Luxury Mandala ─────────────────────────────── */}
      {/* <HeroMandala /> */}

      {/* ── LAYER 6: Floating Particles (Dust, Sparkles behind text) ── */}
      <FloatingParticles />

      {/* ── LAYER 7: Vignette Overlay for Depth ───────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 8,
          background: "radial-gradient(ellipse 120% 120% at 50% 50%, transparent 40%, rgba(10,1,4,0.65) 100%)",
        }}
      />

      {/* ── LAYER 8: Hanging Lanterns & Corners ───────────────────────── */}
      {mounted && (
        <>
          <Lantern side="left" />
          <Lantern side="right" />
          <AnimatedCorner position="tl" />
          <AnimatedCorner position="tr" />
          <AnimatedCorner position="bl" />
          <AnimatedCorner position="br" />
        </>
      )}

      {/* ── LAYER 9: Main Typography (Perfectly Centered) ─────────────── */}
      <motion.div
        className="relative flex flex-col items-center justify-between w-full min-h-[100svh] px-6 text-center text-ivory pointer-events-auto"
        style={{ zIndex: 10, opacity: contentOpacity }}
      >
        <div className="w-full flex-grow flex flex-col items-center justify-center py-16 md:py-20">

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12"
          >
            <img
              src={wedding.ganesha}
              alt="Ganesha"
              className="h-24 w-24 md:h-32 md:w-32 object-contain drop-shadow-[0_4px_15px_rgba(212,175,55,0.4)] transition-all duration-700 hover:scale-105"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
            className="flex items-center justify-center gap-6 mb-12 w-full max-w-sm"
          >
            <span className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.7))" }} />
            <p
              className="text-xs md:text-sm uppercase tracking-[0.6em] text-gold/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The Wedding of
            </p>
            <span className="h-px flex-1" style={{ background: "linear-gradient(to left, transparent, rgba(212,175,55,0.7))" }} />
          </motion.div>

          {/* Names stacked cleanly for maximum elegance */}
          <div className="flex flex-col items-center gap-6 md:gap-8 mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl md:text-[8rem] lg:text-[9.5rem] font-light leading-none gold-text select-none"
              style={{
                fontFamily: "var(--font-serif)",
                animation: "shimmer 8s ease-in-out infinite",
                backgroundSize: "200% 200%",
                textShadow: "0 5px 20px rgba(0,0,0,0.7), 0 0 35px rgba(212,175,55,0.35)",
              }}
            >
              {wedding.groomName}
            </motion.h1>

            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl text-gold/70 italic drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              &
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl md:text-[8rem] lg:text-[9.5rem] font-light leading-none gold-text select-none"
              style={{
                fontFamily: "var(--font-serif)",
                animation: "shimmer 8s ease-in-out infinite",
                backgroundSize: "200% 200%",
                textShadow: "0 5px 20px rgba(0,0,0,0.7), 0 0 35px rgba(212,175,55,0.35)",
              }}
            >
              {wedding.brideName}
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 2.2, ease: "easeOut" }}
            className="flex flex-col items-center gap-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
          >
            <p
              className="text-sm md:text-base tracking-[0.5em] uppercase text-ivory/95 font-medium"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {wedding.weddingDate}
            </p>

            <p
              className="text-xs md:text-sm tracking-[0.4em] uppercase text-ivory/80"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {wedding.venue}
            </p>
            <p
              className="text-[10px] md:text-xs tracking-[0.4em] uppercase text-ivory/60"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {wedding.city}
            </p>
          </motion.div>
        </div>

        <div className="pb-8 md:pb-10">
          <ScrollIndicator />
        </div>
      </motion.div>
    </section>
  );
}