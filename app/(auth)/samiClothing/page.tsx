"use client";
 
import { useEffect, useRef, useState } from "react";

import  HERO  from "@/components/HERO/page";
import MobileMenu from "@/components/MobileMenu/page";
import MARQUEE from "@/components/MARQUEE/page";
import COLLECTIONS from "@/components/COLLECTIONS/page";
import PRODUCTS from "@/components/PRODUCTS/page";
import EDITORIAL_BANNER from "@/components/EDITORIAL_BANNER/page";
import NEWSLETTER from "@/components/NEWSLETTER/page";
import FOOTER from "@/components/FOOTER/page";


const products = [
  {
    id: 1,
    name: "Obsidian Coat",
    price: "$420",
    tag: "NEW",
    color: "bg-stone-900",
    accent: "#c8a96e",
    img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&q=80",
  },
  {
    id: 2,
    name: "Ivory Drape",
    price: "$285",
    tag: "BESTSELLER",
    color: "bg-stone-100",
    accent: "#1a1a1a",
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
  },
  {
    id: 3,
    name: "Taupe Minimal Set",
    price: "$360",
    tag: "LIMITED",
    color: "bg-amber-50",
    accent: "#7c6f5e",
    img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80",
  },
  {
    id: 4,
    name: "Shadow Blazer",
    price: "$530",
    tag: "EXCLUSIVE",
    color: "bg-zinc-800",
    accent: "#e8d5b7",
    img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80",
  },
];
 
const collections = [
  {
    title: "VOID",
    sub: "Dark Essentials",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80",
  },
  {
    title: "LUMIÈRE",
    sub: "Light & Air",
    img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
  },
  {
    title: "TERRE",
    sub: "Earth Tones",
    img: "https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&q=80",
  },
];
 
export default function VertrinPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isMagnified, setIsMagnified] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
 
  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 100);
 
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
 
    const handleMouse = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
 
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);
 
const navOpaque = scrollY > 60;

