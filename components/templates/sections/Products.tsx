'use client';
import { useState } from 'react';

interface Product {
  id?: string;
  name: string;
  image: string;
  price: string;
  tag: string;
}

interface ProductsProps {
  products?: Product[];
  title?: string;
}

export default function Products({ products, title }: ProductsProps) {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);

  if (!products || products.length === 0) return null;

  return (
    <section className="px-8 md:px-16 py-24" style={{ background: "rgba(255,255,255,0.02)" }}>
      <div className="flex items-end justify-between mb-12">
        <div>
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>— Featured</div>
          {title && <h2 className="font-serif text-5xl md:text-6xl font-light text-stone-100">{title}</h2>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id || p.name}
            className="product-card group"
            onMouseEnter={() => setActiveProduct(p.id || p.name)}
            onMouseLeave={() => setActiveProduct(null)}
          >
            <div className="product-img-wrap relative mb-4" style={{ height: 380, borderRadius: "2px", background: "#1a1815" }}>
              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 tag-badge px-2 py-1" style={{ background: "var(--gold)", color: "var(--ink)" }}>{p.tag}</div>
            </div>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm uppercase tracking-widest text-stone-200 font-light">{p.name}</div>
                <div className="text-xs text-stone-500 tracking-wider mt-1">Vertrin Atelier</div>
              </div>
              <div className="font-serif text-lg font-light" style={{ color: "var(--gold)" }}>{p.price}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}