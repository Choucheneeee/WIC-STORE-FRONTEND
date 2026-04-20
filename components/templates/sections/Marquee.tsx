'use client';
import React from 'react';

interface MarqueeProps {
  items?: string[];
}

export default function Marquee({ items }: MarqueeProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="overflow-hidden py-5 border-y" style={{ borderColor: "rgba(200,169,110,0.15)", background: "rgba(200,169,110,0.03)" }}>
      <div className="marquee-track">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 pr-12">
            {items.map((t) => (
              <span key={t} className="flex items-center gap-12 text-xs uppercase tracking-widest font-light text-stone-500 whitespace-nowrap">
                {t}
                <span style={{ color: "var(--gold)" }}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}