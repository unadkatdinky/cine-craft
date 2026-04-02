import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import InfiniteMarquee from "@/components/home/InfiniteMarquee";
import AmbientHolograms from "@/components/home/AmbientHolograms"; // The new 3D interactive section
import CuratedMoods from "@/components/home/CuratedMoods";
import FeatureBento from "@/components/home/FeatureBento";
import MinimalFooter from "@/components/layout/Footer";

export default function Home() {
  return (
    // The background is now a rich, cinematic slate (dark blue/gray) instead of muddy black
    <main className="relative flex min-h-screen flex-col items-center overflow-x-hidden bg-slate-950 text-slate-50 selection:bg-indigo-500/30">
      
      {/* The frosted glass floating navbar */}
      <Navbar />
      
      {/* The tightly controlled vertical stack */}
      <div className="w-full flex flex-col gap-12 md:gap-24 pb-24">
        
        {/* 1. The grand entrance */}
        <HeroSection />
        
        {/* 2. The auto-scrolling visual proof */}
        <InfiniteMarquee />
        
        {/* 3. THE SHOWSTOPPER: 3D Tilting Cards with Ambient Background Wash */}
        <AmbientHolograms />
        
   
        {/* 5. The "Under the Hood" tech flex (with glassmorphism fixes) */}
        <FeatureBento />
        
      </div>
      
      {/* The clean, consumer-friendly footer */}
      <MinimalFooter />
      
    </main>
  );
}