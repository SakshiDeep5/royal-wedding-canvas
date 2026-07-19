import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { motion } from "framer-motion";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: "primary" | "ghost"; };

export function MagneticButton({ children, variant = "primary", className = "", ...rest }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.25}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };

  const base = "relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-sm uppercase tracking-[0.3em] transition-transform duration-300 will-change-transform";
  const styles = variant === "primary"
    ? "text-ivory bg-gradient-to-br from-maroon via-burgundy to-maroon shadow-[0_10px_40px_-10px_rgba(109,7,26,0.6)] hover:shadow-[0_20px_60px_-10px_rgba(212,175,55,0.5)]"
    : "text-burgundy border border-gold/60 bg-ivory/60 backdrop-blur hover:bg-gold/10";

  return (
    <motion.button
      ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} whileTap={{ scale: 0.96 }}
      className={`${base} ${styles} ${className}`}
      style={{ fontFamily: "var(--font-display)" }}
      {...(rest as any)}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
