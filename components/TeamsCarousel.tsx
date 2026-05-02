"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const teams = [
  {
    id: "perplexity",
    name: "Perplexity",
    quote: "Framer gives us everything we need to move fast. We don’t wait on dev. We don’t compromise on design.",
    author: "Henry Modisett",
    title: "Head of Design at Perplexity",
    color: "bg-[#050505]",
    image: (
      <div className="w-full h-full bg-[#1c1410] flex items-center justify-center p-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-[#ff3b00]/20 to-transparent"></div>
        <div className="w-full aspect-video bg-[#0d0d0d] rounded-xl border border-white/10 shadow-2xl z-10 overflow-hidden">
           <div className="p-md border-b border-white/5 flex gap-sm items-center">
              <div className="w-2 h-2 rounded-full bg-[#ff5f56]"></div>
              <div className="w-2 h-2 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-2 h-2 rounded-full bg-[#27c93f]"></div>
              <div className="bg-white/5 px-xl py-0.5 rounded text-[10px] text-white/40 ml-md">perplexity.ai</div>
           </div>
           <div className="p-xl">
              <div className="h-4 w-1/3 bg-white/10 rounded mb-lg"></div>
              <div className="grid grid-cols-2 gap-md">
                 <div className="h-32 bg-white/5 rounded-lg"></div>
                 <div className="h-32 bg-white/5 rounded-lg"></div>
              </div>
           </div>
        </div>
      </div>
    )
  },
  {
    id: "flora",
    name: "Flora",
    quote: "At FLORA, we care about flow—how ideas move from imagination to interface. Framer gets that. It gives us the freedom to explore, and the power to execute.",
    author: "Ethan Proia",
    title: "Head of Design at FLORA",
    color: "bg-[#050505]",
    image: (
      <div className="w-full h-full bg-[#2a2a2a] flex items-center justify-center p-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-gradient-to-tr from-[#22c55e]/10 to-transparent"></div>
        <div className="w-full aspect-video bg-black rounded-xl border border-white/10 shadow-2xl z-10 overflow-hidden flex flex-col">
           <div className="h-10 bg-[#111] border-b border-white/5 flex items-center px-md justify-between">
              <div className="flex gap-xs">
                 <div className="w-2 h-2 rounded-full bg-[#ff5f56]"></div>
                 <div className="w-2 h-2 rounded-full bg-[#ffbd2e]"></div>
                 <div className="w-2 h-2 rounded-full bg-[#27c93f]"></div>
              </div>
              <div className="bg-[#050505] px-xl py-0.5 rounded text-[10px] text-white/40">flora.com</div>
              <div className="w-8"></div>
           </div>
           <div className="flex-grow flex items-center justify-center p-xl">
              <div className="text-center">
                 <div className="text-3xl font-bold mb-md">Your creative environment.</div>
                 <div className="bg-semantic-success/20 text-semantic-success border border-semantic-success/30 px-md py-1 rounded-full text-xs inline-block">Get started</div>
              </div>
           </div>
        </div>
      </div>
    )
  },
  {
    id: "biograph",
    name: "Biograph",
    quote: "Framer has been a game-changer for our team. The ability to prototype and publish in the same tool is unmatched.",
    author: "Joost Damhuis",
    title: "Lead Designer at Biograph",
    color: "bg-[#050505]",
    image: (
      <div className="w-full h-full bg-[#111] flex items-center justify-center p-xl relative overflow-hidden">
        <div className="w-full aspect-video bg-[#090909] rounded-xl border border-white/10 shadow-2xl z-10 overflow-hidden">
           <div className="p-xl flex flex-col gap-lg">
              <div className="text-4xl font-bold tracking-tighter">BIOGRAPH</div>
              <div className="h-40 bg-accent-blue/10 border border-accent-blue/20 rounded-lg flex items-center justify-center">
                 <span className="text-accent-blue font-bold">Interactive Module</span>
              </div>
           </div>
        </div>
      </div>
    )
  }
];

export const TeamsCarousel = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % teams.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + teams.length) % teams.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <section className="py-section px-xl max-w-[1199px] mx-auto overflow-hidden">
      <h2 className="display-xl mb-xxl">Powering ambitious teams worldwide</h2>
      
      <div className="relative h-[600px] w-full">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="absolute inset-0 w-full h-full flex flex-col lg:flex-row bg-[#0d0d0d] rounded-[40px] border border-hairline overflow-hidden shadow-2xl"
          >
            {/* Left Content */}
            <div className="w-full lg:w-1/2 p-[60px] flex flex-col justify-between">
              <div className="flex flex-col gap-lg">
                {/* Team Logo Placeholder */}
                <div className="w-12 h-12 flex items-center justify-center">
                   <svg width="32" height="32" viewBox="0 0 24 24" fill="white" className="opacity-80">
                     <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                   </svg>
                </div>
                
                <p className="text-[32px] font-medium leading-[1.2] tracking-tight text-ink">
                  “{teams[index].quote}”
                </p>
              </div>

              <div className="flex justify-between items-end mt-xl">
                <div className="flex items-center gap-md">
                   <div className="w-12 h-12 rounded-full bg-surface-2 border border-hairline overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent"></div>
                   </div>
                   <div className="flex flex-col">
                      <span className="body-sm font-bold text-ink">{teams[index].author}</span>
                      <span className="caption text-ink-muted">{teams[index].title}</span>
                   </div>
                </div>
                <Link href="#" className="body-sm font-bold text-ink hover:text-ink/80 transition-colors flex items-center gap-xs">
                   Read more <span className="text-lg">›</span>
                </Link>
              </div>
            </div>

            {/* Right Media */}
            <div className="w-full lg:w-1/2 h-full">
              {teams[index].image}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Indicators */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-xl gap-xl">
         <div className="flex items-center gap-xl">
            {teams.map((team, i) => (
              <button
                key={team.id}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={cn(
                  "caption font-bold transition-all duration-300",
                  index === i ? "text-ink scale-110" : "text-ink-muted hover:text-ink/60"
                )}
              >
                {team.name}
              </button>
            ))}
         </div>

         {/* Arrow Buttons */}
         <div className="flex gap-sm">
            <button 
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-surface-1 border border-hairline flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-2 transition-all"
            >
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button 
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-surface-1 border border-hairline flex items-center justify-center text-ink-muted hover:text-ink hover:bg-surface-2 transition-all"
            >
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
         </div>
      </div>
    </section>
  );
};

const Link = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) => (
  <a href={href} className={className}>{children}</a>
);
