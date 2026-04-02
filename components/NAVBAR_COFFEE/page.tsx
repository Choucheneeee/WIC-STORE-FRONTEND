"use client";
import { useState, useEffect } from "react";

const NAV_LINKS = ["Home", "About", "Features", "Contact"];

export  function NAVBAR_COFFEE() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
   <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 backdrop-blur-xl border-b border-amber-900/20"
            : "py-6"
        }`}
        style={{
          background: scrolled ? "rgba(12,5,0,0.88)" : "transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 rounded-full bg-amber-600 pulse-ring" />
              <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-amber-200" />
              </div>
            </div>
            <span
              className="font-display text-xl font-bold tracking-widest uppercase text-amber-100"
              style={{ letterSpacing: "0.3em" }}
            >
              Vertrin
            </span>
          </div>

          {/* Links */}
          <ul className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="font-mono-custom text-xs tracking-widest uppercase text-amber-200/60 hover:text-amber-300 transition-colors duration-300"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button className="font-mono-custom text-xs tracking-widest uppercase px-6 py-2.5 border border-amber-600/60 text-amber-300 hover:bg-amber-600 hover:text-amber-950 transition-all duration-300">
            Order Now
          </button>
        </div>
      </nav>
  )
}

export default NAVBAR_COFFEE