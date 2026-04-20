import { useState } from 'react'

function MobileMenu() {
 const [menuOpen, setMenuOpen] = useState(false);
 const MobileMenu = () => (
  <div className={`mobile-menu fixed top-0 right-0 w-full h-full bg-black bg-opacity-95 z-40 flex flex-col items-center justify-center ${menuOpen ? 'open' : ''}`}>
    <button
      className="absolute top-6 right-6 text-stone-300 hover:text-white"
      onClick={() => setMenuOpen(false)}
      onMouseEnter={() => setIsMagnified(true)}
      onMouseLeave={() => setIsMagnified(false)}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 6L6 18M6 6l12 12"/>
      </svg>
    </button>
    <div className="flex flex-col gap-8 text-center">
      {["Collections", "New Arrivals", "Lookbook", "About"].map((item) => (
        <a
          key={item}
          href="#"
          className="text-2xl font-light text-stone-300 hover:text-white transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          {item}
        </a>
      ))}
    </div>
  </div>
);
  return (
    <div className={`mobile-menu fixed inset-0 z-40 flex flex-col justify-center items-center gap-8 ${menuOpen ? "open" : ""}`}
        style={{ background: "rgba(10,10,10,0.97)", backdropFilter: "blur(20px)" }}
      >
        {["Collections", "New Arrivals", "Lookbook", "About"].map((item, i) => (
          <a
            key={item}
            href="#"
            className="font-serif text-4xl font-light text-stone-200 hover:text-amber-300 transition-colors"
            style={{ animationDelay: `${i * 0.1}s` }}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}
      </div>
  )
}

export default MobileMenu

function setIsMagnified(arg0: boolean): void {
    throw new Error('Function not implemented.');
}
