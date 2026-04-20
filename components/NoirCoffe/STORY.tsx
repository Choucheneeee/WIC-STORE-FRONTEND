import React from 'react'

function STORY() {
  return (
    <div><section id="story" className="py-32 overflow-hidden" style={{ background: "var(--roast)" }}>
        <div className="max-w-7xl mx-auto px-8 md:px-16 grid md:grid-cols-2 gap-24 items-center">
          {/* Left: big decorative element */}
          <div data-reveal="left" className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Concentric rings */}
              {[1, 0.75, 0.5].map((scale, i) => (
                <div key={i} className="absolute inset-0 rounded-full border"
                  style={{
                    borderColor: `rgba(200,135,42,${0.05 + i * 0.05})`,
                    transform: `scale(${scale})`,
                    margin: "auto",
                    top: 0, left: 0, right: 0, bottom: 0,
                  }} />
              ))}
              {/* Center card */}
              <div className="absolute inset-[15%] rounded-full flex flex-col items-center justify-center gap-4 text-center"
                style={{
                  background: "linear-gradient(135deg, var(--smoke), var(--espresso))",
                  border: "1px solid rgba(200,135,42,.2)",
                  boxShadow: "0 40px 80px rgba(0,0,0,.4)",
                }}>
                <div style={{ fontSize: "5rem" }}>🫘</div>
                <div>
                  <div className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}>Single Origin</div>
                  <div className="text-xs opacity-50 mt-1">Ethiopia · Colombia · Indonesia</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: text */}
          <div>
            <div data-reveal className="ornament-divider mb-6 max-w-xs">
              <span className="text-xs tracking-widest uppercase" style={{ color: "var(--amber)" }}>Our Philosophy</span>
            </div>
            <h2 data-reveal className="text-5xl md:text-6xl font-black mb-8 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Roasted with<br /><em style={{ color: "var(--gold)" }}>Intention.</em>
            </h2>
            <div data-reveal className="space-y-5 leading-relaxed opacity-60 text-base mb-10">
              <p>
                We travel to the source. Every bean in our collection was chosen by hand
                on farms where sustainable practices aren't a trend — they're a tradition
                passed down through generations.
              </p>
              <p>
                Our roasters spend weeks dialing in each profile. Not to chase a trend, 
                but to honor the natural complexity already locked inside the bean.
                We simply reveal it.
              </p>
            </div>

            <div data-reveal data-stagger className="grid grid-cols-3 gap-4">
              {[
                { icon: "🌱", label: "Organic" },
                { icon: "♻️", label: "Sustainable" },
                { icon: "🤝", label: "Fair Trade" },
              ].map(({ icon, label }) => (
                <div key={label} className="text-center p-4 rounded-2xl"
                  style={{ background: "rgba(200,135,42,.08)", border: "1px solid rgba(200,135,42,.15)" }}>
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="text-xs tracking-wider uppercase opacity-60">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section></div>
  )
}

export default STORY