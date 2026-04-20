"use client";
import React, { useState } from "react";
import { CoffeeBean } from "./CoffeeBean";

type CoffeeProduct = {
  id: number; name: string; temp: "HOT" | "COLD"; price: string;
  tag: string; desc?: string; color?: string; accent?: string;
};
type MenuProps = { products?: CoffeeProduct[] | string };

export default function MENU_COFFEE({ products = [] }: MenuProps) {
  const [activeMenu, setActiveMenu] = useState(0);
  const productsArray = Array.isArray(products) ? products : [];
  const filtered = productsArray.filter(c =>
    activeMenu === 0 || (activeMenu === 1 && c.temp === "HOT") || (activeMenu === 2 && c.temp === "COLD")
  );
  if (productsArray.length === 0) return null;

  return (
    <section id="menu" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #0c0500 0%, #130800 50%, #0c0500 100%)" }} />
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="flex items-end justify-between mb-16">
          <div>
            <div className="font-mono-custom text-xs tracking-[0.5em] text-amber-600 uppercase mb-4">◈ Our Selection</div>
            <h2 className="font-display text-6xl font-black text-amber-100">The Menu</h2>
          </div>
          <div className="hidden md:flex gap-4">
            {["ALL", "HOT", "COLD"].map((f, i) => (
              <button key={f} onClick={() => setActiveMenu(i)}
                className="font-mono-custom text-xs tracking-widest uppercase px-6 py-2.5 transition-all duration-300"
                style={{
                  background: activeMenu === i ? "#c8622a" : "transparent",
                  color: activeMenu === i ? "#1a0800" : "rgba(232,164,90,0.5)",
                  border: `1px solid ${activeMenu === i ? "#c8622a" : "rgba(200,98,42,0.3)"}`,
                }}>{f}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((coffee, idx) => (
            <div key={coffee.id} className="card-hover relative p-8 overflow-hidden group"
                 style={{ background: `linear-gradient(135deg, ${coffee.color || "#c8622a"}cc, rgba(12,5,0,0.9))`, border: `1px solid rgba(200,98,42,0.15)` }}>
              <span className="absolute top-6 right-6 font-mono-custom text-xs tracking-widest px-3 py-1"
                    style={{ background: `${coffee.accent || "#e8a45a"}22`, color: coffee.accent || "#e8a45a", border: `1px solid ${coffee.accent || "#e8a45a"}44` }}>
                {coffee.tag}
              </span>
              <div className="absolute bottom-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <CoffeeBean size={80} opacity={0.15} rotate={coffee.id * 30} />
              </div>
              <div className="font-mono-custom text-xs tracking-widest text-amber-700/50 mb-3 uppercase">
                {coffee.temp} · {idx % 2 === 0 ? "Espresso Based" : "Filter"}
              </div>
              <h3 className="font-display text-3xl font-bold text-amber-100 mb-3 group-hover:text-amber-300 transition-colors duration-300">
                {coffee.name}
              </h3>
              <p className="text-amber-200/50 leading-relaxed mb-8" style={{ fontStyle: "italic" }}>
                {coffee.desc || "A carefully crafted coffee."}
              </p>
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-black" style={{ color: coffee.accent || "#e8a45a" }}>{coffee.price}</span>
                <button className="font-mono-custom text-xs tracking-widest uppercase px-6 py-2.5 transition-all duration-300 hover:scale-105"
                        style={{ background: `${coffee.accent || "#e8a45a"}22`, color: coffee.accent || "#e8a45a", border: `1px solid ${coffee.accent || "#e8a45a"}55` }}>
                  Add to Order
                </button>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                   style={{ background: `linear-gradient(135deg, ${coffee.accent || "#e8a45a"}08 0%, transparent 60%)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}