import React from 'react'

function STATS() {
  return (
    <div><div className="py-8 border-y" style={{ borderColor: "rgba(200,135,42,.15)", background: "rgba(45,24,16,.4)" }}>
        <div data-reveal data-stagger
          className="max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { n: "50K+", l: "Cups Served Monthly" },
            { n: "98%", l: "Satisfaction Rate" },
            { n: "8", l: "Origin Countries" },
            { n: "15", l: "Years of Craft" },
          ].map(({ n, l }) => (
            <div key={l}>
              <div className="text-3xl font-black mb-1" style={{ color: "var(--gold)", fontFamily: "'Playfair Display', serif" }}>{n}</div>
              <div className="text-xs tracking-wider uppercase opacity-50">{l}</div>
            </div>
          ))}
        </div>
      </div></div>
  )
}

export default STATS