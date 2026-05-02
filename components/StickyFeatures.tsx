"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "./ui/Button";

const features = [
  {
    id: "staging",
    title: "Site staging",
    description: "Spin up an isolated staging environment on a .framer.app domain. Test your changes securely before pushing them live to your custom domain.",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-xl border border-hairline p-xl flex flex-col items-center justify-center relative overflow-hidden">
        <div className="w-[300px] bg-[#1a1a1a] rounded-lg border border-hairline p-md shadow-2xl relative z-10">
          <div className="flex items-center justify-between mb-lg">
            <div className="flex bg-[#090909] p-[2px] rounded-md border border-hairline">
              <div className="bg-[#333] px-sm py-[2px] rounded-sm caption text-ink font-bold">Staging</div>
              <div className="px-sm py-[2px] rounded-sm caption text-ink-muted font-bold">Production</div>
            </div>
          </div>
          <div className="flex flex-col gap-sm">
            <div className="flex items-center gap-sm">
              <div className="w-8 h-8 rounded-full bg-accent-blue/20 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full border-2 border-accent-blue border-t-transparent animate-spin"></div>
              </div>
              <div>
                <div className="body-sm text-ink">spring-days.24466.framer.app</div>
                <div className="caption text-ink-muted">Updating...</div>
              </div>
            </div>
            <div className="bg-accent-blue text-on-primary py-xs rounded-md text-center body-sm font-bold">Updating...</div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent"></div>
      </div>
    ),
  },
  {
    id: "history",
    title: "Version history",
    description: "Every site change is saved automatically, so you can design freely without hesitation. Roll back to any version in seconds and move forward with confidence.",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-xl border border-hairline p-xl flex flex-col relative overflow-hidden">
        <div className="flex gap-lg h-full relative z-10">
          {/* Version List */}
          <div className="w-1/2 flex flex-col gap-sm">
            {[
              { id: "955g4th33", status: "Optimized", time: "1m ago", user: "Monika", active: true },
              { id: "870f8tm34", status: "Optimized", time: "2m ago", user: "Jurre" },
              { id: "19g59t4r2", status: "Optimized", time: "31m ago", user: "Joseph" },
              { id: "99g58t4d2", status: "Optimized", time: "1d ago", user: "Floris" },
              { id: "369f5h4y7", status: "Optimized", time: "2d ago", user: "Benjamin" },
            ].map((v, i) => (
              <div key={i} className={cn(
                "flex items-center justify-between p-sm rounded-lg border transition-colors",
                v.active ? "bg-accent-blue/10 border-accent-blue/30" : "bg-[#141414] border-hairline-soft"
              )}>
                <div className="flex flex-col gap-xxs">
                  <div className="flex items-center gap-xs">
                    <span className={cn("caption font-bold", v.active ? "text-accent-blue" : "text-ink-muted")}>{v.id}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-semantic-success"></div>
                  </div>
                  <span className="micro text-ink-muted">{v.time} by {v.user}</span>
                </div>
              </div>
            ))}
          </div>
          {/* Detail Panel */}
          <div className="w-1/2 bg-[#141414] rounded-lg border border-hairline p-lg flex flex-col gap-lg">
             <div className="flex justify-between items-center border-b border-hairline pb-md">
                <div className="flex flex-col">
                  <span className="caption text-ink-muted uppercase tracking-wider">Version</span>
                  <span className="body-sm text-ink font-bold">831df1915</span>
                </div>
                <div className="px-xs py-[2px] bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded caption font-bold">READY</div>
             </div>
             <div className="flex flex-col gap-sm">
                <span className="caption text-ink-muted uppercase tracking-wider">Changes</span>
                <div className="flex flex-col gap-xs">
                   <div className="flex items-center gap-xs caption text-ink">
                      <div className="w-2 h-2 bg-ink-muted rounded-sm"></div>
                      Home
                   </div>
                   <div className="flex items-center gap-xs caption text-ink">
                      <div className="w-2 h-2 bg-ink-muted rounded-sm"></div>
                      /updates
                   </div>
                </div>
             </div>
             <div className="mt-auto flex gap-sm">
                <div className="flex-grow bg-[#222] text-ink py-xs rounded-md text-center caption font-bold border border-hairline">View</div>
                <div className="flex-grow bg-accent-blue text-on-primary py-xs rounded-md text-center caption font-bold">Deploy</div>
             </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/5 to-transparent"></div>
      </div>
    ),
  },
  {
    id: "editing",
    title: "On-page editing",
    description: "Anyone in your team can update content directly on your live site with on-page editing. Click, edit, and publish instantly, all in the browser.",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-xl border border-hairline p-xl flex flex-col relative overflow-hidden">
         <div className="w-full bg-[#141414] rounded-lg border border-hairline overflow-hidden shadow-2xl relative z-10">
            <div className="bg-[#1c1c1c] p-xs flex items-center justify-between border-b border-hairline">
              <div className="flex gap-xs">
                <div className="w-2 h-2 rounded-full bg-[#ff5f56]"></div>
                <div className="w-2 h-2 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-2 h-2 rounded-full bg-[#27c93f]"></div>
              </div>
              <div className="bg-[#090909] px-xl py-[2px] rounded-md caption text-ink-muted">biograph.com</div>
              <div className="w-10"></div>
            </div>
            <div className="p-xl bg-[#090909]">
              <div className="mb-lg flex justify-between">
                <div className="caption font-bold tracking-widest text-ink">BIOGRAPH</div>
                <div className="flex gap-md caption text-ink-muted">
                  <span className="text-accent-blue border border-accent-blue/30 px-xs rounded">How it works</span>
                  <span>Memberships</span>
                  <span>Locations</span>
                </div>
              </div>
              <h1 className="display-md mb-md">Blog</h1>
              <div className="p-md border border-accent-blue rounded-md bg-accent-blue/5 relative">
                <h2 className="display-md text-ink-muted">Insights on longevity and preventive ca<span className="w-[2px] h-[30px] bg-accent-blue animate-pulse inline-block align-middle ml-1"></span></h2>
              </div>
            </div>
         </div>
         <div className="absolute inset-0 bg-gradient-to-b from-accent-blue/10 to-transparent"></div>
      </div>
    ),
  },
  {
    id: "passwords",
    title: "Passwords",
    description: "Protect your staging sites or specific pages with passwords. Share your work with clients or team members securely before going public.",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-xl border border-hairline p-xl flex flex-col items-center justify-center relative overflow-hidden">
        <div className="w-[300px] bg-[#141414] rounded-xl border border-hairline p-xl shadow-2xl relative z-10 flex flex-col gap-lg text-center">
           <div className="w-12 h-12 bg-accent-blue/10 rounded-full flex items-center justify-center mx-auto mb-sm">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-accent-blue">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
           </div>
           <h4 className="headline text-ink">Password Protected</h4>
           <div className="flex flex-col gap-sm">
              <div className="h-10 bg-[#090909] rounded-md border border-hairline flex items-center px-md gap-xxs">
                 {[1,2,3,4,5,6].map(i => <div key={i} className="w-2 h-2 rounded-full bg-ink"></div>)}
              </div>
              <Button variant="primary" className="w-full h-10">Unlock</Button>
           </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-bl from-accent-blue/5 to-transparent"></div>
      </div>
    ),
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description: "Invite your team to build together in real-time. See who's working on what, leave comments, and ship faster with multiplayer design and development.",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-xl border border-hairline p-xl flex flex-col items-center justify-center relative overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center">
           {/* Multi-cursors */}
           <motion.div 
             animate={{ x: [0, 100, -50, 0], y: [0, -50, 80, 0] }}
             transition={{ duration: 10, repeat: Infinity }}
             className="absolute top-1/4 left-1/4 z-20 flex flex-col gap-xxs"
           >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#ff5577">
                <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
              </svg>
              <span className="bg-[#ff5577] text-white px-xs py-[2px] rounded-md text-[10px] font-bold">Benjamin</span>
           </motion.div>
           <motion.div 
             animate={{ x: [0, -120, 60, 0], y: [0, 100, -40, 0] }}
             transition={{ duration: 8, repeat: Infinity }}
             className="absolute bottom-1/4 right-1/4 z-20 flex flex-col gap-xxs"
           >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#6a4cf5">
                <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
              </svg>
              <span className="bg-[#6a4cf5] text-white px-xs py-[2px] rounded-md text-[10px] font-bold">Jurre</span>
           </motion.div>
           {/* Canvas elements being "edited" */}
           <div className="w-[400px] h-[300px] bg-[#141414] rounded-lg border border-hairline relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5 grid grid-cols-6 grid-rows-6 opacity-20">
                 {Array.from({length: 36}).map((_, i) => <div key={i} className="border border-hairline-soft"></div>)}
              </div>
              <motion.div 
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-24 bg-accent-blue/20 border-2 border-accent-blue rounded-lg"
              ></motion.div>
           </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-accent-blue/5 to-transparent"></div>
      </div>
    ),
  },
];

