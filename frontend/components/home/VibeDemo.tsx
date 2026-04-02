"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Zap, CornerDownLeft } from "lucide-react";
import { cn } from "@/lib/utils"; // Ensure your cn helper is set up!

// --- The Core Data Mapping (Hardcoded for Demo) ---
const VIBES = [
  { key: "rain", emoji: "🌧️", label: "Melancholy" },
  { key: "neon", emoji: "🏙️", label: "Cyberpunk" },
  { key: "coffee", emoji: "☕", label: "Intimate" },
  { key: "space", emoji: "🚀", label: "Epic" },
  { key: "blood", emoji: "🔪", label: "Tense" },
];

const MOCK_RESULTS: { [key: string]: { title: string; year: number; poster: string; analysis: string } } = {
  "rain,neon": {
    title: "Blade Runner 2049",
    year: 2017,
    poster: "https://image.tmdb.org/t/p/w500/ryr532vaayhWjfOGMKBlDOUOOze.jpg",
    analysis: "Vector match: 0.98. High saturation on rain telemetry, strong synthwave audio footprint detected.",
  },
  "neon,blood": {
    title: "John Wick",
    year: 2014,
    poster: "https://image.tmdb.org/t/p/w500/fzSa8mYw5Y4Icoi6o3NlyE6GofX.jpg",
    analysis: "Vector match: 0.94. Extreme kinetic energy detected in club environments, low dialogue density.",
  },
  "space,epic": {
    title: "Interstellar",
    year: 2014,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MvrIdlsR.jpg",
    analysis: "Vector match: 0.99. Time dilation variance < 0.001%. Strong gravitational anomaly detected in visual data.",
  },
   "rain,coffee": {
    title: "Lost In Translation",
    year: 2003,
    poster: "https://image.tmdb.org/t/p/w500/wnf5fWqN9fK2U2hO0P5M4iFidGk.jpg",
    analysis: "Vector match: 0.91. High solitude coefficient, low contrast color grading, strong intimate mood detection.",
  },
};

export default function VibeDemo() {
  const [selectedVibeKeys, setSelectedVibeKeys] = useState<string[]>([]);

  const toggleVibe = (key: string) => {
    setSelectedVibeKeys(prev => 
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  // Find a match based on alphabetical sorting of the keys
  const activeKeyString = selectedVibeKeys.sort().join(',');
  const matchedMovie = MOCK_RESULTS[activeKeyString];

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative w-full max-w-6xl px-4 py-40 mx-auto flex flex-col items-start">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mb-16">
        <h2 className="text-sm font-mono tracking-widest text-indigo-400 uppercase mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4" /> Live AI Engine
        </h2>
        <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-4">
          Query by <span className="text-white/40">Emotion.</span>
        </h3>
        <p className="text-white/50 text-lg leading-relaxed max-w-lg">
          Don't know the genre? No problem. Program the recommendation engine by simply selecting your current headspace.
        </p>
      </motion.div>

      {/* The Demo Interface */}
      <div className="w-full grid grid-cols-1 md:grid-cols-[1fr,auto] gap-12 items-start">
        
        {/* Vibe Selector Panel */}
        <div className="border border-white/5 bg-white/[0.02] backdrop-blur-2xl rounded-3xl p-8 shadow-xl">
          <div className="flex flex-wrap gap-4">
            {VIBES.map((vibe) => {
              const isActive = selectedVibeKeys.includes(vibe.key);
              return (
                <button
                  key={vibe.key}
                  onClick={() => toggleVibe(vibe.key)}
                  className={cn(
                    "flex items-center gap-3 px-6 py-3 rounded-full border text-sm font-medium transition-all active:scale-95",
                    isActive 
                      ? "bg-indigo-600/10 border-indigo-500/50 text-indigo-300 shadow-[0_0_20px_rgba(79,70,229,0.2)]" 
                      : "bg-black/20 border-white/5 text-white/50 hover:border-white/10 hover:text-white"
                  )}
                >
                  <span className="text-lg">{vibe.emoji}</span>
                  {vibe.label}
                </button>
              );
            })}
          </div>
          
          <div className="mt-12 flex items-center justify-between font-mono text-xs text-white/20 border-t border-white/5 pt-6">
            <p>System Status: Awaiting Vibe Input...</p>
            <p className="flex items-center gap-2">⌘K to refine <CornerDownLeft className="w-3 h-3"/></p>
          </div>
        </div>

        {/* Result Panel (Reveal on Match) */}
        <div className="w-full md:w-[320px] min-h-[480px]">
          <AnimatePresence mode="wait">
            {matchedMovie ? (
              <motion.div
                key={matchedMovie.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="relative flex flex-col items-start gap-6 border border-white/10 bg-[#0a0a0a] rounded-3xl p-6 shadow-2xl overflow-hidden group"
              >
                {/* Poster Image */}
                <div className="relative w-full aspect-[2/3] rounded-2xl overflow-hidden border border-white/10 bg-black">
                    <img 
                        src={matchedMovie.poster} 
                        alt={matchedMovie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Metadata */}
                <div>
                  <h4 className="text-2xl font-bold tracking-tight text-white">{matchedMovie.title}</h4>
                  <p className="text-white/40 font-medium text-sm mt-1">{matchedMovie.year}</p>
                </div>

                {/* Simulated Analysis */}
                <div className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/5 font-mono text-[11px] leading-relaxed text-emerald-400">
                    <span className="text-white/40">~ sys.analysis_log:</span> <br/>
                    {matchedMovie.analysis}
                </div>
              </motion.div>
            ) : selectedVibeKeys.length > 1 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center text-center justify-center min-h-[480px] border-2 border-dashed border-white/5 rounded-3xl p-8">
                  <span className="text-4xl mb-4">🤷‍♂️</span>
                  <p className="text-white/40 font-medium">No exact match for that combination in the mock database.</p>
                  <p className="text-white/20 text-sm mt-2 font-mono">Select 'MELANCHOLY + CYBERPUNK' for a demo.</p>
              </motion.div>
            ) : (
                <div className="flex flex-col items-center justify-center min-h-[480px] border-2 border-dashed border-white/5 rounded-3xl p-8">
                  <span className="text-4xl mb-4 text-white/10 opacity-60">⌘+Click</span>
                  <p className="text-white/20 font-medium">Awaiting input telemetry...</p>
                </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}