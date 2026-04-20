'use client';
import React, { useState } from 'react';

interface Collection {
  title: string;
  sub: string;
  image: string;
}

interface CollectionsProps {
  items?: Collection[];
  title?: string;
}

export default function Collections({ items, title }: CollectionsProps) {
  const [isMagnified, setIsMagnified] = useState(false);

  if (!items || items.length === 0) return null;

  return (
    <section className="px-8 md:px-16 py-24">
      <div className="flex items-end justify-between mb-12">
        <div>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>— Chapters</div>
          {title && <h2 className="font-serif text-5xl md:text-6xl font-light text-stone-100">{title}</h2>}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((col, i) => (
          <div key={col.title} className="coll-card group relative" style={{ height: i === 1 ? 520 : 420, borderRadius: "2px" }}>
            <img src={col.image} alt={col.title} className="w-full h-full object-cover" />
            <div className="coll-overlay absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.2) 60%, transparent 100%)" }} />
            <div className="absolute bottom-0 left-0 p-8">
              <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>{col.sub}</div>
              <div className="font-serif text-4xl font-light text-white">{col.title}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}