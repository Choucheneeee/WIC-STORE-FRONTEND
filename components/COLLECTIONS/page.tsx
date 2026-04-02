import React, { useState } from 'react'


type Collection = {
  title: string
  sub: string
  img: string
  // add any other fields you use
};
const collections: Collection[] = [
    { title: "Collection 1", sub: "New", img: "/images/summer.jpg" },
    { title: "Collection 2", sub: "Old", img: "/images/autumn.jpg" },
    { title: "Collection 3", sub: "Classic", img: "/images/winter.jpg" },
]


function page() {
    const [isMagnified, setIsMagnified] = useState<boolean>(false);

  return (
    <section className="px-8 md:px-16 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>— Chapters</div>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-stone-100">
              The Collections
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-xs uppercase tracking-widest text-stone-500 hover:text-white transition-colors">
            All Collections
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="m5 12 14 0M15 6l6 6-6 6"/>
            </svg>
          </a>
        </div>
 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {collections.map((col, i) => (
            <div
              key={col.title}
              className="coll-card group relative"
              style={{ height: i === 1 ? 520 : 420, borderRadius: "2px" }}
              onMouseEnter={() => setIsMagnified(true)}
              onMouseLeave={() => setIsMagnified(false)}
            >
              <img
                src={col.img}
                alt={col.title}
                className="w-full h-full object-cover"
              />
              <div className="coll-overlay absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.2) 60%, transparent 100%)" }} />
              <div className="absolute bottom-0 left-0 p-8">
                <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--gold)" }}>{col.sub}</div>
                <div className="font-serif text-4xl font-light text-white">{col.title}</div>
                <div className="mt-4 flex items-center gap-2 text-xs uppercase tracking-widest text-stone-400 group-hover:text-white transition-colors">
                  <span>Explore</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="m5 12 14 0M15 6l6 6-6 6"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
  )
}

export default page