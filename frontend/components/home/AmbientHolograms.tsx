"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, MouseEvent } from "react";

// Mock data: In production, your Go backend sends this, including the 'themeColor'
const MOVIES = [
  { id: 1, title: "Dune", year: "2021", poster: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg", themeColor: "rgba(217, 119, 60, 0.4)" }, // Spice Orange
  { id: 2, title: "The Batman", year: "2022", poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg", themeColor: "rgba(220, 38, 38, 0.4)" }, // Vengeance Red
  { id: 3, title: "Interstellar", year: "2014", poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MvrIdlsR.jpg", themeColor: "rgba(100, 149, 237, 0.4)" }, // Cosmic Blue
];

// --- Sub-Component: The 3D Card ---
function HologramCard({ movie, setAmbientColor }: { movie: any, setAmbientColor: (c: string) => void }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the raw mouse values
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  // Map mouse position to 3D rotation (tilt effect)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Calculate mouse position relative to center of card (-0.5 to 0.5)
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setAmbientColor("rgba(30, 27, 75, 0.3)"); // Reset to default midnight blue
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setAmbientColor(movie.themeColor)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-72 h-[420px] rounded-2xl cursor-pointer group z-10"
    >
      {/* The visible card */}
      <div className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl bg-black">
        <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Dynamic Glare Effect */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/30 mix-blend-overlay pointer-events-none"
          style={{ x: useTransform(mouseXSpring, [-0.5, 0.5], ["-50%", "50%"]) }}
        />

        {/* Floating Text (Pops out in 3D) */}
        <div className="absolute bottom-6 left-6 right-6 translate-z-12 group-hover:-translate-y-2 transition-transform duration-300">
          <h3 className="text-2xl font-black text-white drop-shadow-lg">{movie.title}</h3>
          <p className="text-white/70 font-mono text-sm">{movie.year}</p>
        </div>
      </div>
    </motion.div>
  );
}

// --- Main Section ---
export default function AmbientHolograms() {
  // Default background is a very dark, rich midnight blue, NOT pure black
  const [ambientColor, setAmbientColor] = useState("rgba(30, 27, 75, 0.3)"); 

  return (
    // The section background physically changes color based on state
    <section className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center overflow-hidden transition-colors duration-1000 ease-in-out" style={{ backgroundColor: '#0f172a' }}>
      
      {/* The Ambient Glow */}
      <div 
        className="absolute inset-0 pointer-events-none transition-colors duration-1000 ease-in-out mix-blend-screen blur-[100px]"
        style={{ backgroundColor: ambientColor }}
      />

      <div className="relative z-10 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white drop-shadow-md mb-4">
          Feel the Cinema.
        </h2>
        <p className="text-white/60 text-lg">Hover to interact with the ambient environment.</p>
      </div>

      {/* The 3D Grid */}
      <div className="relative z-10 flex flex-wrap justify-center gap-12 px-8 perspective-1000">
        {MOVIES.map((movie) => (
          <HologramCard key={movie.id} movie={movie} setAmbientColor={setAmbientColor} />
        ))}
      </div>
    </section>
  );
}