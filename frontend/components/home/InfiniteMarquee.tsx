"use client";

import { motion } from "framer-motion";

// Generative gradient data to act as placeholders
const ABSTRACT_POSTERS = [
  "from-orange-500 to-rose-600",
  "from-blue-600 to-violet-600",
  "from-emerald-500 to-teal-700",
  "from-zinc-700 to-zinc-950",
  "from-fuchsia-600 to-purple-900",
];

export default function InfiniteMarquee() {
  return (
    <section className="relative w-full py-20 bg-zinc-950 overflow-hidden flex flex-col gap-6">
      {/* Harsh mask for that Rauno-style fade */}
      <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />
      
      <motion.div 
        animate={{ x: [0, -1200] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
        className="flex gap-8 px-8 w-max"
      >
        {[...ABSTRACT_POSTERS, ...ABSTRACT_POSTERS, ...ABSTRACT_POSTERS].map((gradient, i) => (
          <div 
            key={i} 
            className={`relative w-48 h-72 md:w-[300px] md:h-[450px] rounded-sm shrink-0 bg-gradient-to-br ${gradient} p-4 flex flex-col justify-between group overflow-hidden`}
          >
            {/* Grain Overlay */}
            <div className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }} />
            
            {/* Minimalist Poster Text */}
            <div className="flex justify-between items-start z-10 opacity-50 group-hover:opacity-100 transition-opacity">
              <span className="text-xs font-mono text-white/80">ID_{(i * 137).toString().padStart(4, '0')}</span>
              <span className="text-xs font-mono text-white/80">2026</span>
            </div>
            
            <div className="z-10 text-white opacity-50 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500">
              <h3 className="text-2xl font-bold tracking-tighter">DATA_Nº{i + 1}</h3>
              <p className="text-xs font-mono mt-1">Awaiting DB Connection</p>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}