export const StickyFeatures = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section ref={containerRef} className="max-w-[1199px] mx-auto px-xl py-[120px]">
      <div className="flex flex-col lg:flex-row gap-xxl items-start">
        {/* Left Side: Sticky Text */}
        <div className="w-full lg:w-1/3 lg:sticky lg:top-[120px] flex flex-col gap-xxl">
          <div className="flex flex-col gap-md">
            {features.map((f, i) => (
              <button
                key={f.id}
                onClick={() => {
                   const element = document.getElementById(`mockup-${f.id}`);
                   element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className={cn(
                  "feature-item text-left outline-none transition-all duration-500",
                  activeIndex === i ? "active" : "inactive hover:text-ink-muted/80"
                )}
              >
                {f.title}
              </button>
            ))}
          </div>

          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-md"
          >
             <h3 className="headline text-ink">{features[activeIndex].title} and production environments</h3>
             <p className="body-default text-ink-muted leading-relaxed">
               {features[activeIndex].description}
             </p>
             <LinkWithArrow href="#" label="Learn more" />
          </motion.div>
        </div>

        {/* Right Side: Scrolling Mockups */}
        <div className="w-full lg:w-2/3 flex flex-col gap-[200px] pb-[400px]">
          {features.map((f, i) => (
            <MockupWrapper 
              key={f.id} 
              id={`mockup-${f.id}`}
              onInView={() => setActiveIndex(i)}
            >
              {f.mockup}
            </MockupWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

const MockupWrapper = ({ children, onInView, id }: { children: React.ReactNode; onInView: () => void; id: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.6 });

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
