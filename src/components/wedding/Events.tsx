import { motion } from "framer-motion";
import { MapPin, Clock, Shirt } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, AmbientGlow, GoldenDustField, SectionDivider } from "./Ornaments";

export function Events() {
  const themes: Record<string, { bg: string; glow: string; accent: string }> = {
    haldi: { bg: "linear-gradient(160deg, #FFF9E3 0%, #FBEBB8 100%)", glow: "rgba(240,200,60,0.55)", accent: "#C79A1E" },
    mehendi: { bg: "linear-gradient(160deg, #F0F7E4 0%, #D6E8BE 100%)", glow: "rgba(140,180,90,0.55)", accent: "#5F7A2E" },
    sangeet: { bg: "linear-gradient(160deg, #FBEAF4 0%, #F1C9DF 100%)", glow: "rgba(200,110,170,0.55)", accent: "#A63A7A" },
    wedding: { bg: "linear-gradient(160deg, #FDE7E7 0%, #F5B8BC 100%)", glow: "rgba(210,90,110,0.55)", accent: "#8B1A2E" },
    reception: { bg: "linear-gradient(160deg, #ECE6FA 0%, #C8B8EE 100%)", glow: "rgba(140,120,220,0.55)", accent: "#5A3FA0" },
  };
  return (
    <section id="events" className="relative paper-bg py-20 md:py-24">
      <AmbientGlow intensity={0.12} />
      <GoldenDustField count={18} />
      <FloralCorner pos="tl" className="w-40 md:w-56 opacity-60" />
      <FloralCorner pos="tr" className="w-40 md:w-56 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Join us for" title="The Wedding Celebrations" subtitle="Five days, five traditions — each a page from our love story." />

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-5 items-stretch">
          {wedding.events.map((e, i) => {
            const theme = themes[e.key] ?? themes.haldi;
            return (
              <motion.article
                key={e.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                whileHover={{ y: -12, rotate: i % 2 ? 0.8 : -0.8, scale: 1.03 }}
                className="group relative flex flex-col h-full"
              >
                {/* stacked paper layer */}
                <div aria-hidden className="absolute -inset-1 rounded-[20px] bg-blush/25 rotate-[1.2deg]" />
                {/* Themed glow halo */}
                <div aria-hidden className="pointer-events-none absolute -inset-3 rounded-[24px] opacity-40 group-hover:opacity-100 transition-opacity duration-500" style={{
                  background: `radial-gradient(ellipse at center, ${theme.glow}, transparent 65%)`,
                  filter: "blur(18px)",
                }} />
                <div
                  className="relative rounded-[18px] px-4 py-5 text-center overflow-hidden transition-shadow duration-500 flex flex-col h-full w-full"
                  style={{
                    background: theme.bg,
                    boxShadow: `0 1px 0 rgba(212,175,55,0.35) inset, 0 -1px 0 rgba(78,16,39,0.08) inset, 0 20px 40px -20px rgba(78,16,39,0.35), 0 0 0 1px ${theme.accent}55, 0 0 25px ${theme.glow}`,
                  }}
                >
                  {/* gold inner border */}
                  <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[12px] border border-gold/45" />
                  <div aria-hidden className="pointer-events-none absolute inset-4 rounded-[10px] border border-gold/15" />

                  {/* Hover shimmer sweep */}
                  <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" style={{
                    background: "linear-gradient(115deg, transparent 30%, rgba(255,253,248,0.55) 50%, transparent 70%)",
                  }} />

                  {/* subtle top scroll ornament */}
                  <svg viewBox="0 0 80 16" className="mx-auto h-3 w-16 text-gold" aria-hidden>
                    <path d="M4 8 Q20 -2 40 8 Q60 18 76 8" fill="none" stroke="currentColor" strokeWidth="1" />
                  </svg>

                  <h3 className="mt-2 text-xl italic embossed-text" style={{ fontFamily: "var(--font-serif)", color: theme.accent }}>{e.title}</h3>

                  <div className="relative mt-3 mx-auto h-24 w-24">
                    <img src={e.icon} alt="" aria-hidden loading="lazy" width={256} height={256} className="relative h-full w-full object-contain drop-shadow-[0_6px_10px_rgba(78,16,39,0.15)] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-3" />
                  </div>

                  <p className="mt-3 text-[10px] uppercase tracking-[0.4em] text-burgundy/80" style={{ fontFamily: "var(--font-display)" }}>{e.date.split(" · ")[0]}</p>
                  <p className="mt-1 text-2xl" style={{ fontFamily: "var(--font-serif)", color: theme.accent }}>{e.date.split(" · ")[1]?.split(" ")[1] ?? ""}</p>
                  <p className="text-[9px] uppercase tracking-[0.4em] text-burgundy/80" style={{ fontFamily: "var(--font-display)" }}>{e.date.split(" · ")[1] ?? ""}</p>

                  <div className="my-3"><SectionDivider /></div>

                  <ul className="space-y-1 text-[11px] text-burgundy/90 leading-tight" style={{ fontFamily: "var(--font-serif)" }}>
                    <li className="flex items-center justify-center gap-1.5"><Clock className="h-3 w-3 text-gold" /> {e.time}</li>
                    <li className="flex items-center justify-center gap-1.5 text-center"><MapPin className="h-3 w-3 text-gold shrink-0" /> <span className="text-balance">{e.venue}</span></li>
                  </ul>

                  <div className="mt-3">
                    <p className="text-[9px] uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Dress Code</p>
                    <p className="mt-0.5 text-xs italic text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{e.dressCode}</p>
                  </div>

                  <a href={wedding.mapUrl} className="mt-auto pt-4 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-[9px] uppercase tracking-[0.35em] text-ivory shadow-md transition-all hover:shadow-[0_10px_30px_-8px_rgba(78,16,39,0.55)]" style={{ background: "linear-gradient(to bottom right, #5A1121, #400B17)", fontFamily: "var(--font-display)" }}>
                    <MapPin className="h-3 w-3" /> View Location
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
