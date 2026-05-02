"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type ShowcaseCard = {
  id: number;
  color: string;
  content: string;
  textDark: boolean;
};

type ShowcaseColumnModel = {
  initialY: string;
  targetY: string;
  items: ShowcaseCard[];
};

const columns: ShowcaseColumnModel[] = [
  {
    initialY: "0%",
    targetY: "-20%",
    items: [
      { id: 1, color: "bg-[#F5F5F7]", content: "The new standard in compliance", textDark: true },
      { id: 2, color: "bg-[#1A1A1A]", content: "TOWN Tax prep that never stops working", textDark: false },
      { id: 3, color: "bg-[#F0F0F0]", content: "HiKeys—1977", textDark: true },
    ]
  },
  {
    initialY: "0%",
    targetY: "-40%",
    items: [
      { id: 4, color: "bg-gradient-to-br from-blue-500 to-purple-600", content: "Algo is a data-visualization studio", textDark: false },
      { id: 5, color: "bg-[#FF3B00]", content: "Haptic: We help ambitious teams turn bold visions", textDark: false },
      { id: 6, color: "bg-[#DDEE00]", content: "Datalands", textDark: true },
    ]
  },
  {
    initialY: "0%",
    targetY: "-15%",
    items: [
      { id: 7, color: "bg-black", content: "OH, ELLE", textDark: false },
      { id: 8, color: "bg-[#222]", content: "Build with the best AI answer engine", textDark: false },
      { id: 9, color: "bg-[#090909]", content: "Custom UI Design", textDark: false },
    ]
  },
  {
    initialY: "0%",
    targetY: "-30%",
    items: [
      { id: 10, color: "bg-surface-1", content: "The fastest, ultra-realistic voice AI platform", textDark: false },
      { id: 11, color: "bg-white", content: "A personal AI assistant", textDark: true },
      { id: 12, color: "bg-[#111]", content: "One travel app for all your adventures", textDark: false },
    ]
  },
  {
    initialY: "0%",
    targetY: "-50%",
    items: [
      { id: 13, color: "bg-[#111]", content: "Creating memorable brand experiences", textDark: false },
      { id: 14, color: "bg-[#0099FF]", content: "NOVEL READING RETREATS", textDark: false },
      { id: 15, color: "bg-[#E6FF00]", content: "PAGE BREAK IS A NEW WEEKEND RETREAT", textDark: true },
    ]
  }
];

export const ScrollingShowcase = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={targetRef} className="relative h-[150vh] bg-canvas overflow-hidden py-section">
      <div className="absolute inset-0 flex gap-md px-md">
        {columns.map((column, i) => (
          <ShowcaseColumn 
            key={i} 
            items={column.items} 
            progress={scrollYProgress} 
            targetY={column.targetY}
          />
        ))}
      </div>
      {/* Overlay gradient to fade out at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-canvas to-transparent z-20 pointer-events-none"></div>
      
      {/* Partner Logos */}
      <div className="absolute bottom-xl left-1/2 -translate-x-1/2 z-30 w-full max-w-[1199px] px-xl">
        <div className="flex flex-wrap justify-center items-center gap-x-xxl gap-y-xl opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
           {["Dribbble", "ElevenLabs", "Zapier", "Perplexity", "Cal.com", "mixpanel", "miro", "DOORDASH"].map(logo => (
             <span key={logo} className="body-md font-bold text-ink whitespace-nowrap">{logo}</span>
           ))}
        </div>
      </div>
    </section>
  );
};

const ShowcaseColumn = ({
  items,
  progress,
  targetY,
}: {
  items: ShowcaseCard[];
  progress: Parameters<typeof useTransform>[0];
  targetY: string;
}) => {
  const y = useTransform(progress, [0, 1], ["0%", targetY]);

  return (
    <motion.div style={{ y }} className="flex-1 flex flex-col gap-md">
      {items.map((item) => (
        <div 
          key={item.id} 
          className={cn(
            "w-full aspect-[4/5] rounded-2xl p-xl flex flex-col justify-end border border-hairline relative overflow-hidden group transition-transform duration-500 hover:scale-[1.02]",
            item.color
          )}
        >
          <span className={cn(
            "display-md text-left leading-[1.1] relative z-10",
            item.textDark ? "text-black" : "text-white"
          )}>
            {item.content}
          </span>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
        </div>
      ))}
    </motion.div>
  );
};
