"use client";

import React, { useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { VerticalStickyShowcase } from "@/components/VerticalStickyShowcase";
import { FAQ } from "@/components/FAQ";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const designShowcaseItems = [
  {
    id: "stacks-grids",
    title: "Stacks and Grids",
    description: "Build layouts that adapt to content and container size, with full control over spacing and alignment.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden p-xl flex flex-col gap-lg">
         <div className="flex-grow bg-[#111] rounded-xl border-2 border-accent-blue/30 border-dashed p-lg flex flex-col gap-md">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-surface-1 rounded-lg border border-hairline p-md flex items-center gap-md">
                 <div className="w-16 h-12 bg-white/10 rounded-md"></div>
                 <div className="flex-grow flex flex-col gap-2">
                    <div className="h-3 w-1/3 bg-white/20 rounded"></div>
                    <div className="h-2 w-1/4 bg-white/10 rounded"></div>
                 </div>
                 <div className="caption text-ink-muted">202{6-i}</div>
              </div>
            ))}
         </div>
      </div>
    )
  },
  {
    id: "components",
    title: "Components",
    description: "Create reusable elements with variables and variants. Build once, use everywhere, and update instantly.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden p-xxl flex flex-col items-center justify-center gap-xl">
         <div className="flex gap-lg">
            <div className="bg-accent-blue px-xl py-md rounded-full font-bold shadow-lg shadow-accent-blue/20">Primary</div>
            <div className="bg-white/10 px-xl py-md rounded-full font-bold border border-white/10">Secondary</div>
         </div>
         <div className="w-[300px] bg-[#141414] rounded-xl border border-hairline p-md flex flex-col gap-sm">
            <div className="caption text-ink-muted mb-xs">Variants</div>
            <div className="flex justify-between items-center p-sm bg-accent-blue/10 border border-accent-blue/20 rounded-md">
               <span className="caption text-ink">Hover</span>
               <div className="w-8 h-4 bg-accent-blue rounded-full"></div>
            </div>
            <div className="flex justify-between items-center p-sm bg-white/5 border border-white/10 rounded-md">
               <span className="caption text-ink-muted">Pressed</span>
               <div className="w-8 h-4 bg-white/10 rounded-full"></div>
            </div>
         </div>
      </div>
    )
  },
  {
    id: "command-bar",
    title: "Command Bar",
    description: "Navigate, run plugins, insert components, and keep moving fast with the superpower of ⌘ + K.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden flex flex-col items-center justify-center p-xxl">
         <div className="w-[400px] bg-[#1c1c1c] rounded-xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="p-md border-b border-white/5 flex items-center gap-md">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-muted"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
               <span className="body-default text-ink">Insert...</span>
            </div>
            <div className="p-xxs flex flex-col">
               {["Navigation", "Hero Section", "Features", "Footer"].map((item, i) => (
                 <div key={i} className={cn("p-md rounded-lg flex justify-between items-center", i === 0 ? "bg-accent-blue" : "hover:bg-white/5")}>
                    <span className="caption font-bold">{item}</span>
                    <span className="micro opacity-50">Section</span>
                 </div>
               ))}
            </div>
         </div>
      </div>
    )
  },
  {
    id: "layout-templates",
    title: "Layout Templates",
    description: "Start with professionally designed templates for pages, sections, and interactive components.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden p-xl grid grid-cols-2 gap-lg">
         {[1, 2, 3, 4].map((i) => (
           <div key={i} className="bg-surface-1 rounded-xl border border-hairline overflow-hidden flex flex-col group cursor-pointer">
              <div className="flex-grow bg-white/5 group-hover:bg-white/10 transition-colors"></div>
              <div className="p-md border-t border-hairline">
                 <div className="h-3 w-2/3 bg-white/20 rounded"></div>
              </div>
           </div>
         ))}
      </div>
    )
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description: "Work together in real-time. See where others are designing and keep everyone in sync.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden relative flex items-center justify-center">
         <div className="w-64 h-64 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center">
            <div className="w-32 h-32 border-4 border-accent-blue rounded-xl relative">
               <div className="absolute -top-4 -right-4 flex flex-col items-start gap-1">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#ff5577"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/></svg>
                  <span className="bg-[#ff5577] text-white px-sm py-xs rounded-md caption font-bold">Yahya</span>
               </div>
               <div className="absolute -bottom-8 -left-8 flex flex-col items-start gap-1">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#0099ff"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/></svg>
                  <span className="bg-accent-blue text-white px-sm py-xs rounded-md caption font-bold">Benjamin</span>
               </div>
            </div>
         </div>
      </div>
    )
  },
  {
    id: "ai-layouts",
    title: "AI Layouts",
    description: "Describe what you want to build and let AI generate a fully responsive layout for you instantly.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden flex flex-col">
         <div className="p-xl flex-grow flex flex-col gap-lg">
            <div className="bg-surface-1 p-lg rounded-2xl border border-hairline-soft">
               <div className="flex items-center gap-md mb-md">
                  <div className="w-8 h-8 bg-gradient-violet rounded-lg flex items-center justify-center">
                     <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
                  </div>
                  <span className="caption font-bold">Framer AI</span>
               </div>
               <div className="h-4 w-full bg-white/5 rounded mb-sm"></div>
               <div className="h-4 w-2/3 bg-white/5 rounded"></div>
            </div>
            <div className="grid grid-cols-2 gap-md flex-grow">
               <div className="bg-surface-1 rounded-xl border border-hairline p-md animate-pulse">
                  <div className="h-full w-full bg-white/5 rounded-lg"></div>
               </div>
               <div className="bg-surface-1 rounded-xl border border-hairline p-md animate-pulse delay-75">
                  <div className="h-full w-full bg-white/5 rounded-lg"></div>
               </div>
            </div>
         </div>
      </div>
    )
  },
  {
    id: "ai-components",
    title: "AI Components",
    description: "Generate complex components like navigation bars, hero sections, and testimonials with simple text prompts.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden p-xxl flex flex-col items-center justify-center gap-xl">
         <div className="w-full max-w-[400px] bg-gradient-violet/10 border border-gradient-violet/30 p-lg rounded-2xl">
            <div className="flex justify-between items-center mb-md">
               <span className="caption text-gradient-magenta font-bold">AI Component</span>
               <div className="flex gap-xs">
                  <div className="w-2 h-2 rounded-full bg-gradient-magenta"></div>
                  <div className="w-2 h-2 rounded-full bg-gradient-magenta/30"></div>
               </div>
            </div>
            <div className="flex flex-col gap-sm">
               <div className="h-10 bg-white/10 rounded-lg"></div>
               <div className="h-32 bg-white/5 rounded-lg"></div>
            </div>
         </div>
      </div>
    )
  },
  {
    id: "desktop-app",
    title: "Desktop App",
    description: "Get the full Framer experience on your Mac or Windows. Fast, focused, and always ready to design.",
    layout: "sticky",
    mockup: (
      <div className="w-full h-full bg-[#0a0a0a] rounded-2xl border border-hairline overflow-hidden flex flex-col">
         <div className="h-10 bg-[#1c1c1c] border-b border-hairline flex items-center px-md">
            <div className="flex gap-xs">
               <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
            </div>
         </div>
         <div className="flex-grow flex items-center justify-center p-xxl">
            <div className="w-48 h-48 bg-gradient-to-br from-[#141414] to-[#090909] rounded-[40px] border border-hairline shadow-2xl flex items-center justify-center relative overflow-hidden">
               <svg width="80" height="120" viewBox="0 0 20 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 0H20V10H10L0 0Z" fill="white"/>
                  <path d="M0 10H20V20L10 30V20L0 10Z" fill="white"/>
                  <path d="M0 20H10V30L0 20Z" fill="white"/>
               </svg>
               <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent"></div>
            </div>
         </div>
      </div>
    )
  }
];

