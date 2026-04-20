import React from "react";
import { CoffeeBean } from "./CoffeeBean";

type StoryProps = { title?: string; description?: string; year?: number };

export default function STORY_COFFEE({ title = "Obsession over Convenience", description = "Vertrin was born from frustration...", year = 15 }: StoryProps) {
  return (
    <section id="story" className="py-32 max-w-7xl mx-auto px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="w-80 h-80 rounded-full mx-auto relative" style={{ background: "radial-gradient(circle at 40% 40%, #2d1407, #0c0500)" }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="absolute" style={{ top: "50%", left: "50%", transform: `rotate(${i * 90}deg) translateX(160px) rotate(-${i * 90}deg)` }}>
                <CoffeeBean size={24} opacity={0.5} rotate={i * 45} />
              </div>
            ))}
            <div className="absolute inset-8 rounded-full flex items-center justify-center" style={{ border: "1px solid rgba(200,98,42,0.2)" }}>
              <div className="text-center">
                <div className="font-display text-6xl font-black text-gradient">{year}</div>
                <div className="font-mono-custom text-xs tracking-widest text-amber-700/60 uppercase">Years of<br/>Craft</div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 p-5 backdrop-blur-sm border border-amber-800/20" style={{ background: "rgba(20,8,0,0.9)" }}>
            <div className="font-mono-custom text-amber-600 text-xs tracking-widest mb-1">THIS MONTH</div>
            <div className="font-display text-lg font-bold text-amber-100">Burundi Kibira</div>
            <div className="font-mono-custom text-amber-700/50 text-xs">Washed · Light Roast</div>
          </div>
        </div>
        <div>
          <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-6">◈ Our Story</div>
          <h2 className="font-display text-6xl font-black leading-none text-amber-100 mb-8">
            {title.split("\n").map((line, i) => <React.Fragment key={i}>{line}<br /></React.Fragment>)}
          </h2>
          <p className="text-amber-200/50 text-xl leading-relaxed mb-6" style={{ fontStyle: "italic" }}>{description}</p>
          <button className="font-mono-custom text-sm tracking-widest uppercase px-10 py-4 border border-amber-600/50 text-amber-400 hover:bg-amber-600 hover:text-amber-950 transition-all duration-300">
            Read Full Story →
          </button>
        </div>
      </div>
    </section>
  );
}