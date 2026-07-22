import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const seed = [
  { name: "Aunt Priya & Uncle Ravi", msg: "Wishing you both a lifetime of endless joy, love, and laughter. God bless!" },
  { name: "Rahul Sharma", msg: "So happy for you two! Can't wait to dance at the Sangeet. Best wishes to the most wonderful couple I know." },
  { name: "The Kapoor Family", msg: "May your journey together be as beautiful and magical as this wedding. May every sunrise bring you closer, and every sunset find you grateful for another day of love. Our warmest blessings on this new chapter." },
  { name: "Sneha & Amit", msg: "To a lifetime of beautiful moments and memories. Congratulations!" },
  { name: "Grandma", msg: "My heartfelt blessings to my dear grandchildren. May you always find happiness in each other, in every season, in every silence, in every song. You carry my heart with you always." },
];

const READ_MORE_LIMIT = 110;

export function Blessings() {
  const [list, setList] = useState(seed);
  const [msg, setMsg] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msg.trim()) return;
    setList([{ name: "A Guest", msg: msg.trim() }, ...list]);
    setMsg("");
  };

  const scroll = (dir: 1 | -1) => {
    if (!trackRef.current) return;
    const w = trackRef.current.clientWidth;
    trackRef.current.scrollBy({ left: dir * Math.min(340, w * 0.8), behavior: "smooth" });
  };

  return (
    <section id="blessings" className="relative overflow-hidden bg-ivory py-20 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-25 mandala-bg" />
      <div className="relative mx-auto max-w-4xl px-6">
        <SectionTitle eyebrow="Shower Us With" title="Blessings" subtitle="Leave your wishes and blessings for the couple." />

        {/* Form card with glowing gold border */}
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 mx-auto max-w-xl rounded-3xl gold-glow bg-white/70 backdrop-blur p-8 border border-gold/50"
        >
          <div aria-hidden className="pointer-events-none absolute -inset-2 rounded-[28px]" style={{ background: "radial-gradient(ellipse, rgba(212,175,55,0.35), transparent 70%)", filter: "blur(18px)" }} />
          <div aria-hidden className="pointer-events-none absolute inset-2 rounded-2xl border border-gold/25" />
          <div className="relative space-y-4">
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Write your blessing…"
              aria-label="Your blessing"
              rows={3}
              maxLength={500}
              className="w-full rounded-2xl border border-gold/30 bg-ivory px-6 py-3 text-burgundy outline-none focus:border-gold resize-none transition-colors"
              style={{ fontFamily: "var(--font-serif)" }}
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full rounded-full bg-gradient-to-br from-maroon to-burgundy px-8 py-3 text-sm uppercase tracking-[0.3em] text-ivory shadow-md hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.7)] transition-shadow"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Send Blessing
            </motion.button>
          </div>
        </motion.form>
      </div>

      {/* Carousel */}
      <div className="relative mt-16 mx-auto max-w-6xl px-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ivory to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ivory to-transparent" />

        <button
          onClick={() => scroll(-1)}
          aria-label="Previous blessings"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 border border-gold/40 flex items-center justify-center text-burgundy hover:bg-gold hover:text-white transition-colors shadow-md"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => scroll(1)}
          aria-label="Next blessings"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 border border-gold/40 flex items-center justify-center text-burgundy hover:bg-gold hover:text-white transition-colors shadow-md"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar py-6 px-10 items-stretch"
        >
          {list.map((b, i) => {
            const isLong = b.msg.length > READ_MORE_LIMIT;
            const preview = isLong ? b.msg.slice(0, READ_MORE_LIMIT).trimEnd() + "…" : b.msg;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -6 }}
                className="relative w-72 md:w-80 shrink-0 snap-center rounded-2xl border border-gold/60 bg-white p-6 gold-glow flex flex-col h-[280px] md:h-[300px]"
              >
                <div aria-hidden className="pointer-events-none absolute inset-2 rounded-xl border border-gold/20" />
                <p className="italic text-burgundy leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>
                  "{preview}"
                </p>
                {isLong && (
                  <button
                    onClick={() => setExpanded(i)}
                    className="mt-3 text-xs uppercase tracking-[0.3em] text-gold hover:text-maroon transition-colors text-left"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Read more →
                  </button>
                )}
                <p className="mt-auto pt-4 text-xs uppercase tracking-[0.3em] text-gold" style={{ fontFamily: "var(--font-display)" }}>— {b.name}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Read-more modal */}
      <AnimatePresence>
        {expanded !== null && list[expanded] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-burgundy/70 backdrop-blur-md"
            onClick={() => setExpanded(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-ivory p-10 border border-gold/50 gold-glow"
            >
              <button
                onClick={() => setExpanded(null)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-2 hover:bg-beige transition-colors"
              >
                <X className="h-5 w-5 text-burgundy" />
              </button>
              <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>A Blessing</p>
              <p className="mt-4 text-lg italic text-burgundy leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>
                "{list[expanded].msg}"
              </p>
              <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold" style={{ fontFamily: "var(--font-display)" }}>— {list[expanded].name}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
