import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { MagneticButton } from "./MagneticButton";
import { wedding } from "./data";
import { FloralCorner, GoldenDustField, AmbientGlow } from "./Ornaments";
export function RSVP() {
  const [accepted, setAccepted] = useState(false);
  return (
    <section id="rsvp" className="relative overflow-hidden paper-bg py-24 md:py-32">
      <AmbientGlow intensity={0.12} />
      <GoldenDustField count={14} />
      <FloralCorner pos="tl" className="w-32 md:w-44 opacity-55" />
      <FloralCorner pos="br" className="w-32 md:w-44 opacity-55" />
      <div className="mx-auto max-w-3xl px-6 text-center">
        <SectionTitle eyebrow="Your Presence" title="RSVP" subtitle={`Dear ${wedding.guestName}, your presence is our blessing.`} />
        <div className="mt-16">
          <AnimatePresence mode="wait">
            {!accepted ? (
              <motion.div key="pre" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <MagneticButton onClick={() => setAccepted(true)}>Accept Invitation</MagneticButton>
              </motion.div>
            ) : (
              <motion.div key="post" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", damping: 15 }} className="relative mx-auto max-w-md rounded-3xl border border-gold/40 bg-white/70 backdrop-blur p-10">
                {Array.from({ length: 18 }).map((_, i) => (
                  <motion.span key={i} initial={{ y: 0, x: 0, opacity: 1, scale: 0.6 }} animate={{ y: -100 - Math.random() * 200, x: (Math.random() - 0.5) * 300, opacity: 0, rotate: Math.random() * 360 }} transition={{ duration: 2 + Math.random(), ease: "easeOut" }} className="pointer-events-none absolute left-1/2 top-1/2 text-2xl" style={{ color: i % 2 ? "#D4AF37" : "#B76E79" }}>{i % 3 === 0 ? "❦" : i % 3 === 1 ? "❁" : "✦"}</motion.span>
                ))}
                <Heart className="mx-auto h-12 w-12 fill-gold text-gold" />
                <h3 className="mt-4 text-3xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>Thank You</h3>
                <p className="mt-2 text-burgundy/70" style={{ fontFamily: "var(--font-serif)" }}>We can't wait to celebrate with you.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
