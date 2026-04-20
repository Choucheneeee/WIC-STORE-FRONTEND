'use client';
import React from 'react';

interface HeroProps {
  image?: string;
  stats?: Array<{ label: string; number: string }>;
  title1?: string;
  title2?: string;
  subtitle?: string;
  ctaPrimary?: string;
  ctaSecondary?: string;
}

export default function Hero({
  image,
  stats,
  title1,
  title2,
  subtitle,
  ctaPrimary,
  ctaSecondary,
}: HeroProps) {
  // If essential content missing, don't render (optional)
  if (!image && (!stats || stats.length === 0) && !title1 && !title2) return null;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background circles – keep as is */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full" style={{ width: 600, height: 600, background: "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)", top: "10%", right: "-10%" }} />
        <div className="absolute rounded-full" style={{ width: 400, height: 400, background: "radial-gradient(circle, rgba(200,169,110,0.04) 0%, transparent 70%)", bottom: "5%", left: "5%" }} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(200,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.03) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
      </div>

      <div className="relative z-10 w-full px-8 md:px-16 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6">
          <div className="hero-line flex items-center gap-4">
            <div className="h-px flex-1 max-w-16" style={{ background: "var(--gold)" }} />
            <span className="text-xs tracking-widest uppercase font-light" style={{ color: "var(--gold)" }}>SS 2026 Collection</span>
          </div>

          {title1 && <h1 className="hero-title-1 font-serif text-7xl md:text-9xl font-light leading-none text-stone-100">{title1}</h1>}
          {title2 && <h1 className="hero-title-2 font-serif text-7xl md:text-9xl font-light leading-none italic" style={{ color: "var(--gold)" }}>{title2}</h1>}
          {subtitle && <p className="hero-sub text-stone-400 font-light text-base leading-relaxed max-w-xs tracking-wide">{subtitle}</p>}

          <div className="hero-cta flex items-center gap-4 flex-wrap">
            {ctaPrimary && (
              <button className="btn-inv px-8 py-3.5 text-xs uppercase tracking-widest font-medium">
                <span>{ctaPrimary}</span>
              </button>
            )}
            {ctaSecondary && (
              <button className="text-xs uppercase tracking-widest font-light text-stone-400 hover:text-white transition-colors flex items-center gap-2">
                <span>{ctaSecondary}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m5 12 14 0M15 6l6 6-6 6"/>
                </svg>
              </button>
            )}
          </div>

          {stats && stats.length > 0 && (
            <div className="flex gap-8 mt-4 pt-8 border-t" style={{ borderColor: "rgba(200,169,110,0.15)" }}>
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div className="font-serif text-3xl font-light" style={{ color: "var(--gold)" }}>{stat.number}</div>
                  <div className="text-xs uppercase tracking-widest text-stone-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {image && (
          <div className="relative flex justify-center md:justify-end">
            <div className="relative">
              <div className="hero-img relative overflow-hidden" style={{ width: 340, height: 480, borderRadius: "2px" }}>
                <img src={image} alt="Hero" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 60%)" }} />
              </div>
              <div className="absolute bottom-6 left-6 text-xs uppercase tracking-widest font-light" style={{ color: "var(--gold)" }}>SS — 2026</div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="text-xs uppercase tracking-widest text-stone-600">Scroll</div>
        <div className="w-px h-16 relative overflow-hidden" style={{ background: "rgba(200,169,110,0.2)" }}>
          <div className="absolute inset-x-0 top-0 h-8 animate-bounce" style={{ background: "var(--gold)" }} />
        </div>
      </div>
    </section>
  );
}