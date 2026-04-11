'use client';
import { useState } from "react";

interface NewsletterProps {
  title?: string;
  buttonText?: string;
  placeholder?: string;
}

export default function Newsletter({ title, buttonText, placeholder }: NewsletterProps) {
  const [isMagnified, setIsMagnified] = useState(false);

  if (!title && !buttonText) return null;

  return (
    <section className="px-8 md:px-16 py-24 flex flex-col md:flex-row items-center justify-between gap-12 border-t" style={{ borderColor: "rgba(200,169,110,0.12)" }}>
      <div className="max-w-md">
        <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>— Inner Circle</div>
        {title && <h3 className="font-serif text-4xl md:text-5xl font-light text-stone-100 leading-tight">{title}</h3>}
      </div>
      <div className="flex flex-col sm:flex-row gap-0 w-full max-w-md border" style={{ borderColor: "rgba(200,169,110,0.3)" }}>
        <input
          type="email"
          placeholder={placeholder || "your@email.com"}
          className="flex-1 bg-transparent px-6 py-4 text-sm text-stone-300 placeholder-stone-600 tracking-widest font-light"
        />
        {buttonText && (
          <button
            className="btn-inv px-8 py-4 text-xs uppercase tracking-widest whitespace-nowrap"
            onMouseEnter={() => setIsMagnified(true)}
            onMouseLeave={() => setIsMagnified(false)}
          >
            <span>{buttonText}</span>
          </button>
        )}
      </div>
    </section>
  );
}