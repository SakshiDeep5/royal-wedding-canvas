import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
const links = [
  { id: "hero", label: "Home" }, { id: "save-the-date", label: "Save Date" }, { id: "story", label: "Story" }, { id: "events", label: "Events" },
  { id: "families", label: "Family" }, { id: "gallery", label: "Gallery" }, { id: "countdown", label: "Countdown" },
  { id: "rsvp", label: "RSVP" }, { id: "contact", label: "Contact" },
];
export function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 200], ["rgba(255,253,248,0)", "rgba(255,253,248,0.85)"]);
  const border = useTransform(scrollY, [0, 200], ["rgba(212,175,55,0)", "rgba(212,175,55,0.3)"]);
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return (
    <motion.header style={{ backgroundColor: bg, borderColor: border }} className="fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <button onClick={() => scrollTo("hero")} className="text-lg tracking-[0.4em] uppercase text-burgundy" style={{ fontFamily: "var(--font-display)" }}>B <span className="text-gold">&</span> G</button>
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)} className="text-xs uppercase tracking-[0.3em] text-burgundy/80 hover:text-gold transition-colors" style={{ fontFamily: "var(--font-display)" }}>{l.label}</button>
          ))}
        </nav>
        <button className="md:hidden text-burgundy" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-gold/20 bg-ivory/95 backdrop-blur px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <button key={l.id} onClick={() => scrollTo(l.id)} className="text-left text-sm uppercase tracking-[0.3em] text-burgundy/80" style={{ fontFamily: "var(--font-display)" }}>{l.label}</button>
          ))}
        </div>
      )}
    </motion.header>
  );
}
