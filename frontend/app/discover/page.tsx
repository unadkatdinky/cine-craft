"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Film } from "lucide-react";
import { Play, Plus, Info, Search, Filter } from "lucide-react";
export default function DiscoverPage() {
  const router = useRouter();
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1. Check for the wristband
    const token = localStorage.getItem("cinecraft_token");
    
    if (!token) {
      // Bounced! Back to login page.
      router.push("/login");
      return;
    }

    // 2. We have a token. Let's ask the Go API for the private data.
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/watchlist`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        // Here is where we show the API our wristband!
        "Authorization": `Bearer ${token}` 
      }
    })
    .then(async (res) => {
      if (!res.ok) throw new Error("Token expired or invalid");
      return res.json();
    })
    .then((data) => {
      setWatchlist(data);
      setIsLoading(false);
    })
    .catch((err) => {
      // If the API rejects our token, delete it and kick them out
      localStorage.removeItem("cinecraft_token");
      router.push("/login");
    });
  }, [router]);

  // Loading State
  if (isLoading) {
    return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><Loader2 className="w-8 h-8 text-indigo-500 animate-spin" /></div>;
  }

  // The VIP Content
  return (
    <div className="min-h-screen bg-[#09090b] text-white selection:bg-indigo-500/30">
      {/* 1. Hero Header Section */}
      <div className="relative h-[40vh] w-full flex items-end p-8 md:p-16 overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-7xl w-full">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 italic">
            YOUR <span className="text-indigo-500">VAULT.</span>
          </h1>
          <div className="flex gap-4">
             <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-all scale-100 hover:scale-105">
                <Plus className="w-5 h-5" /> Add New Entry
             </button>
             <div className="flex items-center bg-zinc-900/50 border border-white/10 rounded-full px-4 py-2 backdrop-blur-md">
                <Search className="w-4 h-4 text-zinc-500 mr-2" />
                <input placeholder="Search your collection..." className="bg-transparent border-none focus:ring-0 text-sm w-48 md:w-64" />
             </div>
          </div>
        </div>
      </div>

      {/* 2. The Movie Grid */}
      <div className="max-w-7xl mx-auto px-8 pb-24">
        <div className="flex items-center justify-between mb-8">
           <h2 className="text-sm uppercase tracking-[0.3em] text-zinc-500 font-bold">Recently Curated</h2>
           <div className="h-[1px] flex-grow bg-white/10 mx-8 hidden md:block" />
           <Filter className="w-4 h-4 text-zinc-500 cursor-pointer hover:text-white" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {watchlist.map((movie) => (
            <div key={movie.id} className="group relative aspect-[2/3] rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 cursor-pointer">
              {/* The Poster */}
              <img 
                src={movie.poster_url || "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800"} 
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                alt={movie.title}
              />

              {/* Cinematic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-100 group-hover:opacity-80 transition-opacity" />

              {/* Content Holder */}
              <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-2 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-3 backdrop-blur-sm">
                  {movie.vibe_tag || "Cinematic"}
                </span>
                <h3 className="text-2xl font-bold leading-tight mb-4 drop-shadow-lg">{movie.title}</h3>
                
                {/* Action Buttons (Visible on Hover) */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  <button className="p-3 bg-white text-black rounded-full hover:bg-indigo-500 hover:text-white transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                  </button>
                  <button className="p-3 bg-zinc-800/80 text-white rounded-full backdrop-blur-md hover:bg-zinc-700">
                    <Info className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
