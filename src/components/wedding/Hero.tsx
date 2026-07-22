import { motion } from "framer-motion";
import { wedding } from "./data";
import floralCorner from "@/assets/floral-corner-tl.png";
import paperTexture from "@/assets/paper-texture.jpg";

function FloatingParticles() {
  const items = Array.from({ length: 24 }, (_, i) => {
    const type = i % 2; // 0=gold dust, 1=rose petal
    const left = (i * 137.508) % 100;
    const top = (i * 90) % 100;
    const dur = 15 + ((i * 20) % 10);
    const delay = (i * 25) % 15;
    const size = type === 1 ? 6 + ((i * 6) % 4) : 3 + ((i * 3) % 2);
    const zIndex = type === 1 ? 2 : 1;
    return { i, type, left, top, dur, delay, size, zIndex };
  });

  return (
    <>
      {items.map(({ i, type, left, top, dur, delay, size, zIndex }) => {
        if (type === 1) {
          return (
            <div
              key={i}
              className="pointer-events-none absolute rounded-[50%_0_50%_0]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size * 1.5,
                background: "linear-gradient(135deg, #FDE8E8 0%, #E8B4B8 100%)",
                opacity: 0.5,
                zIndex,
                animation: `petal-fall ${dur}s ease-in ${delay}s infinite`,
              }}
            />
          );
        } else {
          return (
            <span
              key={i}
              className="pointer-events-none absolute block rounded-full"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                background: "#D4AF37",
                boxShadow: "0 0 8px rgba(212,175,55,0.4)",
                opacity: 0.4,
                zIndex,
                animation: `sparkle-pulse ${dur}s ease-in-out ${delay}s infinite`,
              }}
            />
          );
        }
      })}
    </>
  );
}

function PageCornerDecor({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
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
      className="absolute pointer-events-none opacity-60"
      style={{ ...posStyles[position], transform: transforms[position], zIndex: 2 }}
    >
      <svg width="100" height="100" viewBox="0 0 100 100">
        <path d="M 10 10 L 90 10 L 90 11 L 11 11 L 11 90 L 10 90 Z" fill="#D4AF37" />
        <path d="M 20 20 L 70 20 L 70 21 L 21 21 L 21 70 L 20 70 Z" fill="#D4AF37" opacity="0.4" />
        <circle cx="15" cy="15" r="2.5" fill="#D4AF37" />
        <path d="M 25 25 Q 40 10 55 25 Q 40 40 25 25 Z" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
      </svg>
    </div>
  );
}

