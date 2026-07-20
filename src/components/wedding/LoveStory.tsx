import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionTitle } from "./SectionTitle";
import { wedding } from "./data";
import { FloralCorner, AmbientGlow, GoldenDustField, PeacockFeather, SectionDivider } from "./Ornaments";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function LoveStory() {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = wedding.loveStory.length;

  const next = () => setCurrentPage((p) => Math.min(totalPages - 1, p + 1));
  const prev = () => setCurrentPage((p) => Math.max(0, p - 1));

  return (
    <section id="story" className="relative paper-bg py-24 md:py-32">
      <AmbientGlow intensity={0.1} />
      <GoldenDustField count={14} />
      <FloralCorner pos="tl" className="w-36 md:w-48 opacity-55" />
      <FloralCorner pos="br" className="w-36 md:w-48 opacity-55" />
      <PeacockFeather className="absolute right-4 top-24 w-16 md:w-24 opacity-40 hidden md:block" />

      <div className="mx-auto max-w-6xl px-6">
        <SectionTitle eyebrow="Our Journey" title="Love Story" subtitle="Every love story is beautiful, but ours is our favourite." />
        
        <div className="relative mt-16 mx-auto max-w-4xl perspective-[2000px]">
          {/* Scrapbook Background */}
          <div className="relative w-full aspect-[3/4] md:aspect-[16/10] bg-[#F5EAD6] rounded-xl shadow-2xl overflow-hidden" style={{ boxShadow: "inset 0 0 50px rgba(100,50,0,0.1), 0 20px 50px -10px rgba(0,0,0,0.3)" }}>
            
            {/* Book Spine */}
            <div className="absolute left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#dcbca0] to-transparent opacity-50 z-20 hidden md:block" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#b89578] opacity-50 z-20 hidden md:block" />
            <div className="absolute left-0 top-1/2 bottom-0 w-full h-[2px] -translate-y-1/2 bg-[#b89578] opacity-50 z-20 md:hidden" />

            <AnimatePresence mode="wait">
              <motion.div 
                key={currentPage}
                initial={{ opacity: 0, rotateY: 15 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -15 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="absolute inset-0 flex flex-col md:flex-row p-4 md:p-8"
              >
                {/* Left Page (Image) */}
                <div className="flex-1 flex flex-col items-center justify-center p-4 md:border-r border-dashed border-[#b89578] md:pr-8 border-b md:border-b-0 pb-8 md:pb-4">
                  <div className="relative rotate-[-2deg] bg-white p-3 pb-8 md:p-4 md:pb-12 shadow-xl border border-gray-200">
                     {/* @ts-ignore */}
                    <img src={wedding.loveStory[currentPage].image} alt={wedding.loveStory[currentPage].title} className="w-full max-h-[30vh] md:max-h-[50vh] object-cover" />
                    <div className="absolute bottom-2 md:bottom-4 left-0 w-full text-center">
                      <p className="text-[10px] md:text-sm text-gray-500 italic" style={{ fontFamily: "var(--font-serif)" }}>{wedding.loveStory[currentPage].date}</p>
                    </div>
                  </div>
                  {/* Wax Seal decorative */}
                  <div className="absolute top-4 left-4 md:top-8 md:left-8 w-10 h-10 rounded-full bg-red-800 shadow-md flex items-center justify-center opacity-80 rotate-12">
                     <span className="text-gold text-xs" style={{ fontFamily: "var(--font-display)" }}>{wedding.groomInitial}</span>
                  </div>
                </div>

                {/* Right Page (Text) */}
                <div className="flex-1 flex flex-col justify-center p-4 md:pl-10 relative pt-8 md:pt-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-gold" style={{ fontFamily: "var(--font-display)" }}>Chapter {currentPage + 1}</p>
                  <h3 className="mt-4 text-3xl md:text-4xl text-burgundy italic" style={{ fontFamily: "var(--font-serif)" }}>{wedding.loveStory[currentPage].title}</h3>
                  <div className="mt-4 w-12 h-px bg-gold" />
                  <p className="mt-6 text-burgundy/80 text-lg md:text-xl leading-relaxed" style={{ fontFamily: "var(--font-serif)" }}>{wedding.loveStory[currentPage].text}</p>
                  
                  {/* Timeline dot connecting pages visually */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.7)] hidden md:block -ml-5" />
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12">
            <button onClick={prev} disabled={currentPage === 0} className="p-2 md:p-3 rounded-full bg-white/80 shadow-lg text-burgundy hover:bg-gold hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-white/80 disabled:hover:text-burgundy">
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12">
            <button onClick={next} disabled={currentPage === totalPages - 1} className="p-2 md:p-3 rounded-full bg-white/80 shadow-lg text-burgundy hover:bg-gold hover:text-white transition-colors disabled:opacity-30 disabled:hover:bg-white/80 disabled:hover:text-burgundy">
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Pagination Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {wedding.loveStory.map((_, i) => (
              <button key={i} onClick={() => setCurrentPage(i)} className={`w-2 h-2 rounded-full transition-all ${i === currentPage ? "bg-gold w-6" : "bg-gold/30"}`} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
