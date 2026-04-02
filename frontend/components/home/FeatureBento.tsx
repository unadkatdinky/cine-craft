"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useInView,
} from "framer-motion";
import { MouseEvent, useState, useEffect, useRef } from "react";
import { Sparkles, Activity, Combine } from "lucide-react";

// --- Sub-component: The Glass Spotlight Card ---
function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`relative flex flex-col group rounded-3xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-2xl overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* The Glow Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.06),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative flex flex-col h-full p-8 z-10">{children}</div>
    </div>
  );
}

// --- Section entrance variants ---
// These are mount-triggered and have no dependency on data fetches.
const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 260, damping: 24 },
  },
};

const gridVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 280, damping: 22 },
  },
};

// --- Main Feature Section ---
export default function FeatureBento() {
  const [placeholderText, setPlaceholderText] = useState("");
  const fullText = "A rainy cyberpunk mystery...";

  const searchRef = useRef<HTMLDivElement>(null);
  const isSearchInView = useInView(searchRef, { margin: "-100px" });

  useEffect(() => {
    let i = 0;
    let typingInterval: NodeJS.Timeout;

    if (isSearchInView) {
      typingInterval = setInterval(() => {
        if (i <= fullText.length) {
          setPlaceholderText(fullText.slice(0, i));
          i++;
        } else {
          clearInterval(typingInterval);
        }
      }, 80);
    } else {
      setPlaceholderText("");
    }

    return () => clearInterval(typingInterval);
  }, [isSearchInView]);

  return (
    <section className="relative w-full max-w-6xl px-4 py-40 mx-auto flex flex-col items-center">
      {/*
        FIX: Both `initial` and `animate` are hardcoded strings here.
        The section header fades in on mount with no conditions attached.
      */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        animate="show"
        className="text-center mb-20 max-w-2xl"
      >
        <h2 className="text-sm font-mono tracking-widest text-indigo-400/80 uppercase mb-4">
          Under The Hood
        </h2>
        <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-6">
          Architected for <span className="text-white/40">Scale.</span>
        </h3>
        <p className="text-white/50 text-lg leading-relaxed">
          More than a beautiful interface. A concurrent Go infrastructure
          designed to process user telemetry and complex vector math instantly.
        </p>
      </motion.div>

      {/*
        FIX: The bento grid uses `whileInView` instead of `animate`.
        This means it triggers when it enters the viewport — completely
        independent of any backend call. If the backend is down, the grid
        still animates in perfectly as the user scrolls.
      */}
      <motion.div
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full auto-rows-[400px]"
      >
        {/* Card 1: Vibe Search */}
        <motion.div variants={cardVariants} className="md:col-span-2">
          <SpotlightCard className="h-full shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                </div>
                <h4 className="text-2xl font-medium text-white mb-2">
                  Semantic Vibe Search
                </h4>
                <p className="text-white/50 max-w-sm">
                  Built on Postgres and `pgvector`. Instead of rigid genres,
                  search the database using pure, natural language.
                </p>
              </div>

              {/* Visual: Animated Search Bar */}
              <div
                ref={searchRef}
                className="w-full h-16 rounded-xl bg-black/40 border border-white/5 flex items-center px-4 overflow-hidden mt-8 shadow-inner backdrop-blur-md"
              >
                <span className="text-white/40 mr-3">⌘K</span>
                <span className="text-white/80 font-mono text-sm border-r-2 border-indigo-500 pr-1 animate-pulse">
                  {placeholderText}
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Card 2: Watch-Clash */}
        <motion.div variants={cardVariants} className="md:col-span-1">
          <SpotlightCard className="h-full shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-rose-500/10 flex items-center justify-center mb-6 border border-rose-500/20">
                  <Combine className="w-5 h-5 text-rose-400" />
                </div>
                <h4 className="text-2xl font-medium text-white mb-2">
                  Watch-Clash
                </h4>
                <p className="text-white/50 text-sm">
                  Link sessions with friends to mathematically calculate the
                  perfect movie overlap.
                </p>
              </div>

              {/* Visual: Overlapping Rings */}
              <div className="relative w-full h-32 mt-8 flex items-center justify-center">
                <div className="absolute w-20 h-20 rounded-full border border-rose-500/30 bg-rose-500/10 mix-blend-screen -translate-x-6 animate-[pulse_3s_ease-in-out_infinite]" />
                <div className="absolute w-20 h-20 rounded-full border border-indigo-500/30 bg-indigo-500/10 mix-blend-screen translate-x-6 animate-[pulse_3s_ease-in-out_infinite_1s]" />
                <div className="z-10 bg-black/50 backdrop-blur-md p-2 rounded-full border border-white/10 shadow-xl">
                  <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white]" />
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Card 3: Full Width Bottom - Real-Time Pulse */}
        <motion.div variants={cardVariants} className="md:col-span-3 h-auto md:h-full">
          <SpotlightCard className="h-full shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
            <div className="flex flex-col md:flex-row h-full items-start md:items-center justify-between gap-10">
              <div className="max-w-xl">
                <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center mb-6 border border-amber-500/20">
                  <Activity className="w-5 h-5 text-amber-400" />
                </div>
                <h4 className="text-2xl font-medium text-white mb-2">
                  Real-Time Pulse Analytics
                </h4>
                <p className="text-white/50">
                  A highly concurrent backend using Go WebSockets to stream live
                  user interactions, dashboard telemetry, and system health
                  directly to the admin console.
                </p>
              </div>

              {/* Visual: Simulated Live Data Chart */}
              <div className="flex-1 w-full h-40 border-l border-b border-white/5 flex items-end gap-1 px-2 pb-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]" />
                {[40, 70, 45, 90, 65, 30, 85, 55, 100, 60, 40, 75, 50, 85].map(
                  (height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: false, margin: "-50px" }}
                      transition={{
                        delay: i * 0.05,
                        type: "spring",
                        stiffness: 200,
                        damping: 20,
                      }}
                      className="flex-1 bg-gradient-to-t from-amber-500/20 to-amber-500/80 rounded-t-sm z-10"
                    />
                  )
                )}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </motion.div>
    </section>
  );
}