import React from 'react'

function Navbar() {
  return (
    <div><nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-6"
        style={{ background: "linear-gradient(to bottom, rgba(26,15,10,.95), transparent)" }}>
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-full border-2 opacity-50 pulse-ring"
              style={{ borderColor: "var(--amber)" }} />
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
              style={{ background: "var(--amber)" }}>☕</div>
          </div>
          <span className="font-bold tracking-widest text-sm uppercase"
            style={{ color: "var(--gold)", fontFamily: "'Playfair Display', serif" }}>
            Noir Café
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {["Menu", "Story", "Craft", "Find Us"].map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="nav-link">{l}</a>
          ))}
        </div>

        <button className="relative overflow-hidden px-6 py-2.5 rounded-full text-sm font-medium tracking-wider shimmer-btn"
          style={{
            background: "linear-gradient(135deg, var(--amber), var(--gold))",
            color: "var(--espresso)",
          }}>
          Reserve a Table
        </button>
      </nav></div>
  )
}

export default Navbar