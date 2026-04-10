import React from "react";

type MarqueeProps = {
  items?: string[] | string;
};

export default function MARQUEE_COFFEE({ items = [] }: MarqueeProps) {
  const itemsArray = Array.isArray(items) ? items : [];
  if (itemsArray.length === 0) return null;

  return (
    <div className="py-4 overflow-hidden border-y border-amber-900/30" style={{ background: "#110700" }}>
      <div className="marquee-track flex whitespace-nowrap gap-0">
        {Array(4).fill(null).map((_, i) =>
          itemsArray.map((t, j) => (
            <span key={`${i}-${j}`} className="font-mono-custom text-xs tracking-[0.4em] uppercase text-amber-700/50 px-12">
              {t} <span className="text-amber-600/40">◈</span>
            </span>
          ))
        )}
      </div>
    </div>
  );
}