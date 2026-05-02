"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "./ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const productItems = [
  {
    title: "AI",
    desc: "Set your ideas free",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
    )
  },
  {
    title: "Design",
    desc: "Create with ease",
    href: "/design",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
    )
  },
  {
    title: "CMS",
    desc: "Manage content",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>
    )
  },
  {
    title: "Collaborate",
    desc: "Build together",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 6.1H3"/><path d="M21 12.1H3"/><path d="M15.1 18H3"/></svg>
    )
  },
  {
    title: "Publish",
    desc: "Launch instantly",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v8"/><path d="m16 6-4-4-4 4"/><path d="M12 12v9"/><path d="m16 17-4 4-4-4"/></svg>
    )
  },
  {
    title: "SEO",
    desc: "Powerful SEO",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
    )
  },
  {
    title: "Performance",
    desc: "Built for speed",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
    )
  },
  {
    title: "Hosting",
    desc: "Fast and secure",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
    )
  }
];

export const Navbar = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <nav 
      className="sticky top-0 z-[100] w-full h-[56px] bg-canvas/80 backdrop-blur-md border-b border-hairline-soft"
      onMouseLeave={() => setHoveredItem(null)}
    >
      <div className="max-w-[1199px] mx-auto h-full px-xl flex items-center justify-between relative">
        <div className="flex items-center gap-xl">
          <Link href="/" className="flex items-center">
            <svg width="20" height="30" viewBox="0 0 20 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 0H20V10H10L0 0Z" fill="white"/>
              <path d="M0 10H20V20L10 30V20L0 10Z" fill="white"/>
              <path d="M0 20H10V30L0 20Z" fill="white"/>
            </svg>
          </Link>
          
          <div className="hidden lg:flex items-center gap-lg">
            <div 
              className="relative py-4"
              onMouseEnter={() => setHoveredItem("Product")}
            >
              <Link href="/" className={cn(
                "body-sm transition-colors font-medium",
                hoveredItem === "Product" ? "text-ink" : "text-ink-muted hover:text-ink"
              )}>
                Product
              </Link>
            </div>
            <Link href="/design" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium">Design</Link>
            <Link href="#" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium">Teams</Link>
            <Link href="#" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium">Resources</Link>
            <Link href="#" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium">Community</Link>
            <Link href="#" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium">Support</Link>
            <Link href="#" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium">Enterprise</Link>
            <Link href="#" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium">Pricing</Link>
          </div>
        </div>

        <div className="flex items-center gap-sm">
          <Link href="#" className="body-sm text-ink-muted hover:text-ink transition-colors font-medium mr-md">Log in</Link>
          <Button variant="primary" className="h-[32px] px-md text-xs font-bold">Sign up</Button>
        </div>

        {/* Mega Menu */}
        <AnimatePresence>
          {hoveredItem === "Product" && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-[56px] left-xl w-[560px] bg-[#0d0d0d]/95 backdrop-blur-xl border border-hairline rounded-2xl shadow-2xl p-md overflow-hidden"
              onMouseEnter={() => setHoveredItem("Product")}
            >
              <div className="grid grid-cols-2 gap-x-md gap-y-xxs">
                {productItems.map((item, i) => (
                  <Link 
                    key={i} 
                    href={item.href} 
                    className="flex items-start gap-md p-sm rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] border border-hairline flex items-center justify-center text-ink-muted group-hover:text-ink transition-colors">
                      {item.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="body-sm font-bold text-ink">{item.title}</span>
                      <span className="caption text-ink-muted group-hover:text-ink-muted/80 transition-colors">{item.desc}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};
