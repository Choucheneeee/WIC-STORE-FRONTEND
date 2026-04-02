"use client";
import { useState } from "react";
type Product = {
  id: string
  name: string
  img: string
  price: string
  tag: string;
}

const products: Product[] = [
  { id: "1", name: "Shoe", img: "/shoe.jpg", price: "$120", tag: "New" },
  { id: "2", name: "Boot", img: "/boot.jpg", price: "$150", tag: "Best Seller" },
  { id: "3", name: "Sneaker", img: "/sneaker.jpg", price: "$110", tag: "Limited" },
];
export function PRODUCTS() {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);
  const [isMagnified, setIsMagnified] = useState(false);



  return (
    <section className="px-8 md:px-16 py-24" style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>— Featured</div>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-stone-100">
              New Arrivals
            </h2>
          </div>
        </div>
 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div
              key={p.id}
              className="product-card group"
              onMouseEnter={() => { setActiveProduct(p.id); setIsMagnified(true); }}
              onMouseLeave={() => { setActiveProduct(null); setIsMagnified(false); }}
            >
              {/* Image */}
              <div className="product-img-wrap relative mb-4" style={{ height: 380, borderRadius: "2px", background: "#1a1815" }}>
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0 flex items-end p-4 transition-opacity duration-300"
                  style={{ opacity: activeProduct === p.id ? 1 : 0, background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }}
                >
                  <button className="btn-gold w-full py-3 text-xs uppercase tracking-widest">
                    <span>Quick Add</span>
                  </button>
                </div>
                {/* Tag */}
                <div
                  className="absolute top-4 left-4 tag-badge px-2 py-1"
                  style={{ background: "var(--gold)", color: "var(--ink)" }}
                >
                  {p.tag}
                </div>
              </div>
              {/* Info */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm uppercase tracking-widest text-stone-200 font-light">{p.name}</div>
                  <div className="text-xs text-stone-500 tracking-wider mt-1">Vertrin Atelier</div>
                </div>
                <div className="font-serif text-lg font-light" style={{ color: "var(--gold)" }}>{p.price}</div>
              </div>
              {/* Swatch dots */}
              <div className="flex gap-2 mt-3">
                {["#1a1a1a", "#c8a96e", "#e8e0d4", "#6b5c4e"].map((c) => (
                  <div key={c} className="w-3.5 h-3.5 rounded-full border border-stone-700 hover:scale-125 transition-transform" style={{ background: c }} />
                ))}
              </div>
            </div>
          ))}
        </div>
 
        <div className="flex justify-center mt-16">
          <button
            className="btn-gold px-12 py-4 text-xs uppercase tracking-widest"
            onMouseEnter={() => setIsMagnified(true)}
            onMouseLeave={() => setIsMagnified(false)}
          >
            <span>View All Pieces</span>
          </button>
        </div>
      </section>
  )
}


export default PRODUCTS