"use client";

import { useEffect, useRef, useState } from "react";



const NAV_LINKS = ["Home", "Menu", "Story", "Brew", "Visit"];

const COFFEES = [
  {
    id: 1,
    name: "Obsidian Espresso",
    desc: "Double-extracted dark roast with caramelized depth and a velvet crema finish.",
    price: "$6.50",
    temp: "HOT",
    color: "#1a0a00",
    accent: "#c8622a",
    tag: "SIGNATURE",
  },
  {
    id: 2,
    name: "Ivory Cold Brew",
    desc: "18-hour slow-steeped, silk-filtered. Served over hand-cracked crystal ice.",
    price: "$7.80",
    temp: "COLD",
    color: "#f5ede0",
    accent: "#8b5e3c",
    tag: "SEASONAL",
  },
  {
    id: 3,
    name: "Ember Flat White",
    desc: "Single-origin micro-lot bean with steamed oat milk and smoky honey drizzle.",
    price: "$8.20",
    temp: "HOT",
    color: "#2d1407",
    accent: "#e8a45a",
    tag: "AWARD",
  },
  {
    id: 4,
    name: "Midnight Cortado",
    desc: "Ratio-perfect espresso to warm milk. The minimalist's luxury.",
    price: "$5.90",
    temp: "HOT",
    color: "#120800",
    accent: "#d4824e",
    tag: "CLASSIC",
  },
];

const STATS = [
  { value: "2009", label: "Founded" },
  { value: "47+", label: "Origin Countries" },
  { value: "1.2M", label: "Cups Served" },
  { value: "03", label: "Roast Houses" },
];

const PROCESS = [
  {
    step: "01",
    title: "Source",
    desc: "Direct-trade relationships with 200+ farms across three continents.",
  },
  {
    step: "02",
    title: "Roast",
    desc: "Drum-roasted in small 12kg batches. Each bean tracked to its peak profile.",
  },
  {
    step: "03",
    title: "Brew",
    desc: "Precision extraction — temperature, pressure, and time held to the gram.",
  },
  {
    step: "04",
    title: "Serve",
    desc: "Poured with intention. Every cup a ceremony.",
  },
];

