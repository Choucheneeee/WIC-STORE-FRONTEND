import React from "react";

type Stat = { value: string; label: string };
type StatsProps = { stats?: Stat[] | string };

export default function STATS_COFFEE({ stats = [] }: StatsProps) {
  const statsArray = Array.isArray(stats) ? stats : [];
  if (statsArray.length === 0) return null;

  return (
    <section className="py-24 max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {statsArray.map((s, i) => (
          <div key={s.label} className="text-center group">
            <div className="font-display text-5xl font-black text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
              {s.value}
            </div>
            <div className="font-mono-custom text-xs tracking-widest uppercase text-amber-700/60">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}