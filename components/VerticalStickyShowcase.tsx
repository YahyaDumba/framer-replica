"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  mockup: React.ReactNode;
}

interface VerticalStickyShowcaseProps {
  items: ShowcaseItem[];
  title?: string;
}

export const VerticalStickyShowcase = ({ items, title }: VerticalStickyShowcaseProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [yOffset, setYOffset] = useState(0);

  const safeItems = useMemo(() => items ?? [], [items]);

  useLayoutEffect(() => {
    const el = itemRefs.current[activeIndex];
    if (!el) return;
    setYOffset(-el.offsetTop);
  }, [activeIndex, safeItems.length]);

  return (
    <section className="max-w-[1199px] mx-auto px-xl py-[120px]">
      {title && <h2 className="display-xl mb-xxl">{title}</h2>}
      
      <div className="flex flex-col lg:flex-row gap-xxl items-start relative">
        {/* Left Side: Sticky Container */}
        <div className="w-full lg:w-1/2 lg:sticky lg:top-[160px] self-start h-[calc(100vh-200px)] flex flex-col justify-between py-md">
          <div ref={listRef} className="relative overflow-hidden h-[320px]">
            <motion.div 
              animate={{ y: yOffset }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="flex flex-col"
            >
              {safeItems.map((item, i) => (
                <button
                  key={item.id}
                  ref={(node) => {
                    itemRefs.current[i] = node;
                  }}
                  onClick={() => {
                     const element = document.getElementById(`work-mockup-${item.id}`);
                     element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={cn(
                    // Avoid unintended wrapping (which breaks fixed-step scrolling and visually "merges" lines).
                    "feature-item text-left outline-none transition-all duration-500 h-[64px] flex items-center whitespace-nowrap leading-[1.05]",
                    activeIndex === i ? "active" : "inactive hover:text-ink-muted/80"
                  )}
                >
                  {item.title}
                </button>
              ))}
            </motion.div>
          </div>

          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-md mt-auto"
          >
             <p className="body-default text-ink-muted leading-relaxed">
               {safeItems[activeIndex]?.description}
             </p>
             <LinkWithArrow href="#" label="Learn more" />
          </motion.div>
        </div>

        {/* Right Side: Scrolling Mockups */}
        <div className="w-full lg:w-2/3 flex flex-col gap-[300px] pb-[800px]">
          {safeItems.map((item, i) => (
            <MockupWrapper 
              key={item.id} 
              id={`work-mockup-${item.id}`}
              onInView={() => setActiveIndex(i)}
            >
              {item.mockup}
            </MockupWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

const MockupWrapper = ({ children, onInView, id }: { children: React.ReactNode; onInView: () => void; id: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      onInView();
    }
  }, [isInView, onInView]);

  return (
    <div id={id} ref={ref} className="w-full aspect-[4/3]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

const LinkWithArrow = ({ href, label }: { href: string; label: string }) => (
  <Link href={href} className="group flex items-center gap-xs body-sm font-bold text-ink hover:text-ink transition-colors">
    {label}
    <svg 
      width="14" height="14" viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="3" 
      className="group-hover:translate-x-1 transition-transform"
    >
      <path d="M5 12h14M12 5l7 7-7 7"/>
    </svg>
  </Link>
);
