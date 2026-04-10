"use client";

import React from "react";

type CoffeeBeanProps = {
  size: number;
  opacity: number;
  rotate: number;
};

export function CoffeeBean({ size, opacity, rotate }: CoffeeBeanProps) {
  return (
    <div
      className="relative"
      style={{
        width: size,
        height: size * 0.7,
        opacity,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div
        className="rounded-full"
        style={{
          width: "100%",
          height: "100%",
          background: "radial-gradient(circle at 35% 35%, #c47d4f, #2f1507)",
          boxShadow: "inset 0 0 8px rgba(0,0,0,0.4)",
        }}
      />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
    </div>
  );
}

function Steam() {
  return (
    <div className="relative h-12 flex items-start justify-center">
      <svg viewBox="0 0 100 60" className="w-24 h-12 opacity-60">
        <path d="M20 40 Q20 20 30 10" stroke="#e8a45a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M50 40 Q50 20 60 10" stroke="#e8a45a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M80 40 Q80 20 90 10" stroke="#e8a45a" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function HeroCoffee() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 30% 60%, #1a0800 0%, #0c0500 70%)" }}
    >
      {/* Background beans */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { x: "8%", y: "15%", s: 64, r: 25, d: 0 },
          { x: "82%", y: "10%", s: 40, r: -15, d: 1 },
          { x: "75%", y: "70%", s: 96, r: 45, d: 2 },
          { x: "15%", y: "80%", s: 48, r: -30, d: 3 },
          { x: "50%", y: "5%", s: 32, r: 60, d: 4 },
          { x: "90%", y: "45%", s: 56, r: -45, d: 0 },
        ].map((b, i) => (
          <div
            key={i}
            className="absolute drift"
            style={{ left: b.x, top: b.y, animationDelay: `${b.d}s` }}
          >
            <CoffeeBean size={b.s} opacity={0.08} rotate={b.r} />
          </div>
        ))}
      </div>

      {/* Large ambient circle */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(200,98,42,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Rotating ring */}
      <div
        className="absolute right-16 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-amber-700/20 rotate-slow pointer-events-none"
        style={{ borderStyle: "dashed" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center pt-24">
        <div>
          <div className="hero-text-1 font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-8">
            ◈ Est. 2009 · Single Origin
          </div>
          <h1 className="font-display text-7xl md:text-8xl font-black leading-none mb-6 hero-text-2">
            <span className="text-gradient">Brewed</span>
            <br />
            <em className="text-amber-100">for the</em>
            <br />
            <span className="text-gradient">Ritual.</span>
          </h1>
          <p
            className="hero-text-3 text-amber-200/60 text-xl leading-relaxed max-w-md mb-12"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
          >
            Each cup is a deliberate act — sourced with precision, roasted with restraint, served with ceremony.
          </p>
          <div className="hero-btn flex items-center gap-6">
            <button className="font-mono-custom text-sm tracking-widest uppercase px-10 py-4 bg-amber-600 text-amber-950 hover:bg-amber-400 font-medium transition-all duration-300 hover:scale-105">
              Explore Menu
            </button>
            <button className="font-mono-custom text-sm tracking-widest uppercase text-amber-400/70 hover:text-amber-300 flex items-center gap-3 transition-colors duration-300">
              <span className="w-10 h-px bg-amber-600/50" />
              Our Story
            </button>
          </div>
        </div>

        {/* Hero cup visual */}
        <div className="hidden lg:flex justify-center items-center relative">
          <div className="float relative">
            {/* Cup */}
            <div className="relative mx-auto">
              <Steam />
              <div
                className="w-52 h-52 rounded-full mx-auto flex items-center justify-center shadow-2xl"
                style={{
                  background: "radial-gradient(circle at 35% 35%, #3d1a08, #1a0800)",
                  boxShadow: "0 0 80px rgba(200,98,42,0.3), inset 0 0 40px rgba(0,0,0,0.5)",
                }}
              >
                <div
                  className="w-36 h-36 rounded-full"
                  style={{
                    background: "radial-gradient(circle at 35% 35%, #4a2010, #0c0500)",
                    boxShadow: "inset 0 4px 20px rgba(200,98,42,0.2)",
                  }}
                >
                  {/* Latte art */}
                  <svg viewBox="0 0 144 144" className="w-full h-full opacity-40">
                    <ellipse cx="72" cy="72" rx="52" ry="52" fill="none" stroke="#c8622a" strokeWidth="1" />
                    <path d="M72 30 Q90 55 72 72 Q54 89 72 114" stroke="#e8a45a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                    <path d="M40 55 Q55 65 72 72 Q89 79 108 89" stroke="#c8622a" strokeWidth="1" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              {/* Saucer */}
              <div
                className="w-64 h-8 mx-auto -mt-3 rounded-full"
                style={{
                  background: "linear-gradient(180deg, #2d1407 0%, #1a0800 100%)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
                }}
              />
            </div>

            {/* Floating badge */}
            <div
              className="absolute -right-8 top-8 px-4 py-2 border border-amber-600/40 backdrop-blur-sm"
              style={{ background: "rgba(20,8,0,0.8)" }}
            >
              <div className="font-mono-custom text-amber-600 text-xs tracking-widest">SINGLE ORIGIN</div>
              <div className="font-display text-amber-200 text-sm font-bold">Ethiopia Yirgacheffe</div>
            </div>
            <div
              className="absolute -left-10 bottom-12 px-4 py-2 border border-amber-700/30 backdrop-blur-sm"
              style={{ background: "rgba(20,8,0,0.8)" }}
            >
              <div className="font-mono-custom text-amber-600 text-xs tracking-widest">ROAST LEVEL</div>
              <div className="font-display text-amber-200 text-sm font-bold">Light · 196°C</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="font-mono-custom text-amber-700/50 text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-amber-600/50 to-transparent" />
      </div>
    </section>
  );
}

export default HeroCoffee