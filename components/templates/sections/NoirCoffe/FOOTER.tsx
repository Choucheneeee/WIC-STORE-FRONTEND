import React from 'react'

function FOOTER() {
  return (
    <div><footer className="py-16 border-t" style={{ borderColor: "rgba(200,135,42,.1)" }}>
        <div className="max-w-7xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{ background: "var(--amber)" }}>☕</div>
                <span className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)" }}>
                  Noir Café
                </span>
              </div>
              <p className="text-sm leading-relaxed opacity-40 max-w-xs">
                A sanctuary for those who believe that coffee is a moment of pure presence, not a commodity.
              </p>
            </div>
            {[
              { title: "Explore", links: ["Menu", "Story", "Craft", "Events"] },
              { title: "Connect", links: ["Instagram", "Facebook", "Newsletter", "Press"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <div className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--amber)" }}>{title}</div>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm opacity-40 hover:opacity-100 transition-opacity"
                        style={{ color: "var(--cream)" }}>{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ borderColor: "rgba(200,135,42,.1)" }}>
            <div className="text-xs opacity-30">© 2025 Noir Café. All rights reserved.</div>
            <div className="text-xs opacity-30">Crafted with ☕ and intention.</div>
          </div>
        </div>
      </footer></div>
  )
}

export default FOOTER