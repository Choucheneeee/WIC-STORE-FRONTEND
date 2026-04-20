import React, { useState } from 'react'



function MENUU() {
      const [menuHovered, setMenuHovered] = useState<number | null>(null);
    
    const MENU = [
      {
        id: 1,
        name: "Espresso Noir",
        desc: "Double-shot dark roast, velvet crema, pure intensity.",
        price: "3.50",
        tag: "Signature",
        emoji: "☕",
      },
      {
        id: 2,
        name: "Latte Dorado",
        desc: "Silky oat milk, single-origin Ethiopia, golden honey finish.",
        price: "5.20",
        tag: "Bestseller",
        emoji: "🥛",
      },
      {
        id: 3,
        name: "Cold Bloom",
        desc: "18-hour cold brew, jasmine infusion, served over crystal ice.",
        price: "6.00",
        tag: "Seasonal",
        emoji: "🧊",
      },
      {
        id: 4,
        name: "Cortado Sol",
        desc: "Equal parts espresso & warm milk, Spanish craft tradition.",
        price: "4.50",
        tag: "Classic",
        emoji: "🌞",
      },
      {
        id: 5,
        name: "Matcha Mist",
        desc: "Ceremonial grade matcha, steamed almond milk, rose syrup.",
        price: "5.80",
        tag: "Vegan",
        emoji: "🍵",
      },
      {
        id: 6,
        name: "Caramel Nocturne",
        desc: "Dark espresso, salted caramel, topped with vanilla foam.",
        price: "6.50",
        tag: "Indulgent",
        emoji: "🍮",
      },
    ];
    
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
    <div> <section id="menu" className="py-32 max-w-7xl mx-auto px-8 md:px-16">
        <div className="text-center mb-20">
          <div data-reveal className="ornament-divider mb-6 max-w-xs mx-auto">
            <span className="text-xs tracking-widest uppercase" style={{ color: "var(--amber)" }}>Curated Selection</span>
          </div>
          <h2 data-reveal className="text-5xl md:text-7xl font-black mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            The <em style={{ color: "var(--gold)" }}>Menu</em>
          </h2>
          <p data-reveal className="text-lg max-w-lg mx-auto opacity-50 leading-relaxed">
            Each creation is a conversation between terroir, technique, and taste.
          </p>
        </div>

        <div data-reveal data-stagger
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENU.map((item) => (
            <div key={item.id}
              className="menu-card"
              onMouseEnter={() => setMenuHovered(item.id)}
              onMouseLeave={() => setMenuHovered(null)}>
              {/* Tag */}
              <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs tracking-wider uppercase"
                style={{ background: "rgba(200,135,42,.2)", color: "var(--gold)" }}>
                {item.tag}
              </span>

              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)" }}>
                    {item.name}
                  </h3>
                </div>
                <div className="text-2xl font-black" style={{ color: "var(--gold)", fontFamily: "'Playfair Display', serif" }}>
                  €{item.price}
                </div>
              </div>

              <p className="text-sm leading-relaxed opacity-60 mb-6">{item.desc}</p>

              <button
                className="w-full py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-300"
                style={{
                  background: menuHovered === item.id
                    ? "linear-gradient(135deg, var(--amber), var(--gold))"
                    : "rgba(200,135,42,.1)",
                  color: menuHovered === item.id ? "var(--espresso)" : "var(--amber)",
                  border: "1px solid rgba(200,135,42,.3)",
                }}>
                Order Now
              </button>
            </div>
          ))}
        </div>
      </section></div>
  )
}

export default MENUU