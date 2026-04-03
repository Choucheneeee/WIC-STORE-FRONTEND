"use client";

import { useEffect, useRef, useState } from "react";

import NAVBAR_COFFEE from "@/components/NAVBAR_COFFEE/page";
import HERO_COFFEE from "@/components/HERO_COFFEE/page";
import MARQUEE_COFFEE from "@/components/MARQUEE_COFFEE/page";
import STATS_COFFEE from "@/components/STATS_COFFEE/page";
import MENU_COFFEE from "@/components/MENU_COFFEE/page";
import STORY_COFFEE from "@/components/STORY_COFFEE/page";
import PROCESS_COFFEE from "@/components/PROCESS_COFFEE/page";
import CTA_BAND_COFFEE from "@/components/CTA_BAND_COFFEE/page";
import FOOTER_COFFEE from "@/components/FOOTER_COFFEE/page";  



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
        <STORY_COFFEE/>

      {/* ── PROCESS ── */}
        <PROCESS_COFFEE/>

      {/* ── CTA BAND ── */}
        <CTA_BAND_COFFEE/>

      {/* ── FOOTER ── */}
        <FOOTER_COFFEE/>
    </>
  );
}