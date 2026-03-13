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

interface MenuItem { name: string; description?: string; price: number; image?: string; }
interface MenuSectionProps { title: string; description?: string; items: MenuItem[]; limit?: number; showAll?: boolean; }

export default function MenuSection({ title, description, items, limit, showAll }: MenuSectionProps) {
  const { ref, visible } = useReveal();
  const arr = Array.isArray(items) ? items : [];
  const displayed = showAll ? arr : arr.slice(0, limit ?? arr.length);
  const [hovered, setHovered] = useState<number | null>(null);

  if (!arr.length) return (
    <section style={{ padding:"5rem 0", background:"#f8fafc", textAlign:"center" }}>
      <h2 style={{ fontSize:"2rem", fontWeight:700 }}>{title}</h2>
      <p style={{ color:"#6b7280", marginTop:"1rem" }}>Aucun élément de menu pour le moment.</p>
    </section>
  );

  return (
    <section style={{ padding:"6rem 0", background:"linear-gradient(180deg,#f8fafc 0%,#f1f5f9 100%)" }}>
      <div ref={ref} className="container mx-auto px-4">
        <div style={{ textAlign:"center", marginBottom:"3.5rem",
            opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(30px)",
            transition:"opacity .7s ease,transform .7s ease" }}>
          <span style={{
            display:"inline-block", padding:".3rem 1rem", borderRadius:"999px",
            background:"rgba(99,102,241,.1)", color:"#6366f1",
            fontSize:".78rem", fontWeight:600, letterSpacing:".12em", textTransform:"uppercase", marginBottom:"1rem",
          }}>Notre Menu</span>
          <h2 style={{ fontSize:"clamp(1.8rem,4vw,2.6rem)", fontWeight:800, color:"#0f172a", marginBottom:".75rem" }}>{title}</h2>
          {description && <p style={{ color:"#64748b", maxWidth:"540px", margin:"0 auto", lineHeight:1.7 }}>{description}</p>}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:"1.75rem" }}>
          {displayed.map((item, i) => (
            <div key={i}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
              style={{
                background:"#fff", borderRadius:"1.25rem", overflow:"hidden",
                boxShadow: hovered===i ? "0 20px 60px rgba(0,0,0,.12)" : "0 4px 20px rgba(0,0,0,.06)",
                transform: hovered===i ? "translateY(-6px)" : "translateY(0)",
                transition:"all .3s ease",
                opacity: visible ? 1 : 0,
                transitionDelay: visible ? `${i*0.08}s` : "0s",
              }}
            >
              {item.image && (
                <div style={{ position:"relative", height:"200px", overflow:"hidden" }}>
                  <img src={item.image} alt={item.name} style={{
                    width:"100%", height:"100%", objectFit:"cover",
                    transform: hovered===i ? "scale(1.08)" : "scale(1)",
                    transition:"transform .5s ease",
                  }}/>
                  <div style={{ position:"absolute", inset:0,
                    background:"linear-gradient(to top,rgba(0,0,0,.3) 0%,transparent 60%)" }}/>
                  <div style={{ position:"absolute", top:"1rem", right:"1rem",
                      background:"rgba(255,255,255,.95)", borderRadius:"999px",
                      padding:".35rem .9rem", fontWeight:700, color:"#6366f1", fontSize:".9rem",
                      boxShadow:"0 4px 12px rgba(0,0,0,.1)" }}>
                    {item.price} TND
                  </div>
                </div>
              )}
              <div style={{ padding:"1.5rem" }}>
                <h3 style={{ fontSize:"1.15rem", fontWeight:700, color:"#0f172a", marginBottom:".5rem" }}>{item.name}</h3>
                {item.description && <p style={{ color:"#64748b", fontSize:".9rem", lineHeight:1.65, marginBottom:"1rem" }}>{item.description}</p>}
                {!item.image && (
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span style={{
                      fontSize:"1.4rem", fontWeight:800,
                      background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
                      WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
                    }}>{item.price} TND</span>
                    <span style={{ fontSize:".75rem", fontWeight:600, color:"#6366f1",
                        background:"rgba(99,102,241,.1)", padding:".25rem .75rem", borderRadius:"999px" }}>
                      Commander
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}