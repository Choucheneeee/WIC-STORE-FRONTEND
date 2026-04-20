import React from 'react'

function page() {
  const PROCESS = [
  {
    step: "01",
    title: "Source",
    desc: "Direct-trade relationships with 200+ farms across three continents.",
  },
  {
    step: "02",
    title: "Roast",
    desc: "Drum-roasted in small 12kg batches. Each bean tracked to its peak profile.",
  },
  {
    step: "03",
    title: "Brew",
    desc: "Precision extraction — temperature, pressure, and time held to the gram.",
  },
  {
    step: "04",
    title: "Serve",
    desc: "Poured with intention. Every cup a ceremony.",
  },
];
  return (
    <section
        id="brew"
        className="py-32"
        style={{ background: "linear-gradient(180deg, #0c0500 0%, #110700 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
              <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-4">
                ◈ How We Work
              </div>
              <h2 className="font-display text-6xl font-black text-amber-100">The Process</h2>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS.map((p, i) => (
                <div className="relative group">
                  {/* Connector line */}
                  {i < PROCESS.length - 1 && (
                    <div
                      className="hidden lg:block absolute top-10 left-full w-full h-px -translate-y-1/2 z-0"
                      style={{ background: "linear-gradient(90deg, rgba(200,98,42,0.4), transparent)" }}
                    />
                  )}

                  <div className="relative z-10">
                    <div className="font-display text-6xl font-black text-amber-900/40 mb-4 group-hover:text-amber-700/60 transition-colors duration-500">
                      {p.step}
                    </div>
                    <div
                      className="w-12 h-px mb-6 transition-all duration-500 group-hover:w-20"
                      style={{ background: "linear-gradient(90deg, #c8622a, transparent)" }}
                    />
                    <h3 className="font-display text-2xl font-bold text-amber-100 mb-3">
                      {p.title}
                    </h3>
                    <p className="text-amber-200/40 leading-relaxed text-sm" style={{ fontStyle: "italic" }}>
                      {p.desc}
                    </p>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default page