export default function DesignPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [detailsIndex, setDetailsIndex] = React.useState(0);
  
  const detailsCards = [
    {
      title: "Vector Sets",
      description: "Draw, edit, and manage complete vector sets. Perfect for icons.",
      content: (
        <div className="w-[240px] bg-[#141414] rounded-xl border border-hairline p-md shadow-2xl">
           <div className="flex justify-between items-center mb-md border-b border-hairline pb-sm">
              <span className="micro text-ink-muted">Framer Icon Set</span>
              <span className="micro text-ink-muted">×</span>
           </div>
           <div className="grid grid-cols-3 gap-sm">
              {Array.from({length: 9}).map((_, idx) => (
                <div key={idx} className="aspect-square bg-surface-2 rounded-lg border border-hairline-soft flex items-center justify-center">
                   <div className={cn("w-4 h-4 border-2 rounded-sm", idx === 4 ? "border-accent-blue" : "border-ink-muted")}></div>
                </div>
              ))}
           </div>
        </div>
      )
    },
    {
      title: "Animations",
      description: "Bring designs to life with smooth effects. No external tools required.",
      content: (
        <div className="flex flex-col items-center gap-xl">
          <div className="flex -space-x-12">
             {[1, 2, 3, 4].map((idx) => (
               <motion.div 
                 key={idx}
                 animate={{ 
                   y: [0, -10 * idx, 0],
                   rotate: [0, 5 * idx, 0]
                 }}
                 transition={{ duration: 4, delay: idx * 0.2, repeat: Infinity }}
                 className="w-32 h-48 bg-gradient-violet rounded-xl border border-white/20 shadow-2xl relative"
                 style={{ zIndex: 5 - idx }}
               ></motion.div>
             ))}
          </div>
          <div className="w-[200px] bg-[#1c1c1c] rounded-lg border border-hairline p-sm">
             <div className="flex justify-between items-center mb-xs">
                <span className="micro text-ink-muted">Transition</span>
                <span className="micro text-ink-muted">×</span>
             </div>
             <div className="flex gap-xs mb-sm">
                <div className="flex-grow bg-[#333] py-1 rounded caption text-center">Ease</div>
                <div className="flex-grow py-1 rounded caption text-center text-ink-muted">Spring</div>
             </div>
             <div className="h-1 bg-accent-blue rounded-full w-2/3 mx-auto"></div>
          </div>
        </div>
      )
    },
    {
      title: "OpenType",
      description: "Unlock advanced typography with ligatures, alternates, and more.",
      content: (
        <div className="w-[240px] bg-[#141414] rounded-xl border border-hairline p-md shadow-2xl flex flex-col gap-lg">
           <div className="flex justify-between items-center border-b border-hairline pb-sm">
              <span className="micro text-ink-muted">OpenType</span>
              <span className="micro text-ink-muted">×</span>
           </div>
           <div className="flex items-center justify-center py-xl">
              <span className="text-4xl font-display tracking-widest">B E F</span>
           </div>
           <div className="flex flex-col gap-sm">
              <span className="micro text-ink font-bold">Stylistic Sets</span>
              <div className="flex justify-between items-center p-xs bg-surface-2 rounded border border-hairline">
                 <span className="micro text-ink-muted">Stylistic Set 1</span>
                 <div className="flex bg-[#090909] p-[2px] rounded border border-hairline">
                    <div className="bg-[#333] px-2 py-0.5 rounded-sm micro text-ink">Yes</div>
                    <div className="px-2 py-0.5 rounded-sm micro text-ink-muted">No</div>
                 </div>
              </div>
           </div>
        </div>
      )
    }
  ];

  const nextDetail = () => setDetailsIndex((prev) => (prev + 1) % detailsCards.length);
  const prevDetail = () => setDetailsIndex((prev) => (prev - 1 + detailsCards.length) % detailsCards.length);

  return (
    <div ref={containerRef} className="flex flex-col min-h-screen bg-canvas selection:bg-accent-blue/30 selection:text-ink">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-[160px] pb-section px-xl flex flex-col items-center text-center max-w-[1199px] mx-auto overflow-hidden">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="display-xxl mb-xl max-w-[900px]"
          >
            The only free design tool that brings your ideas to the web
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-md mb-xxl"
          >
            <Button variant="primary" className="h-[52px] px-xl font-bold rounded-full">Design for free</Button>
            <Button variant="secondary" className="h-[52px] px-xl font-bold rounded-full bg-white/5 border-white/10 hover:bg-white/10 transition-colors">Watch the video</Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full aspect-[16/9] bg-[#0a0a0a] rounded-2xl border border-hairline p-md shadow-[0_0_100px_rgba(255,255,255,0.05)] relative overflow-hidden"
          >
            <div className="w-full h-full bg-[#141414] rounded-xl border border-hairline-soft overflow-hidden flex flex-col">
              <div className="h-12 bg-[#1c1c1c] border-b border-hairline flex items-center px-md justify-between">
                 <div className="flex gap-xs">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                 </div>
                 <div className="flex gap-md items-center">
                    <div className="flex items-center gap-xs bg-white/5 px-sm py-1 rounded border border-white/10">
                       <div className="w-3 h-3 bg-white/20 rounded-[2px]"></div>
                       <span className="caption text-ink">Site</span>
                    </div>
                    <span className="caption text-ink-muted">Designs</span>
                    <span className="caption text-ink-muted">Assets</span>
                 </div>
                 <div className="w-10"></div>
              </div>
              <div className="flex-grow flex">
                 <div className="w-[240px] border-r border-hairline bg-[#141414] p-md flex flex-col gap-lg text-left">
                    <div className="flex gap-sm">
                       <span className="caption text-ink font-bold border-b-2 border-accent-blue pb-xs">Pages</span>
                       <span className="caption text-ink-muted">Layers</span>
                       <span className="caption text-ink-muted">Assets</span>
                    </div>
                    <div className="flex flex-col gap-xs">
                       <div className="caption text-ink bg-white/5 px-sm py-xs rounded">Home</div>
                       <div className="caption text-ink-muted px-sm py-xs">/about</div>
                       <div className="caption text-ink-muted px-sm py-xs">/blog</div>
                    </div>
                    <div className="mt-auto flex flex-col gap-xs">
                       <div className="caption text-ink font-bold">Design</div>
                       <div className="flex items-center gap-sm px-sm py-xs">
                          <div className="w-3 h-3 bg-white/20 rounded-[2px]"></div>
                          <span className="caption text-ink-muted">Headers</span>
                       </div>
                    </div>
                 </div>
                 <div className="flex-grow bg-[#090909] grid grid-cols-3 p-lg gap-lg overflow-hidden">
                    <div className="bg-surface-1 rounded-xl border border-hairline p-md flex flex-col gap-md">
                       <div className="h-[180px] bg-white rounded-lg flex items-center justify-center">
                          <span className="display-md text-black font-bold">STUDIO</span>
                       </div>
                       <div className="caption text-ink-muted text-left">Header 1</div>
                    </div>
                    <div className="bg-[#111] rounded-xl border border-hairline p-md flex flex-col gap-md">
                       <div className="h-[180px] bg-[#6a4cf5] rounded-lg flex items-center justify-center">
                          <span className="display-md text-white font-bold">STUDIO</span>
                       </div>
                       <div className="caption text-ink-muted text-left">Header 2</div>
                    </div>
                    <div className="bg-[#111] rounded-xl border border-hairline p-md flex flex-col gap-md">
                       <div className="h-[180px] bg-black rounded-lg border border-hairline flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 flex flex-col gap-2 p-md">
                             <div className="h-4 w-1/2 bg-white/10 rounded"></div>
                             <div className="h-4 w-2/3 bg-white/10 rounded"></div>
                          </div>
                          <span className="display-md text-white font-bold border-b-4 border-white z-10">STUDIO</span>
                       </div>
                       <div className="caption text-ink-muted text-left">Header 3</div>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Main Sticky Showcase Section with 8 Features */}
        <VerticalStickyShowcase items={designShowcaseItems} />

        {/* The beauty is in the details Section */}
         <section className="py-section px-xl max-w-[1199px] mx-auto text-center overflow-hidden">
            <h2 className="display-xl mb-xxl">The beauty is in the details</h2>
            
            <div className="relative">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-lg transition-transform duration-500 ease-in-out" style={{ transform: `translateX(calc(-${detailsIndex * 100}% / 3))` }}>
                  {detailsCards.map((card, idx) => (
                    <Card 
                      key={idx} 
                      variant="surface-1" 
                      className={cn(
                        "h-[500px] flex flex-col p-0 overflow-hidden text-left group transition-opacity duration-500",
                        detailsIndex === idx ? "opacity-100" : "opacity-40"
                      )}
                    >
                       <div className="flex-grow bg-[#0a0a0a] p-lg flex items-center justify-center relative">
                          {card.content}
                       </div>
                       <div className="p-xl border-t border-hairline bg-[#111]">
                          <h4 className="headline mb-sm">{card.title}</h4>
                          <p className="body-sm text-ink-muted">{card.description}</p>
                       </div>
                    </Card>
                  ))}
               </div>

               {/* Pagination Dots */}
               <div className="flex justify-center gap-sm mt-xl">
                  {detailsCards.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setDetailsIndex(idx)}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all duration-300",
                        detailsIndex === idx ? "bg-white w-4" : "bg-white/20 hover:bg-white/40"
                      )}
                    />
                  ))}
               </div>

               {/* Navigation Arrows */}
               <div className="absolute -bottom-2 right-0 flex gap-sm">
                  <button 
                    onClick={prevDetail}
                    className="w-10 h-10 rounded-full border border-hairline bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
                  </button>
                  <button 
                    onClick={nextDetail}
                    className="w-10 h-10 rounded-full border border-hairline bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
                  </button>
               </div>
            </div>
         </section>

        {/* More Features Grid */}
        <section className="py-section px-xl max-w-[1199px] mx-auto hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <Card variant="surface-1" className="h-[400px] flex flex-col p-xl">
               <h4 className="headline mb-md">Animations</h4>
               <p className="body-sm text-ink-muted mb-lg">Bring designs to life with smooth effects. No external tools required.</p>
               <div className="flex-grow flex items-center justify-center">
                  <motion.div 
                    animate={{ 
                      x: [0, 40, 0],
                      rotate: [0, 90, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-16 h-16 bg-gradient-violet rounded-lg"
                  ></motion.div>
               </div>
            </Card>

            <Card variant="surface-1" className="h-[400px] flex flex-col p-xl">
               <h4 className="headline mb-md">OpenType</h4>
               <p className="body-sm text-ink-muted mb-lg">Unlock advanced typography with ligatures, alternates, and more.</p>
               <div className="flex-grow flex flex-col gap-sm justify-center">
                  <div className="flex justify-between items-center p-sm bg-[#090909] rounded-md border border-hairline">
                     <span className="caption text-ink">Stylistic Sets</span>
                     <div className="w-8 h-4 bg-accent-blue rounded-full relative"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div></div>
                  </div>
                  <div className="flex justify-between items-center p-sm bg-[#090909] rounded-md border border-hairline">
                     <span className="caption text-ink">Ligatures</span>
                     <div className="w-8 h-4 bg-accent-blue rounded-full relative"><div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></div></div>
                  </div>
               </div>
            </Card>

            <Card variant="surface-1" className="h-[400px] flex flex-col p-xl">
               <h4 className="headline mb-md">Vector Drawing</h4>
               <p className="body-sm text-ink-muted mb-lg">Draw icons or glyphs with precision using booleans and paths.</p>
               <div className="flex-grow flex items-center justify-center">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="30" cy="30" r="20" stroke="white" strokeWidth="2"/>
                    <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="2"/>
                    <path d="M40 40L60 60" stroke="#0099ff" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
               </div>
            </Card>
          </div>
        </section>

        {/* Wireframer AI Section */}
        <section className="py-section px-xl max-w-[1199px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-xxl items-center">
            <div className="w-full lg:w-1/2">
               <h2 className="display-xl mb-lg">Wireframer helps you move fast</h2>
               <p className="body-lg text-ink-muted mb-xl">Generate responsive layouts with AI and refine them into finished designs.</p>
               <Button variant="primary" className="h-12 px-xl font-bold">Try Wireframer</Button>
            </div>
            <div className="w-full lg:w-1/2 bg-surface-1 rounded-xxl p-xl border border-hairline relative overflow-hidden h-[500px]">
               <div className="absolute top-0 left-0 w-full h-full p-lg flex flex-col gap-md">
                  {[1, 2, 3].map((i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.2 }}
                      className="bg-[#090909] p-md rounded-xl border border-hairline-soft"
                    >
                      <div className="h-4 w-1/3 bg-surface-2 rounded mb-sm"></div>
                      <div className="h-32 bg-surface-2 rounded-lg"></div>
                    </motion.div>
                  ))}
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-surface-1 via-transparent to-transparent"></div>
            </div>
          </div>
        </section>

        {/* Command+K Superpower Section */}
        <section className="py-section px-xl text-center bg-surface-1/30">
          <div className="max-w-[800px] mx-auto">
            <div className="inline-flex items-center gap-md px-md py-xxs bg-surface-2 rounded-md border border-hairline mb-xl">
               <span className="caption font-bold">⌘ + K</span>
               <span className="caption text-ink-muted">is your superpower</span>
            </div>
            <h2 className="display-xl mb-xl">Navigate, run plugins, insert components, and keep moving fast.</h2>
            
            <div className="max-w-[500px] mx-auto bg-[#141414] rounded-xl border border-hairline shadow-2xl text-left overflow-hidden">
               <div className="p-md border-b border-hairline flex items-center gap-md">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-muted"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                  <span className="body-default text-ink-muted">Search...</span>
               </div>
               <div className="p-xxs">
                  {["Create Web Page...", "Create Component...", "Publish Website", "Run Plugin..."].map((item, i) => (
                    <div key={i} className={cn("p-md rounded-lg flex justify-between items-center group cursor-pointer", i === 0 ? "bg-accent-blue/10" : "hover:bg-white/5")}>
                       <span className={cn("body-sm", i === 0 ? "text-accent-blue" : "text-ink")}>{item}</span>
                       <span className="caption text-ink-muted opacity-0 group-hover:opacity-100">⏎</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQ />

        {/* Final CTA Section */}
        <section className="py-[120px] px-xl text-center">
          <div className="max-w-[1199px] mx-auto bg-surface-1 rounded-xxl p-[80px] border border-hairline-soft overflow-hidden relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-accent-blue/10 to-transparent pointer-events-none"></div>
            <h2 className="display-xl mb-lg relative z-10">Start designing today.</h2>
            <p className="body-lg text-ink-muted mb-xxl max-w-[500px] mx-auto relative z-10">
              Framer&apos;s design tools are completely free. Unlimited projects, unlimited pages.
            </p>
            <Button variant="primary" className="h-[56px] px-xxl text-lg relative z-10 font-bold">Get started for free</Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
