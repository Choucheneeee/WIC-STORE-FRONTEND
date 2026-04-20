import React from 'react'

function page() {
  return (
     <footer
        className="py-16 border-t border-amber-900/20"
        style={{ background: "#080400" }}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-amber-700 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-300" />
              </div>
              <span className="font-display text-lg font-bold tracking-widest uppercase text-amber-200/60" style={{ letterSpacing: "0.3em" }}>
                Vertrin
              </span>
            </div>

            {/* Links */}
            <div className="flex gap-10">
              {["Instagram", "Twitter", "Newsletter"].map((l) => (
                <a key={l} href="#" className="font-mono-custom text-xs tracking-widest uppercase text-amber-700/40 hover:text-amber-500 transition-colors duration-300">
                  {l}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="font-mono-custom text-xs text-amber-900/50 tracking-widest">
              © 2026 Vertrin Coffee
            </div>
          </div>
        </div>
      </footer>
  )
}

export default page