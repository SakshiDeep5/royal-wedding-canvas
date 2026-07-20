import { motion } from "framer-motion";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, AmbientGlow, GoldenDustField, PeacockFeather } from "./Ornaments";
export function LoveStory() {
  return (
    <section id="story" className="relative paper-bg py-24 md:py-32">
      <AmbientGlow intensity={0.1} />
      <GoldenDustField count={14} />
      <FloralCorner pos="tl" className="w-36 md:w-48 opacity-55" />
      <FloralCorner pos="br" className="w-36 md:w-48 opacity-55" />
      <PeacockFeather className="right-4 top-24 w-16 md:w-24 opacity-40 hidden md:block" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="Our Journey" title="Love Story" subtitle="Every love story is beautiful, but ours is our favourite." />
        <div className="relative mt-20">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold to-transparent" />
          <div className="space-y-16">
            {wedding.loveStory.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className={i % 2 === 0 ? "md:text-right md:pr-16" : "md:pl-16 md:order-2"}>
                  <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>{m.date}</p>
                  <h3 className="mt-2 text-3xl md:text-4xl text-burgundy" style={{ fontFamily: "var(--font-serif)" }}>{m.title}</h3>
                  <p className="mt-3 text-burgundy/70" style={{ fontFamily: "var(--font-serif)" }}>{m.text}</p>
                </div>
                <div className={i % 2 === 0 ? "md:pl-16" : "md:pr-16 md:text-right"}>
                  <motion.div 
                    whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }} 
                    whileTap={{ scale: 0.9 }}
                    className="relative overflow-hidden rounded-2xl border-4 border-gold/40 shadow-xl cursor-pointer"
                  >
                    {/* @ts-ignore */}
                    <img src={m.image} alt={m.title} className="w-full h-48 md:h-64 object-cover" />
                  </motion.div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="h-5 w-5 rounded-full bg-gold shadow-[0_0_20px_rgba(212,175,55,0.7)]" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
