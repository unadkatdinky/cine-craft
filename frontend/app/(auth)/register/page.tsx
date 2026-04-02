"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Film, ArrowRight, Loader2, Star, Play, Eye } from "lucide-react";
import { motion, useMotionValue, animate } from "framer-motion";
import { Toaster, toast } from "react-hot-toast";

// ─── Types ────────────────────────────────────────────────────────────────────
type InputFieldProps = {
  label: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  autoComplete?: string;
};

// ─── Animation Variants ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { 
      type: "spring" as const, 
      stiffness: 260, 
      damping: 22, 
      delay: i * 0.08 
    },
  }),
};

// ─── Movie poster card data ────────────────────────────────────────────────────
const POSTER_CARDS = [
  {
    gradient: "from-rose-400/90 via-pink-500/80 to-indigo-600/90",
    title: "Blade Runner",
    year: "1982",
    rating: "8.1",
    genre: "Sci-Fi",
    rotate: "-8deg",
    x: "-60px",
    y: "20px",
    z: 0,
    delay: 0.1,
  },
  {
    gradient: "from-indigo-500/90 via-violet-500/80 to-purple-700/90",
    title: "Mulholland Dr.",
    year: "2001",
    rating: "7.9",
    genre: "Mystery",
    rotate: "2deg",
    x: "0px",
    y: "-10px",
    z: 10,
    delay: 0.25,
  },
  {
    gradient: "from-amber-400/90 via-orange-500/80 to-rose-600/90",
    title: "The Godfather",
    year: "1972",
    rating: "9.2",
    genre: "Crime",
    rotate: "10deg",
    x: "60px",
    y: "30px",
    z: 0,
    delay: 0.4,
  },
];

// ─── Floating Poster Card ─────────────────────────────────────────────────────
function PosterCard({
  card,
  index,
}: {
  card: (typeof POSTER_CARDS)[0];
  index: number;
}) {
  const y = useMotionValue(0);

  useEffect(() => {
    const controls = animate(y, [0, -10, 0], {
      duration: 3 + index * 0.7,
      repeat: Infinity,
      ease: "easeInOut",
      delay: index * 0.4,
    });
    return controls.stop;
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: card.rotate }}
      animate={{ opacity: 1, y: 0, rotate: card.rotate }}
      transition={{ type: "spring", stiffness: 180, damping: 20, delay: card.delay }}
      style={{
        y,
        rotate: card.rotate,
        x: card.x,
        zIndex: card.z + 1,
        position: "absolute",
        transformOrigin: "center center",
      }}
      whileHover={{ scale: 1.06, zIndex: 20, transition: { duration: 0.2 } }}
      className="cursor-pointer"
    >
      <div
        className={`w-[140px] h-[210px] rounded-2xl bg-gradient-to-br ${card.gradient} shadow-[0_20px_60px_rgba(0,0,0,0.25)] border border-white/20 overflow-hidden flex flex-col justify-between p-4 backdrop-blur-sm relative group`}
      >
        {/* Noise overlay */}
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "150px",
          }}
        />
        {/* Top row */}
        <div className="flex justify-between items-start z-10">
          <span className="text-[10px] font-mono text-white/70 bg-black/20 rounded-full px-2 py-0.5">
            {card.genre}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-amber-300 fill-amber-300" />
            <span className="text-[10px] text-white/90 font-semibold">{card.rating}</span>
          </div>
        </div>
        {/* Play button */}
        <div className="z-10 flex justify-center">
          <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play className="w-4 h-4 text-white fill-white" />
          </div>
        </div>
        {/* Bottom */}
        <div className="z-10">
          <p className="text-white font-bold text-sm leading-tight tracking-tight">{card.title}</p>
          <p className="text-white/50 text-[10px] mt-0.5 font-mono">{card.year}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Input Field ──────────────────────────────────────────────────────────────