// ── Steam SVG ──────────────────────────────────────────────────────────────
function Steam() {
  return (
    <svg
      className="absolute -top-14 left-1/2 -translate-x-1/2"
      width="60"
      height="56"
      viewBox="0 0 60 56"
      fill="none"
    >
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${10 + i * 20} 56 Q${14 + i * 20} 40 ${10 + i * 20} 28 Q${6 + i * 20} 16 ${10 + i * 20} 0`}
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="2"
          strokeLinecap="round"
          className="steam-path"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </svg>
  );
}

// ── Bean SVG ───────────────────────────────────────────────────────────────
function CoffeeBean({
  size = 32,
  opacity = 0.12,
  rotate = 0,
}: {
  size?: number;
  opacity?: number;
  rotate?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      style={{ opacity, transform: `rotate(${rotate}deg)` }}
    >
      <ellipse cx="16" cy="16" rx="12" ry="8" fill="#c8622a" />
      <path
        d="M16 8 Q20 16 16 24"
        stroke="#7a3a18"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ── Cursor Dot ─────────────────────────────────────────────────────────────
function CursorDot() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      dotRef.current!.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
      ringRef.current!.style.transform = `translate(${x - 16}px, ${y - 16}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-amber-400 z-[9999] pointer-events-none transition-transform duration-75"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-amber-400/50 z-[9998] pointer-events-none transition-transform duration-200"
      />
    </>
  );
}

// ── Scroll-reveal hook ─────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ── Reveal wrapper ─────────────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const { ref, visible } = useReveal();
  const transforms = {
    up: "translateY(40px)",
    left: "translateX(-40px)",
    right: "translateX(40px)",
  };
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transforms[direction],
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function VertrinCoffeePage() {
  const [activeMenu, setActiveMenu] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Global styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Mono:wght@300;400;500&display=swap');
        
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        
        body {
          background: #0c0500;
          color: #f5ede0;
          font-family: 'Cormorant Garamond', Georgia, serif;
          cursor: none;
          overflow-x: hidden;
        }
        
        .font-display { font-family: 'Playfair Display', Georgia, serif; }
        .font-mono-custom { font-family: 'DM Mono', monospace; }
        
        @keyframes steam {
          0%   { opacity: 0.6; transform: translateY(0)   scaleX(1); }
          50%  { opacity: 0.3; transform: translateY(-10px) scaleX(1.2); }
          100% { opacity: 0;   transform: translateY(-20px) scaleX(0.8); }
        }
        .steam-path { animation: steam 2.4s ease-in-out infinite; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-16px) rotate(4deg); }
        }
        .float { animation: float 6s ease-in-out infinite; }
        
        @keyframes drift {
          0%   { transform: translate(0, 0)   rotate(0deg); }
          33%  { transform: translate(8px, -12px) rotate(12deg); }
          66%  { transform: translate(-8px, 6px)  rotate(-8deg); }
          100% { transform: translate(0, 0)   rotate(0deg); }
        }
        .drift { animation: drift 10s ease-in-out infinite; }
        
        @keyframes grain {
          0%, 100% { transform: translate(0,0); }
          25%      { transform: translate(-1%, -1%); }
          50%      { transform: translate(1%, 1%); }
          75%      { transform: translate(-0.5%, 0.5%); }
        }
        .grain-anim { animation: grain 0.5s steps(1) infinite; }
        
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-track { animation: marquee 22s linear infinite; }
        
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .pulse-ring { animation: pulse-ring 2s ease-out infinite; }
        
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(60px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-text-1 { animation: fadeSlideUp 1s ease 0.2s both; }
        .hero-text-2 { animation: fadeSlideUp 1s ease 0.45s both; }
        .hero-text-3 { animation: fadeSlideUp 1s ease 0.7s both; }
        .hero-btn    { animation: fadeSlideUp 1s ease 0.95s both; }
        
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .rotate-slow { animation: rotateSlow 30s linear infinite; }
        
        .card-hover {
          transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.5s ease;
        }
        .card-hover:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 40px 80px rgba(0,0,0,0.6);
        }
        
        .grain-overlay {
          position: fixed; inset: 0; z-index: 9990; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E");
          opacity: 0.6;
          mix-blend-mode: overlay;
        }
        
        .text-gradient {
          background: linear-gradient(135deg, #f5ede0 0%, #e8a45a 50%, #c8622a 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0c0500; }
        ::-webkit-scrollbar-thumb { background: #c8622a; border-radius: 2px; }
      `}</style>

      {/* Grain overlay */}
      <div className="grain-overlay grain-anim" />
      <CursorDot />

      {/* ── NAVBAR ── */}
        <NAVBAR_COFFEE/>

      {/* ── HERO ── */}
        <HERO_COFFEE/>

      {/* ── MARQUEE ── */}
        <MARQUEE_COFFEE/>

      {/* ── STATS ── */}
        <STATS_COFFEE/>
      {/* ── MENU ── */}
        <MENU_COFFEE/>

      {/* ── STORY ── */}
      <section id="story" className="py-32 max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Visual side */}
          <Reveal direction="left">
            <div className="relative">
              {/* Large circle */}
              <div
                className="w-80 h-80 rounded-full mx-auto relative"
                style={{ background: "radial-gradient(circle at 40% 40%, #2d1407, #0c0500)" }}
              >
                {/* Orbiting beans */}
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${i * 90}deg) translateX(160px) rotate(-${i * 90}deg)`,
                    }}
                  >
                    <CoffeeBean size={24} opacity={0.5} rotate={i * 45} />
                  </div>
                ))}

                <div className="absolute inset-8 rounded-full flex items-center justify-center" style={{ border: "1px solid rgba(200,98,42,0.2)" }}>
                  <div className="text-center">
                    <div className="font-display text-6xl font-black text-gradient">15</div>
                    <div className="font-mono-custom text-xs tracking-widest text-amber-700/60 uppercase">Years of<br/>Craft</div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div
                className="absolute -bottom-6 -right-6 p-5 backdrop-blur-sm border border-amber-800/20"
                style={{ background: "rgba(20,8,0,0.9)" }}
              >
                <div className="font-mono-custom text-amber-600 text-xs tracking-widest mb-1">THIS MONTH</div>
                <div className="font-display text-lg font-bold text-amber-100">Burundi Kibira</div>
                <div className="font-mono-custom text-amber-700/50 text-xs">Washed · Light Roast</div>
              </div>
            </div>
          </Reveal>

          {/* Text side */}
          <Reveal direction="right">
            <div>
              <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-6">
                ◈ Our Story
              </div>
              <h2 className="font-display text-6xl font-black leading-none text-amber-100 mb-8">
                Obsession
                <br />
                <em className="text-amber-600">over</em>
                <br />
                Convenience.
              </h2>
              <p className="text-amber-200/50 text-xl leading-relaxed mb-6" style={{ fontStyle: "italic" }}>
                Vertrin was born from frustration — a world full of coffee, and so little of it worth drinking. We set out to change that with fanatical attention to every variable.
              </p>
              <p className="text-amber-200/40 leading-relaxed mb-10">
                From the elevation of the farm to the seconds of extraction, we obsess over what most overlook. Not because it's profitable, but because we genuinely cannot settle for less.
              </p>
              <button className="font-mono-custom text-sm tracking-widest uppercase px-10 py-4 border border-amber-600/50 text-amber-400 hover:bg-amber-600 hover:text-amber-950 transition-all duration-300">
                Read Full Story →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section
        id="brew"
        className="py-32"
        style={{ background: "linear-gradient(180deg, #0c0500 0%, #110700 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <Reveal>
            <div className="text-center mb-20">
              <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-4">
                ◈ How We Work
              </div>
              <h2 className="font-display text-6xl font-black text-amber-100">The Process</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.15}>
                <div className="relative group">
                  {/* Connector line */}
                  {i < PROCESS.length - 1 && (
                    <div
                      className="hidden lg:block absolute top-10 left-full w-full h-px -translate-y-1/2 z-0"
                      style={{ background: "linear-gradient(90deg, rgba(200,98,42,0.4), transparent)" }}
                    />
                  )}

                  <div className="relative z-10">
                    <div className="font-display text-6xl font-black text-amber-900/40 mb-4 group-hover:text-amber-700/60 transition-colors duration-500">
                      {p.step}
                    </div>
                    <div
                      className="w-12 h-px mb-6 transition-all duration-500 group-hover:w-20"
                      style={{ background: "linear-gradient(90deg, #c8622a, transparent)" }}
                    />
                    <h3 className="font-display text-2xl font-bold text-amber-100 mb-3">
                      {p.title}
                    </h3>
                    <p className="text-amber-200/40 leading-relaxed text-sm" style={{ fontStyle: "italic" }}>
                      {p.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section
        id="visit"
        className="py-40 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse at center, #1f0c04 0%, #0c0500 100%)" }}
      >
        {/* Giant background text */}
        <div
          className="absolute inset-0 flex items-center justify-center font-display text-[20vw] font-black text-amber-950/20 select-none pointer-events-none leading-none"
        >
          VERTRIN
        </div>

        {/* Beans */}
        <div className="absolute top-0 left-0 drift">
          <CoffeeBean size={120} opacity={0.06} rotate={20} />
        </div>
        <div className="absolute bottom-0 right-0 drift" style={{ animationDelay: "3s" }}>
          <CoffeeBean size={180} opacity={0.04} rotate={-40} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
          <Reveal>
            <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-8">
              ◈ Find Us
            </div>
            <h2 className="font-display text-7xl font-black leading-none text-amber-100 mb-8">
              Come taste
              <br />
              <em className="text-gradient">for yourself.</em>
            </h2>
            <p className="text-amber-200/50 text-xl mb-14" style={{ fontStyle: "italic" }}>
              Three locations. One obsession. Open every morning from 6AM until the last bean is ground.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="font-mono-custom text-sm tracking-widest uppercase px-12 py-5 bg-amber-600 text-amber-950 hover:bg-amber-400 font-medium transition-all duration-300 hover:scale-105">
                Find a Location
              </button>
              <button className="font-mono-custom text-sm tracking-widest uppercase px-12 py-5 border border-amber-700/40 text-amber-500 hover:border-amber-500 transition-all duration-300">
                Book a Table
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-16 border-t border-amber-900/20"
        style={{ background: "#080400" }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-700 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-300" />
              </div>
              <span className="font-display text-lg font-bold tracking-widest uppercase text-amber-200/60" style={{ letterSpacing: "0.3em" }}>
                Vertrin
              </span>
            </div>

            {/* Links */}
            <div className="flex gap-10">
              {["Instagram", "Twitter", "Newsletter"].map((l) => (
                <a key={l} href="#" className="font-mono-custom text-xs tracking-widest uppercase text-amber-700/40 hover:text-amber-500 transition-colors duration-300">
                  {l}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="font-mono-custom text-xs text-amber-900/50 tracking-widest">
              © 2026 Vertrin Coffee
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}