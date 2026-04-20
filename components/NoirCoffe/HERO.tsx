import React, { useEffect, useRef } from 'react'

function HERO() {
    const heroRef = useRef<HTMLDivElement>(null);
    
      /* Parallax on hero */
      useEffect(() => {
        const handleScroll = () => {
          if (heroRef.current) {
            const y = window.scrollY;
            heroRef.current.style.transform = `translateY(${y * 0.3}px)`;
          }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);
  return (
    <div><section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background parallax layer */}
        <div ref={heroRef} className="absolute inset-0 -z-10"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 60% 40%, rgba(200,135,42,.12) 0%, transparent 60%),
              radial-gradient(ellipse 50% 80% at 20% 80%, rgba(45,24,16,.8) 0%, transparent 70%),
              var(--espresso)
            `,
          }}>
          {/* Ambient floating coffee beans */}
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute text-6xl select-none pointer-events-none"
              style={{
                left: `${(i * 8.3 + 5) % 100}%`,
                top: `${(i * 13.7 + 10) % 100}%`,
                animation: `floatBean ${4 + i * 0.4}s ease-in-out ${i * 0.5}s infinite`,
                fontSize: `${2 + (i % 3)}rem`,
              }}>
              ◉
            </div>
          ))}
        </div>

        {/* Decorative spinning ring */}
        <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none">
          <div className="w-full h-full rounded-full border spin-slow"
            style={{ borderColor: "rgba(200,135,42,.08)", borderWidth: "60px" }} />
        </div>

        <div className="max-w-7xl mx-auto px-8 md:px-16 w-full pt-32 pb-24 grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 rounded-full border text-xs tracking-widest uppercase"
              style={{ borderColor: "rgba(200,135,42,.3)", color: "var(--amber)" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "var(--amber)" }} />
              Open daily 7am – 10pm
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-none mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="block hero-gradient-text">Where</span>
              <span className="block italic" style={{ color: "var(--gold)" }}>Every</span>
              <span className="block hero-gradient-text">Sip Tells</span>
              <span className="block" style={{ color: "rgba(245,237,216,.4)" }}>a Story.</span>
            </h1>

            <p className="text-lg mb-10 max-w-md leading-relaxed"
              style={{ color: "rgba(245,237,216,.6)" }}>
              Single-origin beans. Slow-roasted ritual. A sanctuary for those who believe
              that coffee is not a beverage — it's a moment of pure presence.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="relative overflow-hidden px-8 py-4 rounded-full font-medium tracking-wide shimmer-btn"
                style={{
                  background: "linear-gradient(135deg, var(--amber), var(--gold))",
                  color: "var(--espresso)",
                }}>
                Explore the Menu
              </button>
              <button className="px-8 py-4 rounded-full font-medium tracking-wide border"
                style={{
                  borderColor: "rgba(200,135,42,.4)",
                  color: "var(--cream)",
                  transition: "all .3s",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--amber)";
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(200,135,42,.1)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(200,135,42,.4)";
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                }}>
                Our Story →
              </button>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer glow ring */}
              <div className="absolute inset-[-20px] rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(200,135,42,.15) 0%, transparent 70%)",
                  animation: "pulse-ring 3s ease-out infinite",
                }} />
              {/* Main circle */}
              <div className="w-full h-full rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, var(--roast), var(--smoke))",
                  border: "1px solid rgba(200,135,42,.2)",
                  boxShadow: "0 40px 80px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.05)",
                }}>
                <span style={{ fontSize: "8rem" }}>☕</span>
              </div>
              {/* Floating stat chips */}
              {[
                { label: "Blends", val: "12+", deg: -30, r: 170 },
                { label: "Countries", val: "8", deg: 60, r: 170 },
                { label: "Years", val: "15", deg: 160, r: 170 },
              ].map(({ label, val, deg, r }) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <div key={label}
                    className="absolute px-4 py-2 rounded-full text-center"
                    style={{
                      left: `calc(50% + ${Math.cos(rad) * r}px)`,
                      top: `calc(50% + ${Math.sin(rad) * r}px)`,
                      transform: "translate(-50%,-50%)",
                      background: "rgba(26,15,10,.9)",
                      border: "1px solid rgba(200,135,42,.3)",
                      backdropFilter: "blur(10px)",
                    }}>
                    <div className="text-lg font-bold" style={{ color: "var(--gold)", fontFamily: "'Playfair Display', serif" }}>{val}</div>
                    <div className="text-xs opacity-60" style={{ color: "var(--cream)" }}>{label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest uppercase" style={{ color: "var(--cream)" }}>Scroll</span>
          <div className="w-px h-12 overflow-hidden" style={{ background: "rgba(245,237,216,.2)" }}>
            <div className="w-full h-1/2 animate-bounce" style={{ background: "var(--amber)" }} />
          </div>
        </div>
      </section></div>
  )
}

export default HERO