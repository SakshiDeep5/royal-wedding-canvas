import { Instagram } from "lucide-react";
import { Divider } from "./Ornaments";
import { wedding } from "./data";
export function Footer() {
  return (
    <footer className="relative bg-burgundy py-20 text-ivory">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <img src={wedding.couplePhoto} alt={`${wedding.brideName} and ${wedding.groomName}`} loading="lazy" width={200} height={200} className="mx-auto h-32 w-32 rounded-full object-cover border-2 border-gold shadow-[0_0_40px_rgba(212,175,55,0.4)]" />
        <p className="mt-8 text-2xl italic text-ivory/90" style={{ fontFamily: "var(--font-serif)" }}>"{wedding.quote}"</p>
        <Divider className="my-10" />
        <p className="text-xs uppercase tracking-[0.5em] text-gold" style={{ fontFamily: "var(--font-display)" }}>{wedding.hashtag}</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <a aria-label="Instagram" href="#" className="rounded-full border border-gold/50 p-3 hover:bg-gold/20 transition-colors"><Instagram className="h-5 w-5" /></a>
        </div>
        <p className="mt-10 text-sm text-ivory/60" style={{ fontFamily: "var(--font-serif)" }}>With love, {wedding.brideName} & {wedding.groomName}</p>
      </div>
    </footer>
  );
}
