import React from "react";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="w-full bg-canvas py-[64px] px-xl border-t border-hairline-soft">
      <div className="max-w-[1199px] mx-auto grid grid-cols-2 md:grid-cols-6 gap-xl">
        <div className="col-span-2">
          <svg width="20" height="30" viewBox="0 0 20 30" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-lg">
            <path d="M0 0H20V10H10L0 0Z" fill="white"/>
            <path d="M0 10H20V20L10 30V20L0 10Z" fill="white"/>
            <path d="M0 20H10V30L0 20Z" fill="white"/>
          </svg>
          <p className="caption text-ink-muted">© 2026 Framer B.V.</p>
        </div>
        
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col gap-sm">
            <h4 className="caption text-ink font-bold">Column {i}</h4>
            <Link href="#" className="caption text-ink-muted hover:text-ink transition-colors">Link 1</Link>
            <Link href="#" className="caption text-ink-muted hover:text-ink transition-colors">Link 2</Link>
            <Link href="#" className="caption text-ink-muted hover:text-ink transition-colors">Link 3</Link>
            <Link href="#" className="caption text-ink-muted hover:text-ink transition-colors">Link 4</Link>
          </div>
        ))}
      </div>
    </footer>
  );
};
