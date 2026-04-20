import React from "react";

type CtaProps = { title?: string; subtitle?: string; buttonText?: string };

export default function CTA_BAND_COFFEE({ title = "Come taste for yourself", subtitle = "Visit our locations", buttonText = "Find a cafe" }: CtaProps) {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-amber-900/20 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-8 text-center">
        <h2 className="font-display text-5xl md:text-6xl font-black text-amber-100 mb-4">{title}</h2>
        <p className="text-amber-200/60 text-xl mb-8" style={{ fontStyle: "italic" }}>{subtitle}</p>
        <button className="font-mono-custom text-sm tracking-widest uppercase px-10 py-4 bg-amber-600 text-amber-950 hover:bg-amber-400 transition-all duration-300 hover:scale-105">
          {buttonText}
        </button>
      </div>
    </section>
  );
}