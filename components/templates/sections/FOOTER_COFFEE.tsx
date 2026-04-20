import React from "react";

type FooterProps = { brand?: string; links?: string[] | string };

export default function FOOTER_COFFEE({ brand = "Vertrin", links = [] }: FooterProps) {
  const linksArray = Array.isArray(links) ? links : [];

  return (
    <footer className="py-12 border-t border-amber-900/30" style={{ background: "#0c0500" }}>
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display text-amber-100 tracking-widest uppercase text-sm">{brand}</div>
        <div className="flex gap-8">
          {linksArray.map((link) => (
            <a key={link} href="#" className="font-mono-custom text-xs text-amber-700/50 hover:text-amber-400 transition-colors">
              {link}
            </a>
          ))}
        </div>
        <div className="font-mono-custom text-xs text-amber-700/40">© {new Date().getFullYear()} — All rights reserved</div>
      </div>
    </footer>
  );
}