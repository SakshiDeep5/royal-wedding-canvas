import { motion } from "framer-motion";
import floralCornerImg from "@/assets/floral-corner-tl.png";
import palaceImg from "@/assets/palace-silhouette.png";
import monogramImg from "@/assets/gold-monogram-frame.png";
import peacockImg from "@/assets/peacock-feather.png";
import lotusImg from "@/assets/lotus.png";

export function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="0.6">
        <circle cx="100" cy="100" r="90" />
        <circle cx="100" cy="100" r="72" />
        <circle cx="100" cy="100" r="54" />
        <circle cx="100" cy="100" r="36" />
        {Array.from({ length: 24 }).map((_, i) => (
          <line key={i} x1="100" y1="10" x2="100" y2="30" transform={`rotate(${(360 / 24) * i} 100 100)`} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d="M100 40 Q108 60 100 80 Q92 60 100 40 Z" transform={`rotate(${(360 / 12) * i} 100 100)`} />
        ))}
      </g>
    </svg>
  );
}

export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
      <svg width="40" height="40" viewBox="0 0 40 40" className="text-gold" aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M20 4 C24 12 32 16 36 20 C32 24 24 28 20 36 C16 28 8 24 4 20 C8 16 16 12 20 4 Z" />
          <circle cx="20" cy="20" r="3" fill="currentColor" />
        </g>
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}

export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M10 10 Q40 10 60 30 Q80 50 110 50" />
        <path d="M10 10 Q10 40 30 60 Q50 80 50 110" />
        <circle cx="30" cy="30" r="3" fill="currentColor" />
        <path d="M20 20 Q28 12 36 20 Q28 28 20 20 Z" fill="currentColor" opacity="0.6" />
      </g>
    </svg>
  );
}

export function FloatingPetals({ count = 18 }: { count?: number }) {
  // Kept as backward-compat alias — now a subtle golden dust ambience.
  return <GoldenDustField count={Math.max(24, count * 2)} />;
}

export function GoldenDustField({ count = 40 }: { count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 53) % 100;
        const delay = (i * 0.9) % 14;
        const dur = 18 + ((i * 5) % 16);
        const size = 1 + ((i * 3) % 4);
        return (
          <span
            key={i}
            className="absolute block rounded-full"
            style={{
              left: `${left}%`,
              bottom: `-10px`,
              width: size,
              height: size,
              background: "radial-gradient(circle at 30% 30%, #FBEAB0, #D4AF37 55%, transparent 70%)",
              boxShadow: "0 0 6px rgba(212,175,55,0.6)",
              opacity: 0,
              animation: `dust-drift ${dur}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

export function AmbientGlow({ intensity = 0.35 }: { intensity?: number }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        background: `radial-gradient(ellipse at 50% 40%, rgba(212,175,55,${intensity}), transparent 60%)`,
      }}
    />
  );
}

type CornerPos = "tl" | "tr" | "bl" | "br";
export function FloralCorner({ pos = "tl", className = "", opacity = 1 }: { pos?: CornerPos; className?: string; opacity?: number }) {
  const transform: Record<CornerPos, string> = {
    tl: "none",
    tr: "scaleX(-1)",
    bl: "scaleY(-1)",
    br: "scale(-1,-1)",
  };
  const posClass: Record<CornerPos, string> = {
    tl: "top-0 left-0",
    tr: "top-0 right-0",
    bl: "bottom-0 left-0",
    br: "bottom-0 right-0",
  };
  return (
    <img
      src={floralCornerImg}
      alt=""
      aria-hidden
      loading="lazy"
      width={1024}
      height={1024}
      className={`pointer-events-none absolute select-none ${posClass[pos]} ${className}`}
      style={{ transform: transform[pos], opacity }}
    />
  );
}

export function PalaceSilhouette({ className = "", opacity = 0.55 }: { className?: string; opacity?: number }) {
  return (
    <img
      src={palaceImg}
      alt=""
      aria-hidden
      loading="lazy"
      width={1920}
      height={720}
      className={`pointer-events-none absolute inset-x-0 bottom-0 w-full select-none ${className}`}
      style={{ opacity }}
    />
  );
}

export function MonogramFrame({ initials, className = "" }: { initials: string; className?: string }) {
  return (
    <div className={`relative inline-grid place-items-center ${className}`}>
      <img src={monogramImg} alt="" aria-hidden loading="lazy" width={1024} height={1024} className="pointer-events-none absolute inset-0 h-full w-full select-none" />
      <span className="relative z-10 gold-text text-3xl md:text-4xl tracking-[0.2em]" style={{ fontFamily: "var(--font-display)" }}>{initials}</span>
    </div>
  );
}

export function PeacockFeather({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <img src={peacockImg} alt="" aria-hidden loading="lazy" width={512} height={1024} className={`pointer-events-none absolute select-none ${className}`} style={style} />;
}

export function Lotus({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <img src={lotusImg} alt="" aria-hidden loading="lazy" width={768} height={768} className={`pointer-events-none absolute select-none ${className}`} style={style} />;
}

export function SectionDivider({ label }: { label?: string }) {
  return (
    <div className="mx-auto flex max-w-md items-center justify-center gap-4 opacity-80">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/60 to-gold/60" />
      <svg viewBox="0 0 60 40" className="h-6 w-16 text-gold" aria-hidden>
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          <path d="M2 20 Q15 5 30 20 Q45 35 58 20" />
          <path d="M2 20 Q15 35 30 20 Q45 5 58 20" />
          <circle cx="30" cy="20" r="2.2" fill="currentColor" />
        </g>
      </svg>
      {label && (
        <span className="text-[10px] uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>{label}</span>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/60 to-gold/60" />
    </div>
  );
}

export function GoldenDust() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          "radial-gradient(circle at 20% 30%, rgba(212,175,55,0.15), transparent 40%), radial-gradient(circle at 80% 70%, rgba(183,110,121,0.12), transparent 45%)",
      }}
    />
  );
}
