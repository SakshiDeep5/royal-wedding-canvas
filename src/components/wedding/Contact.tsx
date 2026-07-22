import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, AmbientGlow } from "./Ornaments";

export function Contact() {
  return (
    <section id="contact" className="relative paper-bg py-20 md:py-24">
      <AmbientGlow intensity={0.1} />
      <FloralCorner pos="tl" className="w-32 md:w-44 opacity-55" />
      <FloralCorner pos="br" className="w-32 md:w-44 opacity-55" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="Get in Touch" title="Contact & Location" subtitle="Our coordinators are here to help." />
        
        <div className="mt-12 md:mt-16 flex flex-col gap-6">
          {/* Coordinators Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {wedding.coordinators.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-3xl border border-gold/50 bg-white/80 backdrop-blur p-6 md:p-8 gold-glow transition-shadow duration-500 h-full flex flex-col"
              >
                <div aria-hidden className="pointer-events-none absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "radial-gradient(ellipse, rgba(212,175,55,0.4), transparent 70%)", filter: "blur(16px)" }} />
                <p className="relative text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>{c.role}</p>
                <h3 className="relative mt-2 text-2xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{c.name}</h3>
                <div className="relative mt-auto pt-6 space-y-3 text-sm text-burgundy/80">
                  <a href={`tel:${c.phone}`} className="flex items-center gap-3 hover:text-gold transition-colors"><Phone className="h-4 w-4 text-gold" /> {c.phone}</a>
                  <a href={`mailto:${c.email}`} className="flex items-center gap-3 hover:text-gold transition-colors"><Mail className="h-4 w-4 text-gold" /> {c.email}</a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.8 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl overflow-hidden border border-gold/60 bg-gradient-to-br from-maroon to-burgundy text-ivory gold-glow transition-shadow duration-500"
          >
            <div aria-hidden className="pointer-events-none absolute -inset-1 rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "radial-gradient(ellipse, rgba(212,175,55,0.55), transparent 65%)", filter: "blur(22px)" }} />
            <div className="relative flex flex-col">
              <div className="w-full overflow-hidden">
                <img src={wedding.venueImage} alt={wedding.venue} className="h-64 md:h-80 w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
              </div>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 p-8 text-center md:text-left">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>The Venue</p>
                  <h3 className="mt-2 text-3xl" style={{ fontFamily: "var(--font-serif)" }}>{wedding.venue}</h3>
                  <p className="text-ivory/80">{wedding.city}</p>
                </div>
                <a href={wedding.mapUrl} className="mx-auto md:mx-0 inline-flex shrink-0 items-center gap-2 rounded-full border border-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-gold hover:bg-gold hover:text-burgundy transition-colors" style={{ fontFamily: "var(--font-display)" }}><MapPin className="h-4 w-4" /> Open in Maps</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
