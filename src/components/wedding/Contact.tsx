import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, AmbientGlow } from "./Ornaments";
export function Contact() {
  return (
    <section id="contact" className="relative paper-bg py-24 md:py-32">
      <AmbientGlow intensity={0.1} />
      <FloralCorner pos="tl" className="w-32 md:w-44 opacity-55" />
      <FloralCorner pos="br" className="w-32 md:w-44 opacity-55" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="Get in Touch" title="Contact & Location" subtitle="Our coordinators are here to help." />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {wedding.coordinators.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-3xl border border-gold/30 bg-white/70 backdrop-blur p-8">
              <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>{c.role}</p>
              <h3 className="mt-2 text-2xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{c.name}</h3>
              <div className="mt-6 space-y-3 text-sm text-burgundy/80">
                <a href={`tel:${c.phone}`} className="flex items-center gap-3 hover:text-gold"><Phone className="h-4 w-4 text-gold" /> {c.phone}</a>
                <a href={`mailto:${c.email}`} className="flex items-center gap-3 hover:text-gold"><Mail className="h-4 w-4 text-gold" /> {c.email}</a>
              </div>
            </motion.div>
          ))}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="rounded-3xl overflow-hidden border border-gold/30 bg-gradient-to-br from-maroon to-burgundy text-ivory md:col-span-3">
            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/3">
                {/* @ts-ignore */}
                <img src={wedding.venueImage} alt={wedding.venue} className="h-full w-full object-cover min-h-[200px]" />
              </div>
              <div className="flex flex-1 flex-col md:flex-row md:items-center md:justify-between gap-6 p-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>The Venue</p>
                  <h3 className="mt-2 text-3xl" style={{ fontFamily: "var(--font-serif)" }}>{wedding.venue}</h3>
                  <p className="text-ivory/70">{wedding.city}</p>
                </div>
                <a href={wedding.mapUrl} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-gold hover:bg-gold hover:text-burgundy transition-colors" style={{ fontFamily: "var(--font-display)" }}><MapPin className="h-4 w-4" /> Open in Maps</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
