import React from 'react'

function page() {
  return (
   <div
        className="py-4 overflow-hidden border-y border-amber-900/30"
        style={{ background: "#110700" }}
      >
        <div className="marquee-track flex whitespace-nowrap gap-0">
          {Array(4).fill(null).map((_, i) =>
            ["Single Origin", "Direct Trade", "Artisan Roasted", "Ethically Sourced", "Small Batch", "Award Winning"].map((t, j) => (
              <span key={`${i}-${j}`} className="font-mono-custom text-xs tracking-[0.4em] uppercase text-amber-700/50 px-12">
                {t} <span className="text-amber-600/40">◈</span>
              </span>
            ))
          )}
        </div>
      </div>
  )
}

export default page