const NAV = () => (
  <nav className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${navOpaque ? 'bg-black bg-opacity-80 backdrop-blur-md' : 'bg-transparent'}`}>
    <div className="flex items-center justify-between px-8 md:px-16 py-6">
      <div className="font-serif text-xl tracking-widest text-stone-100">VERTRIN</div>
      <div className="hidden md:flex items-center gap-8">
        {["Collections", "New Arrivals", "Lookbook", "About"].map((item) => (
          <a key={item} href="#" className="nav-link text-stone-300 hover:text-white">
            {item}
          </a>
        ))}
      </div>
      <button
        className="md:hidden text-stone-300 hover:text-white"
        onClick={() => setMenuOpen(!menuOpen)}
        onMouseEnter={() => setIsMagnified(true)}
        onMouseLeave={() => setIsMagnified(false)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 12h18M3 6h18M3 18h18"/>
        </svg>
      </button>
    </div>
  </nav>
);



return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Barlow+Condensed:wght@200;300;400;500&display=swap');
 
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
 
        :root {
          --gold: #c8a96e;
          --bone: #f5f0e8;
          --ink: #0f0f0f;
          --ash: #8a8580;
        }
 
        html { scroll-behavior: smooth; }
 
        body {
          background: var(--ink);
          color: var(--bone);
          font-family: 'Barlow Condensed', sans-serif;
          cursor: none;
          overflow-x: hidden;
        }
 
        .font-serif { font-family: 'Cormorant Garamond', serif; }
 
        /* Custom cursor */
        .cursor-dot {
          position: fixed;
          width: 8px; height: 8px;
          background: var(--gold);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transition: transform 0.15s ease, width 0.2s ease, height 0.2s ease, background 0.2s ease;
          transform: translate(-50%, -50%);
        }
        .cursor-dot.magnified {
          width: 48px; height: 48px;
          background: transparent;
          border: 1px solid var(--gold);
        }
        .cursor-ring {
          position: fixed;
          width: 36px; height: 36px;
          border: 1px solid rgba(200,169,110,0.4);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transform: translate(-50%, -50%);
          transition: transform 0.4s cubic-bezier(0.17, 0.55, 0.55, 1), width 0.3s ease, height 0.3s ease, opacity 0.3s;
        }
 
        /* Scrollbar */
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: var(--gold); }
 
        /* Hero text animations */
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes lineGrow {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-1%, -1%); }
          20% { transform: translate(1%, 1%); }
          30% { transform: translate(-1%, 1%); }
          40% { transform: translate(1%, -1%); }
          50% { transform: translate(-1%, 0); }
          60% { transform: translate(1%, 0); }
          70% { transform: translate(0, 1%); }
          80% { transform: translate(0, -1%); }
          90% { transform: translate(-1%, 1%); }
        }
        @keyframes borderPulse {
          0%, 100% { border-color: rgba(200,169,110,0.3); }
          50% { border-color: rgba(200,169,110,0.8); }
        }
        @keyframes countUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
 
        .hero-title-1 {
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
        }
        .hero-title-2 {
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
        }
        .hero-sub {
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both;
        }
        .hero-cta {
          animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.8s both;
        }
        .hero-line {
          animation: lineGrow 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
          transform-origin: left;
        }
 
        .marquee-track {
          display: flex;
          animation: marquee 18s linear infinite;
          width: max-content;
        }
 
        .grain-overlay {
          position: fixed;
          inset: -50%;
          width: 200%; height: 200%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.035;
          pointer-events: none;
          z-index: 1000;
          animation: grain 0.5s steps(2) infinite;
        }
 
        .gold-shimmer {
          background: linear-gradient(90deg, var(--gold) 0%, #f0d99a 50%, var(--gold) 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 3s linear infinite;
        }
 
        .product-card {
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .product-card:hover {
          transform: translateY(-8px);
        }
        .product-img-wrap {
          overflow: hidden;
        }
        .product-img-wrap img {
          transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .product-card:hover .product-img-wrap img {
          transform: scale(1.08);
        }
 
        .coll-card {
          overflow: hidden;
          position: relative;
        }
        .coll-card img {
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .coll-card:hover img {
          transform: scale(1.06);
        }
        .coll-overlay {
          transition: opacity 0.4s ease;
          opacity: 0.5;
        }
        .coll-card:hover .coll-overlay {
          opacity: 0.7;
        }
 
        .nav-link {
          position: relative;
          letter-spacing: 0.15em;
          font-size: 0.75rem;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0;
          width: 0; height: 1px;
          background: var(--gold);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after { width: 100%; }
 
        .btn-gold {
          position: relative;
          overflow: hidden;
          background: transparent;
          border: 1px solid var(--gold);
          color: var(--gold);
          letter-spacing: 0.2em;
          transition: color 0.3s ease;
        }
        .btn-gold::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--gold);
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 0;
        }
        .btn-gold:hover::before { transform: translateX(0); }
        .btn-gold:hover { color: var(--ink); }
        .btn-gold span { position: relative; z-index: 1; }
 
        .btn-inv {
          position: relative;
          overflow: hidden;
          background: var(--gold);
          color: var(--ink);
          letter-spacing: 0.2em;
          transition: color 0.3s ease;
        }
        .btn-inv::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--bone);
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 0;
        }
        .btn-inv:hover::before { transform: translateX(0); }
        .btn-inv span { position: relative; z-index: 1; }
 
        .stat-card {
          animation: countUp 0.8s ease both;
        }
        .stat-card:nth-child(2) { animation-delay: 0.15s; }
        .stat-card:nth-child(3) { animation-delay: 0.3s; }
 
        .scroll-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1);
        }
        .scroll-reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
 
        .pulse-border {
          animation: borderPulse 2.5s ease infinite;
        }
 
        .hero-img {
          animation: float 6s ease-in-out infinite;
        }
 
        .tag-badge {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          font-weight: 500;
        }
 
        /* Mobile menu */
        .mobile-menu {
          transform: translateX(100%);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mobile-menu.open {
          transform: translateX(0);
        }
 
        input:focus { outline: none; }
      `}</style>
 
      {/* Grain overlay */}
      <div className="grain-overlay" />
 
      {/* Custom cursor */}
      <div
        className={`cursor-dot ${isMagnified ? "magnified" : ""}`}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />
      <div
        className="cursor-ring"
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />
 
      {/* NAV */}
      <NAV/>
 
      {/* Mobile Menu */}
      <MobileMenu/>
 
      {/* ─── HERO ─── */}
      <HERO/>
 
      {/* ─── MARQUEE ─── */}
      <MARQUEE/>
 
      {/* ─── COLLECTIONS ─── */}
      <COLLECTIONS/>
 
      {/* ─── PRODUCTS ─── */}
       <PRODUCTS/>
 
      {/* ─── EDITORIAL BANNER ─── */}
      <EDITORIAL_BANNER/>
 
      {/* ─── NEWSLETTER ─── */}
        <NEWSLETTER/>
 
      {/* ─── FOOTER ─── */}
      <FOOTER/>
    </>
  );
}