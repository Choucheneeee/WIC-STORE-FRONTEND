// components/templates/sections/Navbar.tsx
'use client';
import { useState, useEffect } from 'react';
import { useDesign } from '@/context/DesignContext';

interface NavbarProps {
  logo?: string;
  links?: string[];
  design?: any;
}

export default function Navbar({ logo, links, design: propDesign }: NavbarProps) {
  const contextDesign = useDesign();
  const design = propDesign || contextDesign;

  const [navOpaque, setNavOpaque] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setNavOpaque(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!logo && (!links || links.length === 0)) return null;

  // Extract design tokens with fallbacks
  const bgOpaque = design?.colors?.secondary || '#0F0F0F';
  const borderColor = design?.colors?.primary || '#C8A96E';
  const logoColor = design?.colors?.primary || '#C8A96E';
  const linkColor = design?.colors?.textLight || '#A3A3A3';
  const linkHoverColor = design?.colors?.primary || '#C8A96E';
  const iconColor = design?.colors?.textLight || '#A3A3A3';
  const iconHoverColor = design?.colors?.primary || '#C8A96E';
  const cartBadgeBg = design?.colors?.primary || '#C8A96E';
  const cartBadgeText = design?.colors?.secondary || '#0F0F0F';
  const headingFont = design?.typography?.headingFont || "'Cormorant Garamond', serif";

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 transition-all duration-500"
      style={{
        background: navOpaque ? `rgba(15,15,15,0.92)` : "transparent",
        backdropFilter: navOpaque ? "blur(20px)" : "none",
        borderBottom: navOpaque ? `1px solid ${borderColor}26` : "none",
      }}
    >
      <div className="font-serif text-2xl tracking-widest font-light" style={{ fontFamily: headingFont, color: logoColor }}>
        <span className="gold-shimmer">{logo}</span>
      </div>
      {links && links.length > 0 && (
        <div className="hidden md:flex items-center gap-10">
          {links.map((item) => (
            <a
              key={item}
              href="#"
              className="uppercase tracking-widest font-light transition-colors"
              style={{ color: linkColor }}
              onMouseEnter={(e) => e.currentTarget.style.color = linkHoverColor}
              onMouseLeave={(e) => e.currentTarget.style.color = linkColor}
            >
              {item}
            </a>
          ))}
        </div>
      )}
      <div className="flex items-center gap-6">
        <button
          className="hidden md:block transition-colors"
          style={{ color: iconColor }}
          onMouseEnter={(e) => e.currentTarget.style.color = iconHoverColor}
          onMouseLeave={(e) => e.currentTarget.style.color = iconColor}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </button>
        <button
          className="relative transition-colors"
          style={{ color: iconColor }}
          onMouseEnter={(e) => e.currentTarget.style.color = iconHoverColor}
          onMouseLeave={(e) => e.currentTarget.style.color = iconColor}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          <span
            className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full text-xs flex items-center justify-center"
            style={{ background: cartBadgeBg, color: cartBadgeText, fontSize: "0.5rem" }}
          >2</span>
        </button>
        <button className="md:hidden flex flex-col gap-1.5" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`block h-px w-6 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} style={{ background: iconColor }} />
          <span className={`block h-px w-6 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} style={{ background: iconColor }} />
          <span className={`block h-px w-6 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} style={{ background: iconColor }} />
        </button>
      </div>
    </nav>
  );
}