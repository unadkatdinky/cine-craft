"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Film } from "lucide-react";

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
    <div className="min-h-screen bg-zinc-950 text-white p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">My Vault</h1>
        <p className="text-zinc-400 mb-10">Private data loaded directly from PostgreSQL via Go.</p>
        
        <div className="grid gap-4">
          {watchlist.map((movie) => (
            <div key={movie.id} className="p-6 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-between hover:bg-zinc-800 transition-colors cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center">
                  <Film className="w-5 h-5 text-indigo-400" />
                </div>
                <h2 className="text-xl font-medium tracking-wide">{movie.title}</h2>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-zinc-400">
                {movie.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}