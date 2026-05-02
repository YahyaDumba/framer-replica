"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "./ui/Button";
import Link from "next/link";

interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  layout: "sticky" | "full";
  mockup: React.ReactNode;
}

interface ShowcaseSectionProps {
  items: ShowcaseItem[];
}

export const ShowcaseSection = ({ items }: ShowcaseSectionProps) => {
  return (
    <div className="flex flex-col">
      {items.map((item, index) => (
        <React.Fragment key={item.id}>
          {item.layout === "sticky" ? (
            <StickyLayout item={item} />
          ) : (
            <FullWidthLayout item={item} />
          )}
          {/* Spacer between sections */}
          <div className="h-[120px]" />
        </React.Fragment>
      ))}
    </div>
  );
};

const StickyLayout = ({ item }: { item: ShowcaseItem }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4 });

  return (
    <section ref={ref} className="max-w-[1199px] mx-auto px-xl py-section">
      <div className="flex flex-col lg:flex-row gap-xxl items-center">
        <div className="w-full lg:w-1/3 flex flex-col gap-md">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="feature-item active"
          >
            {item.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="body-default text-ink-muted leading-relaxed"
          >
            {item.description}
          </motion.p>
        </div>
        <div className="w-full lg:w-2/3 aspect-[4/3]">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="w-full h-full"
          >
            {item.mockup}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FullWidthLayout = ({ item }: { item: ShowcaseItem }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2 });

  return (
    <section ref={ref} className="w-full px-xl py-section bg-[#050505]">
      <div className="max-w-[1199px] mx-auto flex flex-col gap-xxl items-center text-center">
        <div className="max-w-[800px] flex flex-col gap-md">
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             animate={isInView ? { opacity: 1, y: 0 } : {}}
             className="display-xl"
           >
             {item.title}
           </motion.h2>
           <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={isInView ? { opacity: 1, y: 0 } : {}}
             transition={{ delay: 0.1 }}
             className="body-lg text-ink-muted"
           >
             {item.description}
           </motion.p>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="w-full aspect-[16/9] shadow-2xl"
        >
          {item.mockup}
        </motion.div>
      </div>
    </section>
  );
};