function InputField({ label, type, value, onChange, placeholder, autoComplete }: InputFieldProps) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
    setHasValue(e.target.value.length > 0);
  };

  return (
    <div className="relative group">
      {/* Floating label */}
      <motion.label
        animate={{
          y: focused || hasValue ? -22 : 0,
          scale: focused || hasValue ? 0.82 : 1,
          color: focused ? "#4f46e5" : "#94a3b8",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="absolute left-4 top-3.5 text-sm font-medium text-slate-400 pointer-events-none origin-left z-10"
        style={{ transformOrigin: "left center" }}
      >
        {label}
      </motion.label>

      <input
        type={type}
        required
        value={value}
        onChange={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoComplete={autoComplete}
        className="w-full pt-5 pb-2 px-4 text-sm text-slate-800 bg-slate-50 border-0 border-b-2 rounded-t-lg focus:outline-none transition-all duration-200 font-medium placeholder-transparent"
        style={{
          borderBottomColor: focused ? "#4f46e5" : "#e2e8f0",
          background: focused ? "rgba(238, 242, 255, 0.6)" : "rgba(248, 250, 252, 0.8)",
        }}
        placeholder={placeholder}
      />
    </div>
  );
}

// ─── Left Panel ───────────────────────────────────────────────────────────────
function LeftPanel() {
  return (
    <div className="hidden lg:flex flex-col relative overflow-hidden w-[52%] min-h-screen">
      {/* Rich dark cinematic bg */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0f0c29 0%, #1a1040 30%, #24243e 60%, #0f0c29 100%)",
        }}
      />
      {/* Mesh gradient orbs */}
      <div className="absolute top-[10%] left-[20%] w-80 h-80 bg-indigo-600/30 rounded-full blur-[100px]" />
      <div className="absolute bottom-[15%] right-[10%] w-64 h-64 bg-rose-500/25 rounded-full blur-[90px]" />
      <div className="absolute top-[50%] left-[5%] w-48 h-48 bg-violet-500/20 rounded-full blur-[70px]" />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full p-12 gap-16">
        
        {/* Floating cards */}
        <div className="relative flex items-center justify-center w-full h-[280px]">
          {POSTER_CARDS.map((card, i) => (
            <PosterCard key={i} card={card} index={i} />
          ))}
        </div>

        {/* Tag line & Stats */}
        <div className="flex flex-col items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center max-w-sm"
          >
            <h2
              className="text-3xl font-bold text-white mb-4"
              style={{
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                fontFamily: "'Georgia', serif",
              }}
            >
              Find films that match your{" "}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-indigo-300">
                exact vibe.
              </span>
            </h2>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Semantic vector search. Real-time analytics. Your unique viewing footprint.
            </p>
          </motion.div>

          {/* Live stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-6"
          >
            {[
              { icon: Film, label: "120K+ films" },
              { icon: Star, label: "4.9 rating" },
              { icon: Eye, label: "2M+ users" },
            ].map(({ icon: Icon, label }, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Icon className="w-3.5 h-3.5 text-indigo-300" />
                </div>
                <span className="text-white/50 text-xs font-medium">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Inside handleRegister
const handleRegister = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    // CHANGE THIS LINE: Use the environment variable
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name: fullName, email, password }),
    });
    
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data.error || "Registration failed");
    }
    
    toast.success("Account created successfully!");
    router.push("/login?registered=true");
    
  } catch (err: any) {
    toast.error(err.message);
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="flex min-h-screen" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      {/* ── Left Panel ── */}
      <LeftPanel />

      {/* ── Right Panel ── */}
      <div
        className="flex-1 flex flex-col justify-center items-center relative overflow-y-auto overflow-x-hidden px-6 py-16"
        style={{
          background: "radial-gradient(ellipse 90% 70% at 60% 30%, #eef2ff 0%, #f8f7f4 50%, #faf9f7 100%)",
        }}
      >
        {/* Subtle ambient blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-100/60 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-rose-100/40 rounded-full blur-[70px] pointer-events-none" />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "200px",
          }}
        />

        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } } }}
          className="relative z-10 w-full max-w-sm flex flex-col my-auto"
        >
          {/* Logo */}
          <motion.div variants={fadeUp} custom={0} className="flex items-center gap-3 mb-12">
            <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl shadow-lg shadow-indigo-500/30">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">CineCraft</span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={fadeUp} custom={1} className="mb-9">
            <p className="text-xs font-semibold tracking-[0.18em] text-indigo-500 uppercase mb-2">
              Welcome to CineCraft
            </p>
            <h1
              className="text-3xl font-bold text-slate-900 leading-tight"
              style={{ letterSpacing: "-0.025em" }}
            >
              Create your account
            </h1>
            <p className="mt-2 text-sm text-slate-500 font-light leading-relaxed">
              Join 2 million cinephiles discovering films<br className="hidden sm:block" /> they'll actually love.
            </p>
          </motion.div>

          {/* The Toast Container */}
          <Toaster 
            position="top-center" 
            toastOptions={{
              style: {
                background: '#1e293b',
                color: '#fff',
                borderRadius: '12px',
                fontSize: '14px',
              }
            }} 
          />

          {/* Form */}
          <form onSubmit={handleRegister} className="flex flex-col gap-5">
            <motion.div variants={fadeUp} custom={2}>
              <InputField
                label="Full Name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Christopher Nolan"
                autoComplete="name"
              />
            </motion.div>

            <motion.div variants={fadeUp} custom={3}>
              <InputField
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@cinecraft.com"
                autoComplete="email"
              />
            </motion.div>

            <motion.div variants={fadeUp} custom={4}>
              <InputField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </motion.div>

            {/* Terms note */}
            <motion.p variants={fadeUp} custom={5} className="text-[11px] text-slate-400 leading-relaxed -mt-1">
              By creating an account, you agree to our{" "}
              <Link href="/terms" className="text-indigo-500 hover:text-indigo-700 transition-colors underline underline-offset-2">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-indigo-500 hover:text-indigo-700 transition-colors underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={fadeUp} custom={6}>
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.015, boxShadow: "0 8px 40px rgba(79,70,229,0.45)" }}
                whileTap={{ scale: 0.985 }}
                className="relative w-full group overflow-hidden rounded-xl py-3.5 text-sm font-semibold text-white disabled:opacity-55 disabled:cursor-not-allowed mt-2"
                style={{
                  background: "linear-gradient(135deg, #4f46e5 0%, #6d28d9 50%, #7c3aed 100%)",
                  boxShadow: "0 4px 28px rgba(79,70,229,0.38), 0 1px 2px rgba(0,0,0,0.08)",
                }}
              >
                {/* shimmer */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                <span className="relative flex items-center justify-center gap-2">
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </span>
              </motion.button>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div variants={fadeUp} custom={7} className="flex items-center gap-3 my-7">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[10px] text-slate-400 tracking-[0.2em] uppercase font-medium">or</span>
            <div className="flex-1 h-px bg-slate-200" />
          </motion.div>

          {/* Sign in */}
          <motion.p variants={fadeUp} custom={8} className="text-sm text-slate-500 text-center">
            Already a member?{" "}
            <Link
              href="/login"
              className="text-indigo-600 hover:text-indigo-800 font-semibold transition-colors"
            >
              Sign in
            </Link>
          </motion.p>

          {/* Footer (Moved into document flow) */}
          <motion.div variants={fadeUp} custom={9} className="mt-16 text-center">
            <p className="text-[10px] text-slate-400/70 tracking-widest uppercase">
              © 2026 CineCraft. All rights reserved.
            </p>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}