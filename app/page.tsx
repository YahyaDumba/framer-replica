import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ScrollingShowcase } from "@/components/ScrollingShowcase";
import { StickyFeatures } from "@/components/StickyFeatures";
import { TeamsCarousel } from "@/components/TeamsCarousel";
import { CommunityShowcase } from "@/components/CommunityShowcase";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-canvas selection:bg-accent-blue/30 selection:text-ink">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-[160px] pb-[80px] px-xl flex flex-col items-center text-center max-w-[1199px] mx-auto overflow-hidden">
          <h1 className="display-xxl mb-xl max-w-[1000px]">
            The internet is your canvas.
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center gap-md mb-[80px]">
            <Button variant="primary" className="h-[48px] px-xxl text-md font-bold">Start for free</Button>
            <Button variant="secondary" className="h-[48px] px-xxl text-md font-bold">Watch the video</Button>
          </div>
        </section>

        {/* Parallax Scrolling Showcase */}
        <ScrollingShowcase />

        {/* Editor Mockup Section */}
        <section className="py-section px-xl max-w-[1199px] mx-auto overflow-hidden">
          <h2 className="display-xl mb-[80px] text-center">Publish with confidence</h2>
          <div className="w-full aspect-[16/10] bg-[#0a0a0a] rounded-2xl border border-hairline p-md shadow-[0_0_100px_rgba(0,153,255,0.1)] relative group">
            <div className="w-full h-full bg-[#141414] rounded-xl border border-hairline-soft overflow-hidden flex flex-col">
               {/* Toolbar */}
               <div className="h-14 bg-[#1c1c1c] border-b border-hairline flex items-center justify-between px-md">
                 <div className="flex items-center gap-md">
                   <div className="flex gap-xs mr-md">
                      <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                      <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                   </div>
                   <div className="flex items-center gap-sm bg-[#090909] px-md py-xs rounded-md border border-hairline">
                     <span className="caption text-ink">Site</span>
                     <div className="w-[1px] h-3 bg-hairline"></div>
                     <span className="caption text-ink-muted">Social Assets</span>
                   </div>
                 </div>
                 <div className="flex items-center gap-md">
                   <div className="flex items-center gap-xs">
                     <div className="w-6 h-6 rounded-full bg-[#333]"></div>
                     <span className="caption text-ink-muted">Invite</span>
                   </div>
                   <div className="bg-accent-blue px-md py-xs rounded-md text-on-primary caption font-bold">Publish</div>
                 </div>
               </div>
               
               {/* Main Workspace */}
               <div className="flex-grow flex">
                 {/* Layers Panel */}
                 <div className="w-[240px] border-r border-hairline bg-[#141414] p-md flex flex-col gap-lg">
                   <div className="flex gap-sm">
                     <span className="caption text-ink font-bold border-b-2 border-accent-blue pb-xs">Layers</span>
                     <span className="caption text-ink-muted">Assets</span>
                   </div>
                   <div className="flex flex-col gap-xs">
                     <div className="flex items-center gap-xs py-xs px-sm bg-accent-blue/10 rounded-md border border-accent-blue/20">
                       <div className="w-3 h-3 bg-accent-blue rounded-sm"></div>
                       <span className="caption text-ink">Hero Section</span>
                     </div>
                     <div className="flex items-center gap-xs py-xs px-sm ml-md">
                        <div className="w-3 h-3 border border-ink-muted rounded-sm"></div>
                        <span className="caption text-ink-muted">Headline</span>
                     </div>
                   </div>
                 </div>

                 {/* Canvas */}
                 <div className="flex-grow bg-[#090909] relative flex items-center justify-center p-xxl">
                    <div className="w-full h-full border border-accent-blue/30 rounded-lg relative overflow-hidden bg-white/5">
                       <div className="absolute top-0 left-0 w-full h-10 bg-accent-blue/10 border-b border-accent-blue/20 flex items-center px-md justify-between">
                         <span className="caption text-accent-blue">Desktop - 1200</span>
                         <span className="caption text-accent-blue">Breakpoint +</span>
                       </div>
                    </div>
                 </div>

                 {/* Properties Panel */}
                 <div className="w-[280px] border-l border-hairline bg-[#141414] p-md flex flex-col gap-lg">
                    <div className="flex flex-col gap-md">
                      <div className="flex justify-between items-center">
                        <span className="caption text-ink font-bold uppercase tracking-wider">Styles</span>
                        <span className="caption text-ink-muted">+</span>
                      </div>
                      <div className="flex flex-col gap-sm">
                         <div className="flex justify-between items-center">
                           <span className="caption text-ink-muted">Opacity</span>
                           <div className="flex items-center gap-xs">
                             <span className="caption text-ink">1</span>
                             <div className="w-20 h-[2px] bg-accent-blue"></div>
                           </div>
                         </div>
                         <div className="flex justify-between items-center">
                           <span className="caption text-ink-muted">Fill</span>
                           <div className="flex items-center gap-xs">
                             <div className="w-4 h-4 bg-black rounded-sm border border-hairline"></div>
                             <span className="caption text-ink">#000000</span>
                           </div>
                         </div>
                      </div>
                    </div>
                 </div>
               </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent pointer-events-none"></div>
          </div>
        </section>

        {/* Scrolling Features Section */}
        <div className="bg-surface-1/30">
          <StickyFeatures />
        </div>

        {/* Teams Testimonial Carousel */}
        <TeamsCarousel />

        {/* Community Resources Scrolling Section */}
        <CommunityShowcase />
      </main>

      <Footer />
    </div>
  );
}
