import React from 'react'

function PROCESS() {
  return (
    <section id="craft" className="py-32 max-w-7xl mx-auto px-8 md:px-16">
        <div className="text-center mb-20">
          <h2 data-reveal className="text-5xl md:text-6xl font-black mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            The <em style={{ color: "var(--gold)" }}>Craft</em>
          </h2>
          <p data-reveal className="opacity-50 max-w-md mx-auto">Four sacred steps between the mountain and your cup.</p>
        </div>

        <div data-reveal data-stagger className="grid md:grid-cols-4 gap-8">
          {[
            { step: "01", icon: "🌄", title: "Source", desc: "We visit farms at altitude, selecting only peak-harvest cherries." },
            { step: "02", icon: "🔥", title: "Roast", desc: "Small-batch drum roasting, each profile hand-crafted over weeks." },
            { step: "03", icon: "⚗️", title: "Brew", desc: "Precision extraction — temperature, pressure, and time aligned." },
            { step: "04", icon: "🌟", title: "Serve", desc: "Poured with presence. Every cup a deliberate act of care." },
          ].map(({ step, icon, title, desc }) => (
            <div key={step} className="relative group">
              {/* Connector line */}
              <div className="hidden md:block absolute top-10 left-full w-full h-px z-0"
                style={{ background: "linear-gradient(90deg, rgba(200,135,42,.3), transparent)" }} />

              <div className="relative z-10 p-8 rounded-2xl text-center group-hover:-translate-y-2 transition-transform duration-500"
                style={{ background: "linear-gradient(135deg, var(--roast), var(--smoke))", border: "1px solid rgba(200,135,42,.1)" }}>
                <div className="text-xs tracking-widest mb-4 opacity-30">{step}</div>
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}>{title}</h3>
                <p className="text-sm leading-relaxed opacity-50">{desc}</p>
              </div>
            </div>
          ))}
          
        </div>
      </section>
  )
}

export default PROCESS