import React from 'react'

function page() {
  const heroRef = React.useRef<HTMLElement>(null)
  const [isMagnified, setIsMagnified] = React.useState(false)

  return (
    <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #141210 50%, #0f0e0c 100%)" }}
      >
        {/* Background circles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute rounded-full" style={{ width: 600, height: 600, background: "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)", top: "10%", right: "-10%" }} />
          <div className="absolute rounded-full" style={{ width: 400, height: 400, background: "radial-gradient(circle, rgba(200,169,110,0.04) 0%, transparent 70%)", bottom: "5%", left: "5%" }} />
          {/* Grid lines */}
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(200,169,110,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.03) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
        </div>
 
        <div className="relative z-10 w-full px-8 md:px-16 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div className="flex flex-col gap-6">
            <div className="hero-line flex items-center gap-4">
              <div className="h-px flex-1 max-w-16" style={{ background: "var(--gold)" }} />
              <span className="text-xs tracking-widest uppercase font-light" style={{ color: "var(--gold)" }}>
                SS 2026 Collection
              </span>
            </div>
 
            <div className="overflow-hidden">
              <h1 className="hero-title-1 font-serif text-7xl md:text-9xl font-light leading-none text-stone-100">
                Wear
              </h1>
            </div>
            <div className="overflow-hidden -mt-4">
              <h1 className="hero-title-2 font-serif text-7xl md:text-9xl font-light leading-none italic" style={{ color: "var(--gold)" }}>
                Silence.
              </h1>
            </div>
 
            <p className="hero-sub text-stone-400 font-light text-base leading-relaxed max-w-xs tracking-wide" style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.08em" }}>
              Garments for those who communicate through restraint. Each piece, a considered gesture.
            </p>
 
            <div className="hero-cta flex items-center gap-4 flex-wrap">
              <button
                className="btn-inv px-8 py-3.5 text-xs uppercase tracking-widest font-medium"
                onMouseEnter={() => setIsMagnified(true)}
                onMouseLeave={() => setIsMagnified(false)}
              >
                <span>Explore Collection</span>
              </button>
              <button
                className="text-xs uppercase tracking-widest font-light text-stone-400 hover:text-white transition-colors flex items-center gap-2"
                onMouseEnter={() => setIsMagnified(true)}
                onMouseLeave={() => setIsMagnified(false)}
              >
                <span>Lookbook</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m5 12 14 0M15 6l6 6-6 6"/>
                </svg>
              </button>
            </div>
 
            {/* Stats */}
            <div className="flex gap-8 mt-4 pt-8 border-t" style={{ borderColor: "rgba(200,169,110,0.15)" }}>
              {[["140+", "Pieces"], ["32", "Countries"], ["12", "Years"]].map(([num, label]) => (
                <div key={label} className="stat-card">
                  <div className="font-serif text-3xl font-light" style={{ color: "var(--gold)" }}>{num}</div>
                  <div className="text-xs uppercase tracking-widest text-stone-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
 
          {/* Right image */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative">
              {/* Decorative frame */}
              <div
                className="absolute pulse-border"
                style={{
                  inset: "-20px",
                  border: "1px solid rgba(200,169,110,0.3)",
                  borderRadius: "2px",
                  pointerEvents: "none",
                }}
              />
              <div className="hero-img relative overflow-hidden" style={{ width: 340, height: 480, borderRadius: "2px" }}>
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=680&q=80"
                  alt="Hero"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 60%)" }} />
              </div>
              {/* Corner label */}
              <div
                className="absolute bottom-6 left-6 text-xs uppercase tracking-widest font-light"
                style={{ color: "var(--gold)" }}
              >
                SS — 2026
              </div>
            </div>
          </div>
        </div>
 
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="text-xs uppercase tracking-widest text-stone-600">Scroll</div>
          <div className="w-px h-16 relative overflow-hidden" style={{ background: "rgba(200,169,110,0.2)" }}>
            <div className="absolute inset-x-0 top-0 h-8 animate-bounce" style={{ background: "var(--gold)" }} />
          </div>
        </div>
      </section>
  )
}

export default page