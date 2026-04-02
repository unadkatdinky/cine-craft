import Link from "next/link";
import { Film, ArrowRight } from "lucide-react";

// --- Custom SVGs to replace the removed Lucide brand icons ---
const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-slate-950 pt-20 pb-10 overflow-hidden mt-auto">
      {/* Premium Gradient Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-16">
          
          {/* Brand & Newsletter Column */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">CineCraft</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Stop endlessly scrolling. Discover your next favorite movie through semantic search, vibe matching, and intelligent curation.
            </p>
            
            {/* Newsletter Input */}
            <div className="mt-2 flex items-center max-w-sm bg-slate-900/50 border border-white/10 rounded-full p-1 focus-within:border-indigo-500/50 transition-colors">
              <input 
                type="email" 
                placeholder="Get weekly curations..." 
                className="flex-1 bg-transparent border-none outline-none text-sm text-white px-4 placeholder:text-slate-500"
              />
              <button className="p-2 bg-indigo-600 rounded-full hover:bg-indigo-500 transition-colors text-white">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-2 md:col-start-7 flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Platform</h4>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Discover</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Vibe Search</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Watch-Clash</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Pricing</Link>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Company</h4>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">About Us</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Careers</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Contact</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors">Brand Kit</Link>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-white font-semibold mb-2">Legal</h4>
            <Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} CineCraft. All rights reserved.
          </p>
          
          {/* Socials */}
          <div className="flex items-center gap-4">
            <Link href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all">
              <TwitterIcon className="w-4 h-4" />
            </Link>
            <Link href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 transition-all">
              <GithubIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}