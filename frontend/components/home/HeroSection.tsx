"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

// Variants are defined outside the component so they are stable references.
// `animate="show"` is set unconditionally — it fires immediately on mount
// and is never blocked by a data fetch or any async operation.
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      // staggerChildren runs as soon as the component mounts.
      staggerChildren: 0.15,
      delayChildren: 0.1, // Slightly reduced for snappier feel on LAN
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 24 },
  },
};

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-center px-4 pt-20">
      {/* Ambient background blobs — purely decorative, no data dependency */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[600px] opacity-40 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/50 rounded-full mix-blend-screen filter blur-[120px] animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-rose-600/40 rounded-full mix-blend-screen filter blur-[120px] animate-pulse delay-1000" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-64 bg-fuchsia-600/30 rounded-full mix-blend-screen filter blur-[150px]" />
      </div>

      {/*
        FIX: `animate` is hardcoded to "show" — not derived from any state that
        a failed fetch could leave in a falsy/undefined value. The UI is always
        visible regardless of backend availability.
      */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="z-10 flex w-full max-w-4xl flex-col items-center text-center"
      >
        <motion.div
          variants={item}
          className="mb-6 rounded-full bg-white/5 px-4 py-1.5 backdrop-blur-md border border-white/10 flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
        >
          <Sparkles className="w-4 h-4 text-rose-300" />
          <span className="text-sm font-medium tracking-wider text-rose-100/80 uppercase">
            Next-Gen Discovery
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-bold tracking-tighter max-w-4xl leading-[1.1] text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60"
        >
          Find movies that match your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-indigo-400 italic font-serif pr-2">
            exact vibe.
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl font-light"
        >
          An advanced recommendation engine powered by semantic vector search,
          real-time analytics, and your unique viewing footprint.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex gap-4">
          <button className="group relative inline-flex items-center justify-center px-8 py-4 font-medium text-white bg-indigo-600 rounded-full overflow-hidden transition-transform active:scale-95 shadow-[0_0_40px_rgba(79,70,229,0.4)] hover:shadow-[0_0_60px_rgba(79,70,229,0.6)]">
            <span className="relative flex items-center gap-2">
              Start Exploring
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}