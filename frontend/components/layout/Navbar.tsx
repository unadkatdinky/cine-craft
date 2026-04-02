"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Film, Search, Menu } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { name: "Discover", href: "#" },
  { name: "Vibe Search", href: "#" },
  { name: "My Watchlist", href: "#" },
];

export default function Navbar() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="pointer-events-auto flex items-center justify-between w-full max-w-6xl px-4 py-3 bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 pl-2 group">
          <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-shadow">
            <Film className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white drop-shadow-md hidden sm:block">
            CineCraft
          </span>
        </Link>

        {/* Center Links with Sliding Pill Indicator */}
        <div className="hidden md:flex items-center gap-1 relative">
          {NAV_LINKS.map((link, i) => (
            <Link 
              key={link.name} 
              href={link.href}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors z-10"
            >
              {link.name}
              {hoveredIndex === i && (
                <motion.div 
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/10 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 pr-1">
          {/* Quick Search Trigger */}
          <button className="hidden sm:flex items-center gap-2 px-3 py-2 bg-black/20 hover:bg-black/40 border border-white/5 rounded-full transition-colors text-slate-400 hover:text-white">
            <Search className="w-4 h-4" />
            <span className="text-xs font-mono opacity-60">⌘K</span>
          </button>

          <div className="w-px h-5 bg-white/10 mx-1 hidden sm:block" />

          <Link href="/login" className="hidden sm:block px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/register" className="px-5 py-2 text-sm font-semibold text-slate-900 bg-white rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Join Free
          </Link>

          {/* Mobile Menu Toggle */}
          <button className="p-2 md:hidden text-slate-300 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </motion.nav>
    </div>
  );
}