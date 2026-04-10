import React, { useState, useEffect } from 'react'

function NAV() {
  const [navOpaque, setNavOpaque] = useState(false)
  const [isMagnified, setIsMagnified] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setNavOpaque(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 transition-all duration-500"
        style={{
          background: navOpaque
            ? "rgba(15,15,15,0.92)"
            : "transparent",
          backdropFilter: navOpaque ? "blur(20px)" : "none",
          borderBottom: navOpaque
            ? "1px solid rgba(200,169,110,0.15)"
            : "none",
        }}
      >
        {/* Logo */}
        <div className="font-serif text-2xl tracking-widest font-light">
          <span className="gold-shimmer">VERTRIN</span>
        </div>
 
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10">
          {["Collections", "New Arrivals", "Lookbook", "About"].map((item) => (
            <a
              key={item}
              href="#"
              className="nav-link text-stone-300 hover:text-white uppercase tracking-widest font-light transition-colors"
              onMouseEnter={() => setIsMagnified(true)}
              onMouseLeave={() => setIsMagnified(false)}
            >
              {item}
            </a>
          ))}
        </div>
 
        {/* Right actions */}
        <div className="flex items-center gap-6">
          <button
            className="hidden md:block text-stone-400 hover:text-white transition-colors"
            onMouseEnter={() => setIsMagnified(true)}
            onMouseLeave={() => setIsMagnified(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>
          <button
            className="relative text-stone-400 hover:text-white transition-colors"
            onMouseEnter={() => setIsMagnified(true)}
            onMouseLeave={() => setIsMagnified(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full text-xs flex items-center justify-center" style={{ background: "var(--gold)", color: "var(--ink)", fontSize: "0.5rem" }}>2</span>
          </button>
          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block h-px w-6 bg-stone-300 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-px w-6 bg-stone-300 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 bg-stone-300 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>
  )
}

export default NAV