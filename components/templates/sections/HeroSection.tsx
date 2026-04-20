"use client";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  image?: string;
  ctaText?: string;
  ctaLink?: string;
}

export default function HeroSection({ title, subtitle, image, ctaText, ctaLink }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, []);

  const fade = (delay: number): React.CSSProperties => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(28px)",
    transition: `opacity .9s ease ${delay}s, transform .9s ease ${delay}s`,
  });

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{
        minHeight: "90vh",
        backgroundImage: image ? `url(${image})` : "linear-gradient(135deg,#0f0c29,#302b63,#24243e)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Layered overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(0,0,0,.75) 0%,rgba(0,0,0,.45) 100%)" }} />

      {/* Animated glow blobs */}
      {[["20%","30%",6],["80%","70%",8],["50%","90%",10]].map(([x, y, dur], i) => (
        <div key={i} className="absolute rounded-full pointer-events-none" style={{
          width:`${260+i*80}px`, height:`${260+i*80}px`,
          background:`radial-gradient(circle,rgba(99,102,241,${0.25-i*0.06}) 0%,transparent 70%)`,
          top: y as string, left: x as string, transform:"translate(-50%,-50%)",
          filter:"blur(50px)",
          animation:`heroBlob ${dur}s ease-in-out infinite alternate`,
          animationDelay:`${i*1.4}s`,
        }}/>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div style={fade(0.1)}>
          <span style={{
            display:"inline-block", marginBottom:"1.5rem", padding:".4rem 1.2rem",
            borderRadius:"999px", border:"1px solid rgba(255,255,255,.25)",
            background:"rgba(255,255,255,.08)", backdropFilter:"blur(8px)",
            color:"rgba(255,255,255,.85)", fontSize:".78rem", letterSpacing:".15em", textTransform:"uppercase",
          }}>Bienvenue</span>
        </div>

        <h1 style={{
          ...fade(0.25),
          fontSize:"clamp(2.5rem,7vw,4.5rem)", fontWeight:800, color:"#fff",
          lineHeight:1.1, marginBottom:"1.5rem", textShadow:"0 4px 40px rgba(0,0,0,.5)",
        }}>{title}</h1>

        {subtitle && (
          <p style={{
            ...fade(0.4),
            fontSize:"clamp(1rem,2.5vw,1.3rem)", color:"rgba(255,255,255,.75)",
            marginBottom:"2.5rem", fontWeight:300, maxWidth:"600px", margin:"0 auto 2.5rem",
          }}>{subtitle}</p>
        )}

        {ctaText && ctaLink && (
          <div style={fade(0.6)}>
            <a href={ctaLink} className="hero-cta" style={{
              display:"inline-flex", alignItems:"center", gap:".6rem",
              background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
              color:"#fff", fontWeight:600, fontSize:"1rem",
              padding:".9rem 2.4rem", borderRadius:"999px",
              textDecoration:"none",
              boxShadow:"0 10px 40px rgba(99,102,241,.45)",
              transition:"transform .25s ease,box-shadow .25s ease",
            }}>
              {ctaText}
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </a>
          </div>
        )}
      </div>

      {/* Scroll cue */}
      <div style={{
        position:"absolute", bottom:"2rem", left:"50%", transform:"translateX(-50%)",
        opacity: mounted ? 0.55 : 0, transition:"opacity 1s ease 1.2s",
      }}>
        <div style={{ width:"26px", height:"42px", border:"2px solid rgba(255,255,255,.4)",
            borderRadius:"13px", display:"flex", justifyContent:"center", paddingTop:"6px" }}>
          <div style={{ width:"4px", height:"8px", background:"rgba(255,255,255,.7)",
              borderRadius:"2px", animation:"scrollDot 2s ease-in-out infinite" }}/>
        </div>
      </div>

      <style>{`
        @keyframes heroBlob { from{transform:translate(-50%,-50%) scale(1)} to{transform:translate(-50%,-50%) scale(1.2)} }
        @keyframes scrollDot { 0%{opacity:1;transform:translateY(0)} 80%{opacity:0;transform:translateY(12px)} 100%{opacity:0} }
        .hero-cta:hover{transform:translateY(-3px) scale(1.03)!important;box-shadow:0 16px 50px rgba(99,102,241,.6)!important}
      `}</style>
    </section>
  );
}