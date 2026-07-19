import { motion } from "framer-motion";
import { Sparkles, Flower2, Music, Heart, GlassWater, MapPin, Calendar, Clock, Shirt } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
const icons: Record<string, any> = { haldi: Sparkles, mehendi: Flower2, sangeet: Music, wedding: Heart, reception: GlassWater };
export function Events() {
  return (
    <section id="events" className="relative bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Celebrations" title="Wedding Events" subtitle="Join us as we celebrate every ritual with love and tradition." />
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wedding.events.map((e, i) => {
            const Icon = icons[e.key] ?? Heart;
            return (
              <motion.article key={e.key} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border-4 border-gold/30 bg-beige/80 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:border-gold hover:shadow-[0_0_40px_rgba(212,175,55,0.6)]">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-maroon to-burgundy text-gold shadow-lg"><Icon className="h-7 w-7" /></div>
                <h3 className="text-3xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{e.title}</h3>
                <p className="mt-3 text-burgundy/70" style={{ fontFamily: "var(--font-serif)" }}>{e.desc}</p>
                <ul className="mt-6 space-y-2 text-sm text-burgundy/80">
                  <li className="flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" /> {e.date}</li>
                  <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> {e.time}</li>
                  <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {e.venue}</li>
                  {/* @ts-ignore */}
                  {e.dressCode && <li className="flex items-center gap-2"><Shirt className="h-4 w-4 text-gold" /> {e.dressCode}</li>}
                </ul>
                <a href={wedding.mapUrl} className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-gold" style={{ fontFamily: "var(--font-display)" }}>View Location <MapPin className="h-3 w-3" /></a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
