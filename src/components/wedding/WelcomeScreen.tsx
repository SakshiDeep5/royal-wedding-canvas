import { motion } from "framer-motion";
import { Divider, GoldenDust, FloatingPetals } from "./Ornaments";
import { MagneticButton } from "./MagneticButton";
import { wedding } from "./data";

export function WelcomeScreen({ onEnter }: { onEnter: () => void }) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-ivory">
      {/* Mandala Background */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] bg-repeat" />
      
      <GoldenDust /><FloatingPetals count={14} />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
        <motion.img 
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1.2 }} 
          src={wedding.gallery[0]} // Placeholder for Ganesha Image
          alt="Lord Ganesha" 
          className="mb-8 h-24 w-24 object-contain rounded-full border-2 border-gold/50 p-2 shadow-lg" 
        />
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="text-lg md:text-xl italic text-burgundy/80" style={{ fontFamily: "var(--font-serif)" }}>{wedding.shloka}</motion.p>
        <Divider className="my-8" />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="text-xs uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Happy Wedding</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }} className="mt-6 text-5xl md:text-8xl font-light leading-tight text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>
          {wedding.brideName}<span className="mx-4 inline-block text-gold">❦</span>{wedding.groomName}
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.1 }} className="mt-8 space-y-1 text-burgundy/80" style={{ fontFamily: "var(--font-serif)" }}>
          <p className="text-xl">{wedding.weddingDate}</p>
          <p className="text-base tracking-wide">{wedding.venue} · {wedding.city}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.3 }} className="mt-12 rounded-2xl px-8 py-6 glass-card">
          <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Welcome</p>
          <p className="mt-3 text-2xl italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>Dear {wedding.guestName}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.5 }} className="mt-10">
          <MagneticButton onClick={onEnter}>View Invitation</MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