function Lantern({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-0"
      style={{
        [isLeft ? "left" : "right"]: "clamp(20px, 8vw, 120px)",
        zIndex: 5,
        transformOrigin: "top center",
        animation: isLeft
          ? "lantern-swing 8s ease-in-out infinite"
          : "lantern-swing-r 9s ease-in-out 1s infinite",
      }}
    >
      <svg width="60" height="240" viewBox="0 0 60 240" className="drop-shadow-[0_15px_25px_rgba(212,175,55,0.5)]">
        <defs>
          <linearGradient id={`lanternGrad${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E2C275" />
            <stop offset="50%" stopColor="#F8E5A1" />
            <stop offset="100%" stopColor="#B38A36" />
          </linearGradient>
          <radialGradient id={`glow${side}`} cx="50%" cy="65%" r="50%">
            <stop offset="0%" stopColor="#FFF5C0" stopOpacity="0.9" />
            <stop offset="40%" stopColor="#FFB800" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FF6600" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Chain */}
        <line x1="30" y1="0" x2="30" y2="60" stroke={`url(#lanternGrad${side})`} strokeWidth="1.5" strokeDasharray="6 3" />
        
        {/* Cap */}
        <path d="M20 60 Q30 50 40 60 L46 70 Q30 65 14 70 Z" fill={`url(#lanternGrad${side})`} />
        <rect x="12" y="70" width="36" height="4" rx="2" fill={`url(#lanternGrad${side})`} />
        
        {/* Body */}
        <path d="M16 74 Q6 105 6 135 Q6 165 16 182 L44 182 Q54 165 54 135 Q54 105 44 74 Z" fill="rgba(255,255,255,0.05)" stroke={`url(#lanternGrad${side})`} strokeWidth="1.5" />
        
        {/* Candle Glow inside */}
        <ellipse cx="30" cy="135" rx="24" ry="34" fill={`url(#glow${side})`} style={{ animation: "candle-flicker 3s infinite alternate" }} />
        
        {/* Base */}
        <rect x="12" y="182" width="36" height="4" rx="2" fill={`url(#lanternGrad${side})`} />
        <path d="M20 186 Q30 196 40 186 L44 194 Q30 202 16 194 Z" fill={`url(#lanternGrad${side})`} />
        
        {/* Tassel */}
        <line x1="30" y1="196" x2="30" y2="225" stroke={`url(#lanternGrad${side})`} strokeWidth="1.5" opacity="0.8" />
        <circle cx="30" cy="227" r="2.5" fill={`url(#lanternGrad${side})`} />
      </svg>
    </div>
  );
}

export function Hero({ onCTA }: { onCTA: () => void }) {
  return (
    <section 
      id="hero"
      className="relative flex items-center justify-center w-full h-[100vh] overflow-hidden bg-[#FDFBF7]"
    >
      {/* Background Texture & Lighting */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply" 
        style={{ backgroundImage: `url(${paperTexture})`, backgroundSize: "cover" }} 
      />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.7) 0%, rgba(230,220,205,0.3) 100%)"
      }} />

      <FloatingParticles />
      <PageCornerDecor position="tl" />
      <PageCornerDecor position="tr" />
      <PageCornerDecor position="bl" />
      <PageCornerDecor position="br" />
      
      <Lantern side="left" />
      <Lantern side="right" />

      {/* Main Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center justify-between"
        style={{
          width: "clamp(300px, 85vw, 460px)",
          height: "clamp(500px, 85vh, 740px)",
          borderRadius: "220px 220px 16px 16px",
          backgroundColor: "#5D1024",
          boxShadow: "0 40px 80px rgba(0,0,0,0.3), inset 0 0 60px rgba(0,0,0,0.2)",
          padding: "clamp(1.5rem, 4vh, 2.5rem)",
        }}
      >
        {/* Inner Gold Border */}
        <div 
          className="absolute pointer-events-none"
          style={{
            top: "10px", left: "10px", right: "10px", bottom: "10px",
            borderRadius: "210px 210px 8px 8px",
            border: "1px solid rgba(212,175,55,0.4)",
          }}
        />

        {/* Floral Top Left */}
        <img 
          src={floralCorner} 
          alt="" 
          className="absolute -left-[18%] -top-[8%] w-[65%] pointer-events-none drop-shadow-2xl z-20"
        />
        {/* Floral Bottom Right */}
        <img 
          src={floralCorner} 
          alt="" 
          className="absolute -right-[18%] -bottom-[8%] w-[65%] pointer-events-none rotate-180 drop-shadow-2xl z-20"
        />

        {/* Content Wrapper */}
        <div className="relative z-30 flex flex-col items-center w-full h-full justify-between py-[clamp(0.5rem,2vh,2rem)]">
          
          {/* Top Section */}
          <div className="flex flex-col items-center">
            <img 
              src={wedding.ganesha} 
              alt="Ganesha" 
              className="object-contain opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]"
              style={{ width: "clamp(40px, 6vh, 64px)", height: "clamp(40px, 6vh, 64px)" }}
            />
            <div className="mt-[clamp(0.8rem,2vh,1.5rem)] flex flex-col items-center">
              <p className="uppercase text-[#D4AF37] font-medium tracking-[0.3em] text-[clamp(0.55rem,1.5vh,0.7rem)] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" style={{ fontFamily: "var(--font-display)" }}>
                The Wedding Of
              </p>
              {/* Small decorative divider */}
              <div className="flex items-center gap-2 mt-2 opacity-80">
                <span className="w-6 h-[1px] bg-[#D4AF37]"></span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="1.5">
                  <path d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z" fill="#D4AF37" />
                </svg>
                <span className="w-6 h-[1px] bg-[#D4AF37]"></span>
              </div>
            </div>
          </div>

          {/* Names Section */}
          <div className="flex flex-col items-center justify-center flex-1 my-[clamp(0.5rem,1vh,1rem)] w-full">
            <h1 
              className="text-center text-[#FDFBF7] drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] leading-[1.05]"
              style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(3rem, 8vh, 4.5rem)" }}
            >
              {wedding.groomName.toUpperCase()}
              <span 
                className="block italic text-[#D4AF37] my-[clamp(-0.5rem,-1vh,0rem)]"
                style={{ fontSize: "clamp(2.2rem, 6vh, 3.5rem)", textShadow: "none" }}
              >
                &
              </span>
              {wedding.brideName.toUpperCase()}
            </h1>
          </div>

          {/* Details Section */}
          <div className="flex flex-col items-center w-full">
            <div className="flex items-center gap-3 mb-[clamp(0.8rem,2vh,1.5rem)]">
              <span className="text-[#D4AF37] text-[clamp(0.6rem,1.5vh,0.8rem)]">➔</span>
              <p className="uppercase text-[#D4AF37] tracking-[0.2em] font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(0.6rem, 1.5vh, 0.75rem)" }}>
                {wedding.weddingDate}
              </p>
              <span className="text-[#D4AF37] text-[clamp(0.6rem,1.5vh,0.8rem)]">🡨</span>
            </div>
            
            <div className="flex items-center justify-center gap-4 w-full mb-[clamp(0.8rem,2vh,1.5rem)] opacity-60">
               <span className="w-full max-w-[60px] h-[1px] bg-[#D4AF37]"></span>
               <div className="w-[4px] h-[4px] rotate-45 border border-[#D4AF37]"></div>
               <span className="w-full max-w-[60px] h-[1px] bg-[#D4AF37]"></span>
            </div>

            <p className="uppercase text-[#FDFBF7] tracking-[0.2em] mb-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(0.55rem, 1.5vh, 0.7rem)" }}>
              {wedding.venue}
            </p>
            <p className="uppercase text-[#D4AF37] tracking-[0.3em] mb-[clamp(1.5rem,3.5vh,2.5rem)] drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(0.45rem, 1.2vh, 0.55rem)" }}>
              · {wedding.city.split(',')[0]} ·
            </p>

            <button 
              onClick={onCTA}
              className="group flex items-center justify-center gap-3 border border-[#D4AF37]/60 rounded-full px-8 py-3 transition-all hover:bg-[#D4AF37]/10 active:scale-95"
            >
              <span className="text-[#D4AF37] text-[10px]">♦</span>
              <span className="uppercase text-[#D4AF37] tracking-[0.2em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(0.55rem, 1.5vh, 0.65rem)" }}>
                Open Invitation
              </span>
              <span className="text-[#D4AF37] text-[10px]">♦</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 flex flex-col items-center cursor-pointer z-20 hover:scale-110 transition-transform"
        onClick={() => {
          const next = document.getElementById("countdown") || document.getElementById("love-story");
          next?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <div className="flex items-center justify-center w-[clamp(32px,5vh,40px)] h-[clamp(32px,5vh,40px)] rounded-full border border-[#D4AF37] bg-[#5D1024]/20 backdrop-blur shadow-[0_0_15px_rgba(212,175,55,0.3)]">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round">
            <path d="M6 9 L12 15 L18 9" />
          </svg>
        </div>
        <div className="mt-2 text-[#D4AF37] opacity-70">
          <svg width="24" height="8" viewBox="0 0 24 8">
             <path d="M 8 4 Q 12 0 12 4 Q 12 8 16 4" fill="none" stroke="currentColor" strokeWidth="1" />
             <circle cx="12" cy="4" r="1.5" fill="currentColor" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}