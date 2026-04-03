import React from 'react'
import Reveal from "@/components/Reveal";
import CoffeeBean from "@/components/HERO_COFFEE/page";

function page() {
  return (
    <section
        id="visit"
        className="py-40 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse at center, #1f0c04 0%, #0c0500 100%)" }}
      >
        {/* Giant background text */}
        <div
          className="absolute inset-0 flex items-center justify-center font-display text-[20vw] font-black text-amber-950/20 select-none pointer-events-none leading-none"
        >
          VERTRIN
        </div>

        {/* Beans */}
        <div className="absolute top-0 left-0 drift">
          <CoffeeBean size={120} opacity={0.06} rotate={20} />
        </div>
        <div className="absolute bottom-0 right-0 drift" style={{ animationDelay: "3s" }}>
          <CoffeeBean size={180} opacity={0.04} rotate={-40} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
          <Reveal>
            <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-8">
              ◈ Find Us
            </div>
            <h2 className="font-display text-7xl font-black leading-none text-amber-100 mb-8">
              Come taste
              <br />
              <em className="text-gradient">for yourself.</em>
            </h2>
            <p className="text-amber-200/50 text-xl mb-14" style={{ fontStyle: "italic" }}>
              Three locations. One obsession. Open every morning from 6AM until the last bean is ground.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="font-mono-custom text-sm tracking-widest uppercase px-12 py-5 bg-amber-600 text-amber-950 hover:bg-amber-400 font-medium transition-all duration-300 hover:scale-105">
                Find a Location
              </button>
              <button className="font-mono-custom text-sm tracking-widest uppercase px-12 py-5 border border-amber-700/40 text-amber-500 hover:border-amber-500 transition-all duration-300">
                Book a Table
              </button>
            </div>
          </Reveal>
        </div>
      </section>
  )
}

export default page