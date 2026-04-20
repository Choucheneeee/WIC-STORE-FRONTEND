import React from "react";

type Step = { step: string; title: string; desc: string };
type ProcessProps = { steps?: Step[] | string };

export default function PROCESS_COFFEE({ steps = [] }: ProcessProps) {
  const stepsArray = Array.isArray(steps) ? steps : [];
  if (stepsArray.length === 0) return null;

  return (
    <section id="brew" className="py-32" style={{ background: "linear-gradient(180deg, #0c0500 0%, #110700 100%)" }}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-20">
          <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-4">◈ How We Work</div>
          <h2 className="font-display text-6xl font-black text-amber-100">The Process</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stepsArray.map((p, i) => (
            <div key={p.step} className="relative group">
              {i < stepsArray.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px -translate-y-1/2 z-0"
                     style={{ background: "linear-gradient(90deg, rgba(200,98,42,0.4), transparent)" }} />
              )}
              <div className="relative z-10">
                <div className="font-display text-6xl font-black text-amber-900/40 mb-4 group-hover:text-amber-700/60 transition-colors duration-500">{p.step}</div>
                <div className="w-12 h-px mb-6 transition-all duration-500 group-hover:w-20" style={{ background: "linear-gradient(90deg, #c8622a, transparent)" }} />
                <h3 className="font-display text-2xl font-bold text-amber-100 mb-3">{p.title}</h3>
                <p className="text-amber-200/40 leading-relaxed text-sm" style={{ fontStyle: "italic" }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}