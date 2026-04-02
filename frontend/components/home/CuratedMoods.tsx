"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const MOODS = [
  {
    title: "Late Night Cyberpunk",
    description: "Neon lights, synthetic rain, and existential dread.",
    color: "from-fuchsia-600/80 to-blue-900/80",
    image: "https://image.tmdb.org/t/p/w500/ryr532vaayhWjfOGMKBlDOUOOze.jpg" // Blade runner
  },
  {
    title: "Cozy & Melancholic",
    description: "Quiet spaces, warm coffee, and profound conversations.",
    color: "from-amber-700/80 to-stone-900/80",
    image: "https://image.tmdb.org/t/p/w500/wnf5fWqN9fK2U2hO0P5M4iFidGk.jpg" // Lost in translation
  },
  {
    title: "Mind-Bending",
    description: "Non-linear time, shifting realities, and unreliable narrators.",
    color: "from-emerald-700/80 to-zinc-900/80",
    image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MvrIdlsR.jpg" // Interstellar
  }
];

export default function CuratedMoods() {
  return (
    <section className="w-full max-w-6xl px-6 mx-auto flex flex-col items-center">
      <div className="w-full flex items-end justify-between mb-8">
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-white mb-2">
            Start with a Vibe.
          </h2>
          <p className="text-zinc-500">Hand-curated starting points for your next watch.</p>
        </div>
        <button className="hidden md:flex items-center gap-2 text-sm font-medium text-white/50 hover:text-white transition-colors">
          View all <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {MOODS.map((mood, i) => (
          <motion.div
            key={mood.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative h-80 w-full rounded-2xl overflow-hidden cursor-pointer"
          >
            {/* Background Image */}
            <div className="absolute inset-0 bg-zinc-900">
              <img 
                src={mood.image} 
                alt={mood.title} 
                className="w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-60 transition-all duration-700"
              />
            </div>
            
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t ${mood.color} mix-blend-multiply`} />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80" />

            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:-translate-y-1 transition-transform duration-300">{mood.title}</h3>
              <p className="text-sm text-zinc-300 line-clamp-2 group-hover:-translate-y-1 transition-transform duration-300 delay-75">{mood.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}