"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type CommunityItem = {
  id: number;
  title: string;
  category: string;
  color: string;
  textDark: boolean;
  hasButton?: boolean;
};

const row1 = [
  { id: 1, title: "Notion", category: "Plugin", color: "bg-white", textDark: true },
  { id: 2, title: "Hover Zoom", category: "Component", color: "bg-gradient-to-br from-blue-500 to-green-400", textDark: false },
  { id: 3, title: "Archer", category: "Template", color: "bg-[#F5F5F7]", textDark: true },
  { id: 4, title: "Workshop", category: "Turn ideas into components", color: "bg-[#090909]", textDark: false, hasButton: true },
  { id: 5, title: "Image Slider", category: "Component", color: "bg-[#222]", textDark: false },
  { id: 6, title: "Milo", category: "Template", color: "bg-[#DDEE00]", textDark: true },
] satisfies CommunityItem[];

const row2 = [
  { id: 7, title: "JSON Sync", category: "Plugin", color: "bg-gradient-to-tr from-blue-400 to-blue-600", textDark: false },
  { id: 8, title: "Baseform", category: "Template", color: "bg-[#111]", textDark: false },
  { id: 9, title: "Digital Rotary Radio", category: "Component", color: "bg-[#F0F0F0]", textDark: true },
  { id: 10, title: "Apex Films", category: "Template", color: "bg-[#050505]", textDark: false },
  { id: 11, title: "Flip Card", category: "Component", color: "bg-white", textDark: true },
  { id: 12, title: "Vault", category: "Plugin", color: "bg-[#1a1a1a]", textDark: false },
] satisfies CommunityItem[];

export const CommunityShowcase = () => {
  return (
    <section className="py-section bg-canvas overflow-hidden">
      <div className="max-w-[1199px] mx-auto px-xl mb-xxl flex flex-col md:flex-row md:items-end justify-between gap-xl">
        <div className="max-w-[600px]">
          <h2 className="display-xl mb-md">Launch faster with community resources</h2>
        </div>
        <div className="flex gap-sm">
          {[ "Components"].map((chip, i) => (
            <button 
              key={chip} 
              className={cn(
                "px-lg py-xs rounded-full border body-sm font-bold transition-all",
                i === 0 ? "bg-surface-2 border-hairline text-ink" : "bg-transparent border-hairline-soft text-ink-muted hover:text-ink hover:border-hairline"
              )}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-xl">
        <InfiniteSlider items={row1} direction="left" />
        <InfiniteSlider items={row2} direction="right" />
      </div>
    </section>
  );
};

const InfiniteSlider = ({ items, direction }: { items: CommunityItem[]; direction: "left" | "right" }) => {
  const doubledItems = [...items, ...items];

  return (
    <div className="flex w-full overflow-hidden">
      <motion.div
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: 60, // Very high duration for slow movement
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-xl px-md"
      >
        {doubledItems.map((item, i) => (
          <div key={i} className="flex flex-col gap-md w-[380px] shrink-0">
            <div className={cn(
              "w-full aspect-[4/3] rounded-2xl border border-hairline relative overflow-hidden flex items-center justify-center group",
              item.color
            )}>
               {item.hasButton && (
                 <div className="bg-white text-black px-xl py-xs rounded-full body-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl">
                    View Plugin
                 </div>
               )}
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500"></div>
            </div>
            <div className="flex flex-col">
              <span className="body-sm font-bold text-ink">{item.title}</span>
              <span className="caption text-ink-muted">{item.category}</span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
