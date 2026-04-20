'use client';
import React from 'react';

interface EditorialBannerProps {
  image?: string;
  quote?: string;
  author?: string;
}

export default function EditorialBanner({ image, quote, author }: EditorialBannerProps) {
  if (!image && !quote) return null;

  return (
    <section className="relative overflow-hidden" style={{ height: 500 }}>
      {image && <img src={image} alt="Editorial" className="w-full h-full object-cover" style={{ filter: "brightness(0.35)" }} />}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        <div className="text-xs uppercase tracking-widest mb-6" style={{ color: "var(--gold)" }}>— The Vertrin Manifesto</div>
        {quote && <h2 className="font-serif text-5xl md:text-7xl font-light text-stone-100 max-w-3xl leading-tight">"{quote}"</h2>}
        <div className="mt-8 w-24 h-px" style={{ background: "var(--gold)" }} />
        {author && <div className="mt-6 text-xs uppercase tracking-widest text-stone-400">{author}</div>}
      </div>
    </section>
  );
}