"use client";
import { useEffect, useRef, useState } from "react";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function ContactCard({ icon, label, value, href, delay, visible }: {
  icon: React.ReactNode; label: string; value: string; href?: string; delay: number; visible: boolean;
}) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      display:"flex", gap:"1.25rem", alignItems:"flex-start",
      background: hov ? "rgba(99,102,241,.04)" : "#fff",
      border: hov ? "1px solid rgba(99,102,241,.25)" : "1px solid rgba(0,0,0,.07)",
      borderRadius:"1.25rem", padding:"1.5rem",
      boxShadow: hov ? "0 12px 40px rgba(99,102,241,.1)" : "0 4px 20px rgba(0,0,0,.04)",
      transform: hov ? "translateY(-4px)" : "translateY(0)",
      transition:"all .3s ease",
      opacity: visible ? 1 : 0,
      transitionDelay: visible ? `${delay}s` : "0s",
    }}>
      <div style={{
        flexShrink:0, width:"52px", height:"52px", borderRadius:"1rem",
        background:"linear-gradient(135deg,rgba(99,102,241,.15),rgba(139,92,246,.15))",
        display:"flex", alignItems:"center", justifyContent:"center", color:"#6366f1",
        transform: hov ? "rotate(-6deg) scale(1.12)" : "rotate(0) scale(1)",
        transition:"transform .3s ease",
      }}>{icon}</div>
      <div>
        <p style={{ fontSize:".73rem", fontWeight:600, letterSpacing:".12em", textTransform:"uppercase",
            color:"#94a3b8", marginBottom:".3rem" }}>{label}</p>
        {href
          ? <a href={href} style={{ fontSize:"1rem", fontWeight:600, color: hov ? "#6366f1" : "#0f172a",
              textDecoration:"none", transition:"color .2s" }}>{value}</a>
          : <p style={{ fontSize:"1rem", fontWeight:600, color:"#0f172a", margin:0 }}>{value}</p>
        }
      </div>
    </div>
  );
}

interface ContactSectionProps { title: string; phone?: string; email?: string; address?: string; mapUrl?: string; }

export default function ContactSection({ title, phone, email, address, mapUrl }: ContactSectionProps) {
  const { ref, visible } = useReveal();

  const Phone = () => <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>;
  const Email = () => <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>;
  const Pin = () => <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>;

  return (
    <section style={{ padding:"6rem 0", background:"linear-gradient(180deg,#f8fafc 0%,#f1f5f9 100%)" }}>
      <div ref={ref} className="container mx-auto px-4">
        <div style={{ textAlign:"center", marginBottom:"3.5rem",
            opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(30px)",
            transition:"opacity .7s ease,transform .7s ease" }}>
          <span style={{ display:"inline-block", padding:".3rem 1rem", borderRadius:"999px",
              background:"rgba(99,102,241,.1)", color:"#6366f1",
              fontSize:".78rem", fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", marginBottom:"1rem" }}>
            Contact
          </span>
          <h2 style={{ fontSize:"clamp(1.8rem,4vw,2.6rem)", fontWeight:800, color:"#0f172a" }}>{title}</h2>
        </div>

        <div style={{ display:"grid", gridTemplateColumns: mapUrl ? "1fr 1fr" : "600px",
            justifyContent:"center", gap:"2.5rem", alignItems:"center", maxWidth:"1000px", margin:"0 auto" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem" }}>
            {phone && <ContactCard icon={<Phone/>} label="Téléphone" value={phone} href={`tel:${phone}`} delay={0.1} visible={visible}/>}
            {email && <ContactCard icon={<Email/>} label="Email" value={email} href={`mailto:${email}`} delay={0.2} visible={visible}/>}
            {address && <ContactCard icon={<Pin/>} label="Adresse" value={address} delay={0.3} visible={visible}/>}
          </div>

          {mapUrl && (
            <div style={{
              borderRadius:"1.5rem", overflow:"hidden",
              boxShadow:"0 20px 60px rgba(0,0,0,.12)", border:"4px solid #fff",
              opacity:visible?1:0, transform:visible?"translateX(0)":"translateX(40px)",
              transition:"opacity .8s ease .3s,transform .8s ease .3s",
            }}>
              <iframe src={mapUrl} width="100%" height="360" style={{ border:0, display:"block" }}
                allowFullScreen loading="lazy" title="Carte"/>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}