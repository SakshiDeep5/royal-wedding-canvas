import { motion } from "framer-motion";
import { Divider } from "./Ornaments";

export function SectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string; }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}
          className="mb-4 text-xs uppercase tracking-[0.4em] text-gold"
          style={{ fontFamily: "var(--font-display)" }}
        >{eyebrow}</motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-normal text-burgundy"
        style={{ fontFamily: "var(--font-serif)" }}
      >{title}</motion.h2>
      <Divider className="mt-6" />
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg text-burgundy/70"
          style={{ fontFamily: "var(--font-serif)" }}
        >{subtitle}</motion.p>
      )}
    </div>
  );
}
