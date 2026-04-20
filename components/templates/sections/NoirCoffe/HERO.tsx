'use client';

import React from 'react';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

interface HeroSliderProps {
  slides: Slide[];
  showBadge?: boolean;
  badgeText?: string;
}

export default function HeroSlider({ slides, showBadge, badgeText }: HeroSliderProps) {
  const slide = slides[0]; // use first slide for simplicity
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* background image and effects */}
      <div className="absolute inset-0 -z-10" style={{ background: `url(${slide.image}) center/cover no-repeat, var(--espresso)` }} />
      <div className="max-w-7xl mx-auto px-8 md:px-16 w-full pt-32 pb-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          {showBadge && (
            <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 rounded-full border text-xs tracking-widest uppercase"
              style={{ borderColor: "rgba(200,135,42,.3)", color: "var(--amber)" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--amber)" }} />
              {badgeText}
            </div>
          )}
          <h1 className="text-6xl md:text-8xl font-black leading-none mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
            dangerouslySetInnerHTML={{ __html: slide.title }} />
          <p className="text-lg mb-10 max-w-md leading-relaxed" style={{ color: "rgba(245,237,216,.6)" }}>
            {slide.subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={slide.ctaLink} className="relative overflow-hidden px-8 py-4 rounded-full font-medium tracking-wide shimmer-btn"
              style={{ background: "linear-gradient(135deg, var(--amber), var(--gold))", color: "var(--espresso)" }}>
              {slide.ctaText}
            </a>
            {slide.secondaryCtaText && (
              <a href={slide.secondaryCtaLink} className="px-8 py-4 rounded-full font-medium tracking-wide border"
                style={{ borderColor: "rgba(200,135,42,.4)", color: "var(--cream)" }}>
                {slide.secondaryCtaText}
              </a>
            )}
          </div>
        </div>
        {/* visual element */}
        <div className="relative flex items-center justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-[-20px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(200,135,42,.15) 0%, transparent 70%)", animation: "pulse-ring 3s ease-out infinite" }} />
            <div className="w-full h-full rounded-full flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, var(--roast), var(--smoke))", border: "1px solid rgba(200,135,42,.2)" }}>
              <span style={{ fontSize: "8rem" }}>☕</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}