import React from 'react'

function FINDUS() {
  return (
    <div><section id="find-us" className="py-32 max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div data-reveal className="ornament-divider mb-6 max-w-xs">
              <span className="text-xs tracking-widest uppercase" style={{ color: "var(--amber)" }}>Location</span>
            </div>
            <h2 data-reveal className="text-5xl font-black mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Find <em style={{ color: "var(--gold)" }}>Us</em>
            </h2>

            <div data-reveal className="space-y-6">
              {[
                { icon: "📍", label: "Address", val: "12 Rue du Café Noir, Paris 75001" },
                { icon: "🕐", label: "Hours", val: "Mon–Fri 7:00–22:00 · Sat–Sun 8:00–23:00" },
                { icon: "📞", label: "Phone", val: "+33 1 23 45 67 89" },
                { icon: "✉️", label: "Email", val: "hello@noircafe.fr" },
              ].map(({ icon, label, val }) => (
                <div key={label} className="flex items-start gap-4 p-5 rounded-2xl"
                  style={{ background: "rgba(200,135,42,.06)", border: "1px solid rgba(200,135,42,.12)" }}>
                  <span className="text-xl mt-0.5">{icon}</span>
                  <div>
                    <div className="text-xs tracking-wider uppercase mb-1" style={{ color: "var(--amber)" }}>{label}</div>
                    <div className="opacity-70">{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div data-reveal="right" className="relative rounded-3xl overflow-hidden aspect-square"
            style={{ background: "linear-gradient(135deg, var(--smoke), var(--roast))", border: "1px solid rgba(200,135,42,.2)" }}>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="text-6xl">🗺️</div>
              <div className="text-center">
                <div className="font-bold text-lg mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}>
                  Paris, France
                </div>
                <div className="text-sm opacity-40">Interactive map coming soon</div>
              </div>
              <button className="mt-4 px-6 py-3 rounded-full text-sm font-medium"
                style={{ background: "var(--amber)", color: "var(--espresso)" }}>
                Get Directions
              </button>
            </div>
            {/* Grid lines decoration */}
            {[...Array(8)].map((_, i) => (
              <div key={i} className="absolute inset-x-0 border-t"
                style={{ top: `${i * 12.5}%`, borderColor: "rgba(200,135,42,.05)" }} />
            ))}
            {[...Array(8)].map((_, i) => (
              <div key={i} className="absolute inset-y-0 border-l"
                style={{ left: `${i * 12.5}%`, borderColor: "rgba(200,135,42,.05)" }} />
            ))}
          </div>
        </div>
      </section></div>
  )
}

export default FINDUS