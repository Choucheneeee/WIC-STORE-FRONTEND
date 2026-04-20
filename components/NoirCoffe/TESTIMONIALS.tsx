import React, { useEffect, useState } from 'react'

function TESTIMONIALS() {
    const [activeTestimonial, setActiveTestimonial] = useState(0);
    
    useEffect(() => {
    const t = setInterval(
      () => setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length),
      4000
    );
    return () => clearInterval(t);
  }, []);

    const TESTIMONIALS = [
      {
        name: "Amira L.",
        text: "The atmosphere is magnetic. Every sip feels like a ritual. The best coffee I've had outside of Naples.",
        city: "Paris",
      },
      {
        name: "Rafael M.",
        text: "Cortado Sol is life-changing. The beans, the craft, the warmth — it's art in a cup.",
        city: "Madrid",
      },
      {
        name: "Yuki T.",
        text: "Cold Bloom stopped me mid-street. I walked in a stranger, left a regular. No going back.",
        city: "Tokyo",
      },
    ];

  return (
    <div><section className="py-32 text-center" style={{ background: "linear-gradient(180deg, var(--roast), var(--espresso))" }}>
        <div className="max-w-4xl mx-auto px-8 md:px-16">
          <div data-reveal className="ornament-divider mb-10 max-w-xs mx-auto">
            <span className="text-xs tracking-widest uppercase" style={{ color: "var(--amber)" }}>Voices</span>
          </div>

          <div data-reveal className="relative min-h-[180px] flex items-center justify-center">
            {TESTIMONIALS.map((t, i) => (
              <div key={i}
                className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-700"
                style={{ opacity: i === activeTestimonial ? 1 : 0, transform: i === activeTestimonial ? "none" : "translateY(20px)" }}>
                <p className="text-2xl md:text-3xl italic mb-8 leading-relaxed"
                  style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)" }}>
                  "{t.text}"
                </p>
                <div>
                  <div className="font-medium" style={{ color: "var(--gold)" }}>{t.name}</div>
                  <div className="text-xs opacity-40 mt-1">{t.city}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {TESTIMONIALS.map((_, i) => (
              <button key={i}
                onClick={() => setActiveTestimonial(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === activeTestimonial ? "24px" : "8px",
                  height: "8px",
                  background: i === activeTestimonial ? "var(--amber)" : "rgba(200,135,42,.3)",
                }} />
            ))}
          </div>
        </div>
      </section></div>
  )
}

export default TESTIMONIALS