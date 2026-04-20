import React from 'react'

function page() {
  return (
    <footer className="border-t px-8 md:px-16 pt-16 pb-10" style={{ borderColor: "rgba(200,169,110,0.12)", background: "rgba(0,0,0,0.4)" }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Logo col */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif text-3xl tracking-widest font-light mb-4">
              <span className="gold-shimmer">VERTRIN</span>
            </div>
            <p className="text-stone-600 text-xs leading-relaxed tracking-wider font-light max-w-xs">
              Atelier of refined essentials for the discerning wardrobe.
            </p>
            <div className="flex gap-5 mt-6">
              {["IG", "TW", "FB", "PT"].map((s) => (
                <a key={s} href="#" className="text-xs text-stone-600 hover:text-amber-400 transition-colors tracking-wider">
                  {s}
                </a>
              ))}
            </div>
          </div>
 
          {[
            { title: "Shop", links: ["New Arrivals", "Collections", "Sale", "Accessories", "Lookbook"] },
            { title: "Help", links: ["Sizing Guide", "Shipping", "Returns", "FAQ", "Contact"] },
            { title: "Company", links: ["About", "Atelier", "Sustainability", "Careers", "Press"] },
          ].map((col) => (
            <div key={col.title}>
              <div className="text-xs uppercase tracking-widest mb-5" style={{ color: "var(--gold)" }}>{col.title}</div>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs text-stone-500 hover:text-stone-200 transition-colors tracking-wider font-light uppercase">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
 
        <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "rgba(200,169,110,0.08)" }}>
          <div className="text-xs text-stone-700 tracking-widest font-light uppercase">
            © 2026 Vertrin. All rights reserved.
          </div>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Cookies"].map((t) => (
              <a key={t} href="#" className="text-xs text-stone-700 hover:text-stone-400 transition-colors tracking-widest uppercase">
                {t}
              </a>
            ))}
          </div>
        </div>
      </footer>
  )
}

export default page