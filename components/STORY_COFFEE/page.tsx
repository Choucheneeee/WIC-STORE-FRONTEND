import React from 'react'
import Reveal from "@/components/Reveal";
import CoffeeBean from "@/components/HERO_COFFEE/page";

function page() {
  return (
    <section id="story" className="py-32 max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Visual side */}
          <Reveal direction="left">
            <div className="relative">
              {/* Large circle */}
              <div
                className="w-80 h-80 rounded-full mx-auto relative"
                style={{ background: "radial-gradient(circle at 40% 40%, #2d1407, #0c0500)" }}
              >
                {/* Orbiting beans */}
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${i * 90}deg) translateX(160px) rotate(-${i * 90}deg)`,
                    }}
                  >
                    <CoffeeBean size={24} opacity={0.5} rotate={i * 45} />
                  </div>
                ))}

                <div className="absolute inset-8 rounded-full flex items-center justify-center" style={{ border: "1px solid rgba(200,98,42,0.2)" }}>
                  <div className="text-center">
                    <div className="font-display text-6xl font-black text-gradient">15</div>
                    <div className="font-mono-custom text-xs tracking-widest text-amber-700/60 uppercase">Years of<br/>Craft</div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div
                className="absolute -bottom-6 -right-6 p-5 backdrop-blur-sm border border-amber-800/20"
                style={{ background: "rgba(20,8,0,0.9)" }}
              >
                <div className="font-mono-custom text-amber-600 text-xs tracking-widest mb-1">THIS MONTH</div>
                <div className="font-display text-lg font-bold text-amber-100">Burundi Kibira</div>
                <div className="font-mono-custom text-amber-700/50 text-xs">Washed · Light Roast</div>
              </div>
            </div>
          </Reveal>

          {/* Text side */}
          <Reveal direction="right">
            <div>
              <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-6">
                ◈ Our Story
              </div>
              <h2 className="font-display text-6xl font-black leading-none text-amber-100 mb-8">
                Obsession
                <br />
                <em className="text-amber-600">over</em>
                <br />
                Convenience.
              </h2>
              <p className="text-amber-200/50 text-xl leading-relaxed mb-6" style={{ fontStyle: "italic" }}>
                Vertrin was born from frustration — a world full of coffee, and so little of it worth drinking. We set out to change that with fanatical attention to every variable.
              </p>
              <p className="text-amber-200/40 leading-relaxed mb-10">
                From the elevation of the farm to the seconds of extraction, we obsess over what most overlook. Not because it's profitable, but because we genuinely cannot settle for less.
              </p>
              <button className="font-mono-custom text-sm tracking-widest uppercase px-10 py-4 border border-amber-600/50 text-amber-400 hover:bg-amber-600 hover:text-amber-950 transition-all duration-300">
                Read Full Story →
              </button>
            </div>
          </Reveal>
        </div>
      </section>
  )
}

export default page