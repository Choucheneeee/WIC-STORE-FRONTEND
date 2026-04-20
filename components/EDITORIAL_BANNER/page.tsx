import React from 'react'

function page() {
  return (
   <section className="relative overflow-hidden" style={{ height: 500 }}>
        <img
          src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=1400&q=80"
          alt="Editorial"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.35)" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
          <div className="text-xs uppercase tracking-widest mb-6" style={{ color: "var(--gold)" }}>— The Vertrin Manifesto</div>
          <h2 className="font-serif text-5xl md:text-7xl font-light text-stone-100 max-w-3xl leading-tight">
            "Dress like you have somewhere{" "}
            <em>important</em> to be."
          </h2>
          <div className="mt-8 w-24 h-px" style={{ background: "var(--gold)" }} />
          <div className="mt-6 text-xs uppercase tracking-widest text-stone-400">Vertrin Creative Studio</div>
        </div>
      </section>
  )
}

export default page