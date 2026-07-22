import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { wedding } from "./data";
import paperTexture from "@/assets/paper-texture.jpg";

export function LoveStory() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(0);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth / 1.5 : scrollLeft + clientWidth / 1.5;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const newPage = Math.round(scrollLeft / (clientWidth / 1.5));
      setCurrentPage(Math.min(wedding.loveStory.length - 1, Math.max(0, newPage)));
    }
  };

  return (
    <section id="story" className="relative py-12 md:py-16 overflow-hidden bg-[#FDFBF7]">
      {/* Background Texture & Lighting */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-multiply" 
        style={{ backgroundImage: `url(${paperTexture})`, backgroundSize: "cover" }} 
      />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.7) 0%, rgba(230,220,205,0.3) 100%)"
      }} />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8 z-10 flex flex-col items-center">
        
        {/* Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center text-center"
        >
          <p className="uppercase text-[#D4AF37] tracking-[0.3em] text-[clamp(0.6rem,1.5vh,0.75rem)] font-medium mb-3" style={{ fontFamily: "var(--font-display)" }}>
            Our Journey
          </p>
          <h2 className="text-[#4A0E17] text-[clamp(2.5rem,6vh,4rem)] leading-tight mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            Love Story
          </h2>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-px bg-[#D4AF37]"></div>
            <div className="w-2 h-2 rotate-45 border border-[#D4AF37]"></div>
            <div className="w-10 h-px bg-[#D4AF37]"></div>
          </div>
          <p className="text-[#4A0E17]/80 text-sm md:text-base italic" style={{ fontFamily: "var(--font-serif)" }}>
            Every chapter of our forever.
          </p>
        </motion.div>

        {/* Timeline Carousel */}
        <div className="relative w-full mt-8 md:mt-12">
          {/* Scrolling Container */}
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar relative w-full pt-4 pb-4 md:justify-center"
          >
            {wedding.loveStory.map((item, i) => {
              const isActive = i === currentPage;
              
              return (
                <div key={i} className="relative shrink-0 w-[260px] md:w-[300px] flex flex-col items-center snap-center px-2 md:px-4">
                  
                  {/* Continuous Connecting Line */}
                  <div className="absolute top-[280px] left-0 w-full h-px bg-[#D4AF37]/30">
                    <motion.div 
                      className="h-full bg-[#D4AF37]"
                      initial={{ width: 0 }}
                      animate={{ width: currentPage >= i ? "100%" : "0%" }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>

                  {/* Node at bottom-center of photo */}
                  <div className="absolute top-[280px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-3 h-3 rounded-full bg-white border border-[#D4AF37] flex items-center justify-center">
                    <motion.div 
                      className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"
                      animate={{ scale: isActive ? 1.5 : 1, opacity: isActive ? 1 : 0.5 }}
                    />
                  </div>

                  {/* Photo Container */}
                  <div className="h-[280px] w-full flex items-end justify-center pb-4 z-10 pointer-events-none">
                    <motion.div 
                      animate={{
                        width: isActive ? 200 : 180,
                        height: isActive ? 260 : 240,
                        opacity: isActive ? 1 : 0.5,
                        boxShadow: isActive ? "0 20px 40px rgba(0,0,0,0.2)" : "0 10px 20px rgba(0,0,0,0.05)",
                        borderColor: isActive ? "rgba(212,175,55,0.8)" : "rgba(212,175,55,0.2)"
                      }}
                      className="relative bg-white p-1.5 rounded-[100px_100px_8px_8px] border overflow-hidden pointer-events-auto cursor-pointer transition-colors"
                      onClick={() => setCurrentPage(i)}
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover rounded-[100px_100px_4px_4px]"
                      />
                    </motion.div>
                  </div>

                  {/* Text Content */}
                  <div className="mt-8 flex flex-col items-center text-center px-2">
                    <p className="text-[#D4AF37] text-[10px] md:text-xs uppercase tracking-[0.2em] mb-2" style={{ fontFamily: "var(--font-display)" }}>
                      {item.date}
                    </p>
                    <h4 className="text-[#4A0E17] text-xl md:text-2xl font-serif">
                      {item.title}
                    </h4>
                    <div className="flex justify-center items-center my-3">
                      <div className="w-2.5 h-2.5 rotate-45 border border-[#D4AF37]/60"></div>
                    </div>
                    <p className="text-[#4A0E17]/70 text-xs md:text-sm italic leading-relaxed line-clamp-3" style={{ fontFamily: "var(--font-serif)" }}>
                      {item.text}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation & Pagination */}
        <div className="mt-10 flex items-center justify-center gap-6 text-[#4A0E17]">
          <button 
            onClick={() => scroll("left")}
            className="w-10 h-10 rounded-full border border-[#D4AF37] bg-white/50 backdrop-blur flex items-center justify-center hover:bg-[#D4AF37] hover:text-white transition-all shadow-sm"
          >
            <ChevronLeft size={20} strokeWidth={1.5} />
          </button>
          
          <div className="text-sm font-serif tracking-wider">
            {String(currentPage + 1).padStart(2, '0')} / {String(wedding.loveStory.length).padStart(2, '0')}
          </div>
          
          <button 
            onClick={() => scroll("right")}
            className="w-10 h-10 rounded-full border border-[#D4AF37] bg-white/50 backdrop-blur flex items-center justify-center hover:bg-[#D4AF37] hover:text-white transition-all shadow-sm"
          >
            <ChevronRight size={20} strokeWidth={1.5} />
          </button>
        </div>

      </div>
    </section>
  );
}
