'use client';

import React from 'react';

interface CTASectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

export default function CTASection({ title, description, buttonText, buttonLink }: CTASectionProps) {
  return (
    <section className="py-24 text-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, var(--amber), #9B5E10)" }}>
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 30% 50%, white 1px, transparent 1px), radial-gradient(circle at 70% 50%, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
      <div data-reveal className="relative max-w-3xl mx-auto px-8">
        <h2 className="text-5xl md:text-6xl font-black mb-6"
          style={{ fontFamily: "'Playfair Display', serif", color: "var(--espresso)" }}>
          {title}
        </h2>
        <p className="text-lg mb-10 opacity-70" style={{ color: "var(--espresso)" }}>
          {description}
        </p>
        <a href={buttonLink}
          className="inline-block px-12 py-5 rounded-full text-lg font-bold tracking-wide transition-all duration-300 hover:scale-105"
          style={{
            background: "var(--espresso)",
            color: "var(--gold)",
            boxShadow: "0 20px 40px rgba(0,0,0,.3)",
          }}>
          {buttonText}
        </a>
      </div>
    </section>
  );
}