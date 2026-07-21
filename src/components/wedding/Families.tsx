import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
type Fam = typeof wedding.families.bride;
import { FloralCorner, AmbientGlow } from "./Ornaments";
export function Families() {
  const [open, setOpen] = useState<Fam | null>(null);
  return (
    <section id="families" className="relative paper-bg py-20 md:py-24">
      <AmbientGlow intensity={0.1} />
      <FloralCorner pos="tr" className="w-36 md:w-48 opacity-55" />
      <FloralCorner pos="bl" className="w-36 md:w-48 opacity-55" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="With Blessings" title="Meet the Families" subtitle="Two families uniting into one." />
        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-stretch">
          {[wedding.families.bride, wedding.families.groom].map((f, i) => (
            <motion.button
              key={f.title}
              onClick={() => setOpen(f)}
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10, scale: 1.02, rotate: i % 2 ? 0.5 : -0.5 }}
              className="group relative overflow-hidden rounded-3xl bg-white text-left transition-all duration-500 gold-glow h-full flex flex-col w-full min-h-[400px]"
              style={{ boxShadow: "0 0 0 1px rgba(212,175,55,0.6), 0 0 0 6px rgba(255,253,248,0.9), 0 0 0 7px rgba(212,175,55,0.5), 0 25px 60px -15px rgba(78,16,39,0.35)" }}
            >
              {/* Glowing border ring on hover */}
              <div aria-hidden className="pointer-events-none absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{
                background: "radial-gradient(ellipse at center, rgba(212,175,55,0.5), transparent 70%)",
                filter: "blur(18px)",
              }} />
              <div className="flex-1 w-full overflow-hidden">
                <img src={f.photo} alt={f.title} loading="lazy" decoding="async" width={800} height={1000} className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy/95 via-burgundy/30 to-transparent" />
              {/* Sweeping gold shimmer */}
              <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{
                background: "linear-gradient(115deg, transparent 30%, rgba(255,253,248,0.35) 50%, transparent 70%)",
                mixBlendMode: "screen",
              }} />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-ivory">
                <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Family</p>
                <h3 className="mt-2 text-4xl transition-transform duration-500 group-hover:translate-x-1" style={{ fontFamily: "var(--font-serif)" }}>{f.title}</h3>
                <p className="mt-2 text-sm text-ivory/80 opacity-80 group-hover:opacity-100 transition-opacity">Tap to meet the family →</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy/70 backdrop-blur-md p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div initial={{ scale: 0.9, y: 30, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ type: "spring", damping: 20 }} className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-ivory p-10 border border-gold/40" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-4 top-4 rounded-full p-2 hover:bg-beige"><X className="h-5 w-5 text-burgundy" /></button>
              <h3 className="text-4xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{open.title}</h3>
              <div className="mt-8 space-y-6">
                {open.members.map((m, i) => (
                  <div key={i} className="flex gap-4 border-b border-gold/20 pb-6 last:border-0">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-maroon to-burgundy text-gold text-xl" style={{ fontFamily: "var(--font-serif)" }}>•</div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-gold" style={{ fontFamily: "var(--font-display)" }}>{m.relation}</p>
                      <p className="text-xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{m.name}</p>
                      <p className="mt-1 text-sm text-burgundy/70">{m.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
