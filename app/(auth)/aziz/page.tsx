"use client";

import HERO from "@/components/NoirCoffe/HERO";
import Navbar from "@/components/NoirCoffe/Nav";
import STATS from "@/components/NoirCoffe/STATS";
import MENUU from "@/components/NoirCoffe/MENUU";
import { useEffect, useRef, useState } from "react";
import STORY from "@/components/NoirCoffe/STORY";
import FINDUS from "@/components/NoirCoffe/FINDUS";
import FOOTER from "@/components/NoirCoffe/FOOTER";
import CTA from "@/components/NoirCoffe/CTA";
import PROCESS from "@/components/NoirCoffe/PROCESS";
import TESTIMONIALS from "@/components/NoirCoffe/TESTIMONIALS";

/* ─────────────────────────────────────────────
   HOOK — simple IntersectionObserver reveal
───────────────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("revealed");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}





/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function Page() {
  useReveal();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  /* Parallax on hero */
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const y = window.scrollY;
        heroRef.current.style.transform = `translateY(${y * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Testimonial auto-rotate */
  

  return (
    <>
      

      {/* ── CURSOR TRACKER ── */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            document.addEventListener('mousemove', e => {
              document.body.style.setProperty('--mx', e.clientX + 'px');
              document.body.style.setProperty('--my', e.clientY + 'px');
            });
          `,
        }}
      />

      {/* ═══════════════════════════════════════
          NAVBAR
      ═══════════════════════════════════════ */}
      <Navbar />

      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <HERO />

      {/* ═══════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════ */}
      <STATS  />

      {/* ═══════════════════════════════════════
          MENU
      ═══════════════════════════════════════ */}
     <MENUU />

      {/* ═══════════════════════════════════════
          STORY / CRAFT SECTION
      ═══════════════════════════════════════ */}
      <STORY/>

      {/* ═══════════════════════════════════════PROCESS
          PROCESS STEPS
      ═══════════════════════════════════════ */}
      <PROCESS/>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════ */}
      <TESTIMONIALS />

      {/* ═══════════════════════════════════════
          FIND US / MAP PLACEHOLDER
      ═══════════════════════════════════════ */}
      <FINDUS/>

      {/* ═══════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════ */}
      <CTA/>

      {/* ═══════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════ */}
      <FOOTER/>
    </>
  );
}