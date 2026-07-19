import { motion } from "framer-motion";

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
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const left = (i * 97) % 100;
        const delay = (i * 1.3) % 10;
        const dur = 12 + ((i * 7) % 10);
        const size = 8 + ((i * 3) % 10);
        return (
          <span
            key={i}
            className="absolute block rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              background: "radial-gradient(circle at 30% 30%, #F5E7A8, #D4AF37 60%, #B76E79)",
              opacity: 0.6,
              animation: `float-up ${dur}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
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
