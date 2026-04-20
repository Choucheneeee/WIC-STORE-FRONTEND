'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

// ─── Define all main sections (unchanged) ──────────────────────────────────
const SECTIONS = [
  {
    id: 'template',
    icon: '🎨',
    label: 'Template',
    color: '#FF6B6B',
    actions: [
      { id: 'change-template', icon: '🖼️', label: 'Changer de thème', desc: 'Choisir un nouveau template' },
      { id: 'colors',          icon: '🎨', label: 'Couleurs',         desc: 'Palette primaire & secondaire' },
      { id: 'fonts',           icon: '🔤', label: 'Typographie',      desc: 'Polices pour titres et texte' },
      { id: 'layout',          icon: '⬜', label: 'Mise en page',     desc: 'Afficher / masquer des sections' },
    ],
  },
  {
    id: 'store-info',
    icon: '🏪',
    label: 'Boutique',
    color: '#1A4D8C',
    actions: [
      { id: 'edit-profile',    icon: '✏️', label: 'Profil & Infos',   desc: 'Nom, slogan, téléphone, adresse' },
      { id: 'logo-cover',      icon: '🖼️', label: 'Logo & Visuels',   desc: 'Logo, hero image, cover photo' },
      { id: 'opening-hours',   icon: '🕐', label: 'Horaires',         desc: "Jours ouvrés, heures d'ouverture" },
      { id: 'social-links',    icon: '🔗', label: 'Réseaux Sociaux',  desc: 'Instagram, Facebook, TikTok…' },
      { id: 'location',        icon: '📍', label: 'Localisation',     desc: 'Carte, latitude, longitude' },
    ],
  },
  {
    id: 'domain',
    icon: '🌐',
    label: 'Domaine & Hébergement',
    color: '#0E7490',
    actions: [
      { id: 'subdomain',      icon: '🏷️', label: 'Sous-domaine',        desc: 'maboutique.wicstore.tn' },
      { id: 'custom-domain',  icon: '🔗', label: 'Domaine personnalisé', desc: 'www.moncommerce.com' },
      { id: 'ssl',            icon: '🔒', label: 'Certificat SSL',       desc: 'Activer HTTPS automatique' },
      { id: 'performance',    icon: '⚡', label: 'Performance',          desc: 'Cache, compression, CDN' },
    ],
  },
  {
    id: 'products',
    icon: '🛍️',
    label: 'Produits',
    color: '#10B981',
    actions: [
      { id: 'list-products',  icon: '📋', label: 'Liste des produits', desc: 'Voir, modifier, supprimer' },
      { id: 'add-product',    icon: '➕', label: 'Ajouter un produit', desc: 'Nom, prix, images, stock' },
      { id: 'categories',     icon: '🏷️', label: 'Catégories',         desc: 'Gérer les familles de produits' },
      { id: 'promotions',     icon: '🎁', label: 'Promotions',         desc: 'Soldes, codes promo' },
    ],
  },
  {
    id: 'members',
    icon: '👥',
    label: 'Membres',
    color: '#8B5CF6',
    actions: [
      { id: 'list-members',   icon: '👤', label: 'Liste des membres',   desc: 'Voir tous les employés' },
      { id: 'add-member',     icon: '➕', label: 'Ajouter un membre',    desc: 'Inviter par email, définir un rôle' },
      { id: 'roles',          icon: '🔑', label: 'Rôles & permissions', desc: 'Admin, éditeur, simple utilisateur' },
      { id: 'invitations',    icon: '📧', label: 'Invitations',         desc: 'Suivi des invitations envoyées' },
    ],
  },
];

// ─── small animated number component ─────────────────────────────────────────
function AnimNum({ val, suffix = '' }: { val: number; suffix?: string }) {
  const [cur, setCur] = useState(0);
  useEffect(() => {
    let n = 0;
    const step = val / 45;
    const id = setInterval(() => {
      n += step;
      if (n >= val) { setCur(val); clearInterval(id); }
      else setCur(Math.floor(n));
    }, 18);
    return () => clearInterval(id);
  }, [val]);
  return <>{cur.toLocaleString()}{suffix}</>;
}

export default function StoreDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { userId, storeId } = params;

  // ─── State for store data fetched from backend ──────────────────────────
  const [storeData, setStoreData] = useState<any>(null);
  const [storeLoading, setStoreLoading] = useState(true);
  const [storeError, setStoreError] = useState<string | null>(null);

  // ─── State for template selection modal ─────────────────────────────────
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [templates, setTemplates] = useState<any[]>([]);
  const [templatesLoading, setTemplatesLoading] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [submittingTemplate, setSubmittingTemplate] = useState(false);
  // New states for preview inside modal
  const [previewMode, setPreviewMode] = useState(false);
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(null);

  // ─── Existing state for UI ──────────────────────────────────────────────
  const [active, setActive]           = useState<string>(SECTIONS[0].id);
  const [mounted, setMounted]         = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [mobileNav, setMobileNav]     = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // ─── Fetch store info from backend ──────────────────────────────────────
  useEffect(() => {
    const fetchStore = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          router.push('/login');
          return;
        }

        const response = await fetch(`/api/store/${storeId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 401) {
          localStorage.removeItem('token');
          router.push('/login');
          return;
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Erreur lors du chargement de la boutique');
        }

        const data = await response.json();
        setStoreData(data);
      } catch (err: any) {
        setStoreError(err.message);
      } finally {
        setStoreLoading(false);
      }
    };

    if (storeId) {
      fetchStore();
    }
  }, [storeId, router]);

  // ─── Fetch templates when modal opens (only once) ───────────────────────
  useEffect(() => {
    if (showTemplateModal && templates.length === 0 && !previewMode) {
      setTemplatesLoading(true);
      fetch('/api/templates')
        .then(res => res.json())
        .then(data => {
          setTemplates(data);
          setTemplatesLoading(false);
        })
        .catch(err => {
          console.error(err);
          setTemplatesLoading(false);
        });
    }
  }, [showTemplateModal, templates.length, previewMode]);

  // ─── Handler to change template ─────────────────────────────────────────
  const handleChangeTemplate = async () => {
    if (!selectedTemplateId) return;
    setSubmittingTemplate(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Non authentifié');

      const response = await fetch(`/api/store/${storeId}/template`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ template_id: selectedTemplateId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Erreur lors du changement de template');
      }

      alert('Template changé avec succès !');
      setShowTemplateModal(false);
      setSelectedTemplateId(null);
      setPreviewMode(false);
      setPreviewTemplateId(null);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSubmittingTemplate(false);
    }
  };

  // ─── Open preview inside modal ──────────────────────────────────────────
  const openPreview = (templateId: string) => {
    setPreviewTemplateId(templateId);
    setPreviewMode(true);
  };

  // ─── Close preview and go back to list ──────────────────────────────────
  const closePreview = () => {
    setPreviewMode(false);
    setPreviewTemplateId(null);
  };

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [active]);

  const section = SECTIONS.find(s => s.id === active)!;
  const isAccent = section.color === '#FF6B6B';

  return (
    <>
      <style>{`
        /* ─── all your existing CSS (exactly as before) ─────────────────────── */
        /* (keep everything from the previous version – no changes needed) */
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Sora:wght@400;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --primary:       #1A4D8C;
          --primary-d:     #143D70;
          --primary-l:     #2563A8;
          --primary-pale:  #EBF2FC;
          --primary-tint:  rgba(26,77,140,.08);
          --accent:        #FF6B6B;
          --accent-d:      #E85555;
          --accent-pale:   #FFF0F0;
          --accent-tint:   rgba(255,107,107,.08);
          --bg:            #F8FAFC;
          --white:         #FFFFFF;
          --text:          #334155;
          --text-md:       #475569;
          --text-lt:       #64748B;
          --text-xlt:      #94A3B8;
          --border:        #E2E8F0;
          --border-focus:  #1A4D8C;
          --sh-sm:  0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
          --sh-md:  0 4px 16px rgba(26,77,140,.10), 0 2px 6px rgba(0,0,0,.05);
          --sh-lg:  0 12px 40px rgba(26,77,140,.14);
          --sh-xl:  0 20px 60px rgba(26,77,140,.18);
          --sh-coral: 0 8px 28px rgba(255,107,107,.28);
          --fn:    'Plus Jakarta Sans', sans-serif;
          --fn-h:  'Sora', sans-serif;
          --r:     12px;
          --r-sm:  8px;
          --r-lg:  18px;
          --sidebar: 252px;
          --topbar:  66px;
          --trans: .22s cubic-bezier(.25,.46,.45,.94);
        }

        html, body { height: 100%; background: var(--bg); }

        .shell {
          min-height: 100vh;
          background: var(--bg);
          font-family: var(--fn);
          color: var(--text);
          display: flex; flex-direction: column;
        }

        .topbar {
          height: var(--topbar);
          background: var(--white);
          border-bottom: 1px solid var(--border);
          display: flex; align-items: center;
          padding: 0 1.5rem;
          gap: .9rem;
          position: sticky; top: 0; z-index: 200;
          box-shadow: var(--sh-sm);
          opacity: 0; transform: translateY(-100%);
          transition: opacity .5s ease, transform .5s ease;
        }
        .topbar.in { opacity: 1; transform: none; }

        .brand { display: flex; align-items: center; gap: .55rem; text-decoration: none; cursor: pointer; }
        .brand-mark {
          width: 34px; height: 34px; border-radius: 9px;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-l) 100%);
          display: flex; align-items: center; justify-content: center;
          font-size: .95rem; color: #fff; flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(26,77,140,.35);
        }
        .brand-name {
          font-family: var(--fn-h); font-size: .92rem; font-weight: 800;
          color: var(--primary); letter-spacing: -.02em;
        }

        .sep { width: 1px; height: 26px; background: var(--border); flex-shrink: 0; }

        .crumbs {
          display: flex; align-items: center; gap: .35rem;
          font-size: .73rem; color: var(--text-lt);
        }
        .crumbs b { color: var(--primary); font-weight: 700; }
        .crumbs .arr { color: var(--text-xlt); }

        .spacer { flex: 1; }

        .topbar-right { display: flex; align-items: center; gap: .7rem; }

        .btn-back {
          display: inline-flex; align-items: center; gap: .4rem;
          background: transparent; border: 1.5px solid var(--border);
          border-radius: 100px; padding: .4rem 1rem;
          font-size: .75rem; font-weight: 700; color: var(--primary);
          cursor: pointer; transition: all var(--trans);
        }
        .btn-back:hover {
          background: var(--primary-pale);
          border-color: var(--primary);
        }

        .pill {
          display: flex; align-items: center; gap: .42rem;
          padding: .35rem .9rem; border-radius: 100px;
          font-size: .7rem; font-weight: 700; letter-spacing: .04em;
          cursor: pointer; border: 1.5px solid transparent;
          transition: all var(--trans); user-select: none;
        }
        .pill-live   { background:#F0FDF4; border-color:#86EFAC; color:#15803D; }
        .pill-live:hover { background:#DCFCE7; box-shadow:0 0 0 3px rgba(134,239,172,.22); }
        .pill-off    { background:#FFF7ED; border-color:#FCA5A5; color:#B91C1C; }
        .pill-off:hover { background:#FEE2E2; }

        .dot { width:7px; height:7px; border-radius:50%; background:currentColor; position:relative; }
        .dot::after {
          content:''; position:absolute; inset:-3px; border-radius:50%;
          background:currentColor; opacity:.3;
          animation: ripple 1.8s ease-out infinite;
        }
        @keyframes ripple { 0%{transform:scale(.7);opacity:.4} 100%{transform:scale(2.3);opacity:0} }

        .btn {
          display:inline-flex; align-items:center; gap:.4rem;
          padding:.4rem 1rem; border-radius:100px;
          font-family:var(--fn); font-size:.73rem; font-weight:700;
          letter-spacing:.03em; cursor:pointer; border:none;
          transition: all var(--trans); white-space:nowrap;
        }
        .btn-ghost { background:transparent; color:var(--primary); border:1.5px solid var(--border); }
        .btn-ghost:hover { border-color:var(--primary); background:var(--primary-pale); }
        .btn-primary {
          background:linear-gradient(135deg,var(--primary),var(--primary-l));
          color:#fff; box-shadow:0 4px 14px rgba(26,77,140,.3);
        }
        .btn-primary:hover { transform:translateY(-1px); box-shadow:0 6px 20px rgba(26,77,140,.4); }
        .btn-coral {
          background:linear-gradient(135deg,var(--accent),var(--accent-d));
          color:#fff; box-shadow:var(--sh-coral);
        }
        .btn-coral:hover { transform:translateY(-1px); box-shadow:0 10px 30px rgba(255,107,107,.38); }

        .ham {
          display:none; flex-direction:column; gap:4.5px;
          background:none; border:none; cursor:pointer; padding:.3rem;
        }
        .ham span { display:block; width:21px; height:2px; background:var(--text); border-radius:2px; transition:all .25s; }

        .body-row { flex:1; display:flex; overflow:hidden; height:calc(100vh - var(--topbar)); }

        .sidebar {
          width: var(--sidebar); flex-shrink:0;
          background: var(--white);
          border-right:1px solid var(--border);
          overflow-y:auto; padding:.9rem .65rem 1.5rem;
          display:flex; flex-direction:column; gap:.1rem;
          opacity:0; transform:translateX(-20px);
          transition: opacity .6s .2s ease, transform .6s .2s ease;
        }
        .sidebar.in { opacity:1; transform:none; }

        .nav-group { padding:.9rem .6rem .3rem; }
        .nav-group:first-child { padding-top:.25rem; }
        .nav-group-label {
          font-size:.6rem; font-weight:800; letter-spacing:.12em;
          text-transform:uppercase; color:var(--text-xlt);
        }

        .nav-item {
          display:flex; align-items:center; gap:.7rem;
          padding:.65rem .85rem; border-radius:var(--r-sm);
          cursor:pointer; border:1.5px solid transparent;
          transition: all var(--trans); position:relative;
          margin-bottom:.06rem;
        }
        .nav-item:hover { background:var(--primary-tint); }
        .nav-item.active {
          background:var(--primary-pale);
          border-color:rgba(26,77,140,.2);
        }
        .nav-item.active::before {
          content:''; position:absolute;
          left:0; top:22%; bottom:22%;
          width:3px; border-radius:0 3px 3px 0;
          background:var(--primary);
        }
        .nav-item.active-coral { background:var(--accent-pale); border-color:rgba(255,107,107,.2); }
        .nav-item.active-coral::before { background:var(--accent); }

        .nav-ico { font-size:1rem; flex-shrink:0; line-height:1; }
        .nav-lbl {
          font-size:.8rem; font-weight:500; color:var(--text-lt);
          transition:color var(--trans);
        }
        .nav-item:hover .nav-lbl { color:var(--primary); font-weight:600; }
        .nav-item.active .nav-lbl { color:var(--primary); font-weight:700; }
        .nav-item.active-coral .nav-lbl { color:var(--accent-d); font-weight:700; }

        .sidebar::-webkit-scrollbar { width:3px; }
        .sidebar::-webkit-scrollbar-thumb { background:var(--border); border-radius:3px; }

        .main {
          flex:1; overflow-y:auto; padding:1.75rem 2rem 2.5rem;
          opacity:0; transform:translateY(14px);
          transition: opacity .6s .3s ease, transform .6s .3s ease;
        }
        .main.in { opacity:1; transform:none; }
        .main::-webkit-scrollbar { width:4px; }
        .main::-webkit-scrollbar-thumb { background:var(--border); border-radius:4px; }

        .store-info-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--r);
          padding: 1rem 1.5rem;
          margin-bottom: 1.5rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          box-shadow: var(--sh-sm);
          opacity:0; animation: fadeUp .45s ease forwards;
        }
        .store-info-left { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
        .store-badge {
          width: 48px; height: 48px; border-radius: var(--r);
          background: var(--primary-pale);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.4rem;
        }
        .store-details h2 {
          font-family: var(--fn-h);
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--primary);
        }
        .store-details p {
          font-size: .8rem;
          color: var(--text-lt);
          margin-top: .2rem;
        }
        .store-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: .8rem;
          color: var(--text-md);
          background: var(--bg);
          padding: .5rem 1rem;
          border-radius: 100px;
        }
        .store-meta span { display: inline-flex; align-items: center; gap: .4rem; }

        .stats-row {
          display:grid;
          grid-template-columns:repeat(auto-fill, minmax(155px,1fr));
          gap:1rem; margin-bottom:1.75rem;
        }

        .stat-card {
          background:var(--white); border:1px solid var(--border);
          border-radius:var(--r); padding:1.1rem 1.25rem;
          box-shadow:var(--sh-sm);
          transition: box-shadow var(--trans), transform var(--trans);
          opacity:0; animation: fadeUp .45s ease forwards;
        }
        .stat-card:hover { box-shadow:var(--sh-md); transform:translateY(-2px); }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(10px); }
          to   { opacity:1; transform:none; }
        }

        .stat-ico {
          width:34px; height:34px; border-radius:var(--r-sm);
          display:flex; align-items:center; justify-content:center;
          font-size:.95rem; margin-bottom:.7rem;
        }
        .stat-num {
          font-family:var(--fn-h); font-size:1.55rem; font-weight:800;
          color:var(--primary); line-height:1; margin-bottom:.18rem;
        }
        .stat-lbl { font-size:.66rem; color:var(--text-lt); font-weight:600; letter-spacing:.04em; }
        .stat-trend { font-size:.66rem; font-weight:700; margin-top:.3rem; }
        .t-up   { color:#16A34A; }
        .t-warn { color:#D97706; }
        .t-info { color:var(--primary); }

        .sec-hdr {
          display:flex; align-items:center; justify-content:space-between;
          margin-bottom:1.2rem;
          opacity:0; animation: fadeUp .4s .05s ease forwards;
        }
        .sec-left { display:flex; align-items:center; gap:.7rem; }
        .sec-badge {
          width:38px; height:38px; border-radius:var(--r-sm);
          display:flex; align-items:center; justify-content:center;
          font-size:1.1rem; flex-shrink:0;
        }
        .sec-title {
          font-family:var(--fn-h); font-size:1.18rem; font-weight:800;
          color:var(--text); letter-spacing:-.02em;
        }
        .sec-count {
          font-size:.68rem; font-weight:700; letter-spacing:.04em;
          padding:.2rem .65rem; border-radius:100px;
          background:var(--primary-pale); color:var(--primary);
        }
        .sec-count.coral { background:var(--accent-pale); color:var(--accent-d); }

        .cards-grid {
          display:grid;
          grid-template-columns:repeat(auto-fill, minmax(210px,1fr));
          gap:.9rem;
        }

        .acard {
          background:var(--white); border:1.5px solid var(--border);
          border-radius:var(--r); padding:1.3rem 1.3rem 1.2rem;
          cursor:pointer; position:relative; overflow:hidden;
          transition: all var(--trans);
          opacity:0; animation: fadeUp .4s ease forwards;
        }
        .acard:hover {
          border-color:var(--primary);
          box-shadow:var(--sh-lg);
          transform:translateY(-3px);
        }
        .acard.coral:hover { border-color:var(--accent); box-shadow:var(--sh-coral); }
        .acard::before {
          content:''; position:absolute;
          top:0; left:0; right:0; height:3px;
          background:var(--primary);
          transform:scaleX(0); transform-origin:left;
          transition:transform .3s ease;
        }
        .acard.coral::before { background:var(--accent); }
        .acard:hover::before { transform:scaleX(1); }

        .acard-top {
          display:flex; align-items:flex-start; justify-content:space-between;
          margin-bottom:.85rem;
        }
        .acard-ico-wrap {
          width:42px; height:42px; border-radius:var(--r-sm);
          display:flex; align-items:center; justify-content:center;
          font-size:1.2rem;
          transition: transform var(--trans);
        }
        .acard:hover .acard-ico-wrap { transform:scale(1.1) rotate(-4deg); }

        .acard-arr {
          width:26px; height:26px; border-radius:50%;
          display:flex; align-items:center; justify-content:center;
          font-size:.7rem; background:var(--bg); color:var(--text-lt);
          transition: all var(--trans); flex-shrink:0;
        }
        .acard:hover .acard-arr { background:var(--primary); color:#fff; transform:translate(2px,-2px); box-shadow:0 4px 12px rgba(26,77,140,.28); }
        .acard.coral:hover .acard-arr { background:var(--accent); box-shadow:0 4px 12px rgba(255,107,107,.28); }

        .acard-lbl { font-size:.86rem; font-weight:700; color:var(--text); margin-bottom:.28rem; letter-spacing:-.01em; }
        .acard-desc { font-size:.72rem; color:var(--text-lt); line-height:1.55; }

        .pub-banner {
          margin-top:1.75rem;
          padding:1.4rem 1.6rem;
          background:linear-gradient(135deg, var(--primary) 0%, var(--primary-l) 100%);
          border-radius:var(--r-lg);
          display:flex; align-items:center; justify-content:space-between; gap:1rem;
          box-shadow:var(--sh-xl);
          opacity:0; animation: fadeUp .5s .35s ease forwards;
        }
        .pub-banner.offline {
          background:linear-gradient(135deg,#FF6B6B 0%,#E85555 100%);
          box-shadow: var(--sh-coral);
        }
        .pub-text h3 { font-family:var(--fn-h); font-size:.97rem; font-weight:800; color:#fff; margin-bottom:.22rem; }
        .pub-text p  { font-size:.74rem; color:rgba(255,255,255,.75); }
        .pub-btns { display:flex; gap:.55rem; flex-shrink:0; }
        .btn-glass {
          background:rgba(255,255,255,.15);
          color:#fff; border:1.5px solid rgba(255,255,255,.28);
          backdrop-filter:blur(8px);
        }
        .btn-glass:hover { background:rgba(255,255,255,.25); }
        .btn-solid-white { background:#fff; color:var(--primary); }
        .btn-solid-white:hover { background:var(--primary-pale); box-shadow:0 4px 14px rgba(255,255,255,.3); }

        /* ========== MODAL STYLES (larger) ========== */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        .modal-container {
          background-color: white;
          border-radius: 24px;
          width: 90vw;
          max-width: 1300px;
          height: 85vh;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(0,0,0,0.3);
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid #e2e8f0;
          flex-shrink: 0;
        }
        .modal-header h2 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #1A4D8C;
        }
        .modal-close {
          background: none;
          border: none;
          font-size: 1.8rem;
          cursor: pointer;
          line-height: 1;
          color: #64748b;
        }
        .modal-close:hover { color: #1A4D8C; }
        .modal-content {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem;
        }
        .templates-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .template-card {
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.2s;
          background-color: white;
        }
        .template-card.selected {
          border: 3px solid #1A4D8C;
        }
        .template-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .template-info {
          padding: 1rem;
        }
        .template-title {
          font-weight: bold;
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }
        .template-desc {
          font-size: 0.75rem;
          color: #64748b;
          margin-bottom: 0.5rem;
        }
        .premium-badge {
          font-size: 0.7rem;
          background: #f0ad4e;
          color: white;
          padding: 2px 8px;
          border-radius: 20px;
          display: inline-block;
        }
        .template-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }
        .btn-preview {
          background: transparent;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 0.3rem 0.8rem;
          font-size: 0.7rem;
          cursor: pointer;
        }
        .btn-preview:hover {
          background: #f1f5f9;
        }
        .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          padding: 1rem 1.5rem;
          border-top: 1px solid #e2e8f0;
          flex-shrink: 0;
        }
        .btn-cancel {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          background: white;
          cursor: pointer;
        }
        .btn-confirm {
          padding: 0.5rem 1rem;
          border-radius: 8px;
          background: #1A4D8C;
          color: white;
          border: none;
          cursor: pointer;
        }
        .btn-confirm:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .preview-iframe {
          width: 100%;
          height: 100%;
          border: none;
        }
        .preview-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        .btn-back-to-list {
          background: none;
          border: none;
          color: #1A4D8C;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        @media (max-width: 900px) {
          .sidebar {
            position:fixed; top:var(--topbar); left:0; bottom:0; z-index:160;
            transform:translateX(-100%) !important; opacity:1 !important;
            box-shadow:var(--sh-xl); transition:transform .3s ease !important;
          }
          .sidebar.mob-open { transform:none !important; }
          .overlay { display:block; }
          .ham { display:flex; }
          .crumbs { display:none; }
        }
        @media (max-width: 640px) {
          .main { padding:1.2rem 1rem 2rem; }
          .stats-row { grid-template-columns:1fr 1fr; }
          .cards-grid { grid-template-columns:1fr; }
          .pub-banner { flex-direction:column; align-items:flex-start; }
        }
        .overlay {
          display:none; position:fixed; inset:0; z-index:150;
          background:rgba(15,23,42,.4); backdrop-filter:blur(2px);
          opacity:0; transition:opacity .25s;
        }
        .overlay.show { opacity:1; }
      `}</style>

      <div className="shell">
        {/* TOP BAR (unchanged) */}
        <header className={`topbar ${mounted ? 'in' : ''}`}>
          <button className="ham" onClick={() => setMobileNav(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>

          <div className="brand" onClick={() => router.push('/adminstore/dashboard/mes-stores')}>
            <div className="brand-mark">🏪</div>
            <span className="brand-name">WicStore</span>
          </div>

          <div className="sep" />

          <nav className="crumbs">
            <span>Dashboard</span>
            <span className="arr">›</span>
            <span>Mes Boutiques</span>
            <span className="arr">›</span>
            <b>Boutique #{String(storeId).slice(0, 8)}</b>
          </nav>

          <div className="spacer" />

          <div className="topbar-right">
            <button
              className="btn-back"
              onClick={() => router.push('/adminstore/dashboard/mes-stores')}
            >
              ← Retour aux boutiques
            </button>

            <button
              className={`pill ${isPublished ? 'pill-live' : 'pill-off'}`}
              onClick={() => setIsPublished(p => !p)}
              title="Changer statut"
            >
              <span className="dot" />
              {isPublished ? 'En ligne' : 'Hors ligne'}
            </button>

            <button className="btn btn-ghost">Aperçu</button>
            <button className="btn btn-coral">Publier ↗</button>
          </div>
        </header>

        <div className="body-row">
          <div
            className={`overlay ${mobileNav ? 'show' : ''}`}
            onClick={() => setMobileNav(false)}
          />

          {/* SIDEBAR */}
          <nav className={`sidebar ${mounted ? 'in' : ''} ${mobileNav ? 'mob-open' : ''}`}>
            {SECTIONS.map(sec => {
              const isActive = active === sec.id;
              const isCoral = sec.color === '#FF6B6B';
              return (
                <div
                  key={sec.id}
                  className={`nav-item ${isActive ? (isCoral ? 'active-coral' : 'active') : ''}`}
                  onClick={() => { setActive(sec.id); setMobileNav(false); }}
                >
                  <span className="nav-ico">{sec.icon}</span>
                  <span className="nav-lbl">{sec.label}</span>
                </div>
              );
            })}
          </nav>

          {/* MAIN */}
          <main className={`main ${mounted ? 'in' : ''}`} ref={mainRef}>
            {/* Store Info Card */}
            {storeLoading && (
              <div className="store-info-card" style={{ justifyContent: 'center' }}>
                <div className="sk sk-title" style={{ width: '200px', height: '20px', background: '#E2E8F0', borderRadius: '8px' }} />
              </div>
            )}
            {storeError && (
              <div className="store-info-card" style={{ background: '#FEF2F2', borderColor: '#FCA5A5' }}>
                <span>❌ {storeError}</span>
              </div>
            )}
            {storeData && (
              <div className="store-info-card">
                <div className="store-info-left">
                  <div className="store-badge">🏪</div>
                  <div className="store-details">
                    <h2>{storeData.name}</h2>
                    <p>{storeData.description || 'Aucune description'}</p>
                  </div>
                </div>
                <div className="store-meta">
                  <span>📞 {storeData.phone || '—'}</span>
                  <span>📍 {storeData.address || ''} {storeData.ville || ''}</span>
                  {storeData.categorie && <span>📂 {storeData.categorie.name}</span>}
                  <span className={storeData.is_active ? 't-up' : 't-warn'}>
                    {storeData.is_active ? '✓ Actif' : '✗ Inactif'}
                  </span>
                </div>
              </div>
            )}

            {/* Stats row */}
            <div className="stats-row">
              {[
                { ico:'👁️', bg:'#EBF2FC', val:4820, lbl:'Visiteurs / mois', trend:'↑ +12% ce mois', tcls:'t-up' },
                { ico:'🛍️', bg:'#FFF0F0', val:148,  lbl:'Produits actifs',   trend:'4 en rupture',   tcls:'t-warn' },
                { ico:'📄', bg:'#EBF2FC', val:23,   lbl:'Pages indexées',    trend:'Sitemap à jour', tcls:'t-info' },
                { ico:'📈', bg:'#F0FDF4', val:87,   lbl:'Score SEO',         trend:'↑ Bon niveau',   tcls:'t-up', sfx:'%' },
              ].map((s, i) => (
                <div className="stat-card" key={i} style={{ animationDelay:`${i*65}ms` }}>
                  <div className="stat-ico" style={{ background:s.bg }}>{s.ico}</div>
                  <div className="stat-num"><AnimNum val={s.val} suffix={s.sfx} /></div>
                  <div className="stat-lbl">{s.lbl}</div>
                  <div className={`stat-trend ${s.tcls}`}>{s.trend}</div>
                </div>
              ))}
            </div>

            {/* Section header */}
            <div className="sec-hdr">
              <div className="sec-left">
                <div className="sec-badge" style={{ background:`${section.color}14` }}>
                  {section.icon}
                </div>
                <h2 className="sec-title">{section.label}</h2>
                <span className={`sec-count ${isAccent ? 'coral' : ''}`}>
                  {section.actions.length} actions
                </span>
              </div>
            </div>

            {/* Action cards with onClick for "change-template" */}
            <div className="cards-grid">
              {section.actions.map((act, idx) => (
                <div
                  key={act.id}
                  className={`acard ${isAccent ? 'coral' : ''}`}
                  style={{ animationDelay:`${idx * 55}ms` }}
                  onClick={() => {
                    if (act.id === 'change-template') {
                      setShowTemplateModal(true);
                    }
                  }}
                >
                  <div className="acard-top">
                    <div className="acard-ico-wrap" style={{ background:`${section.color}12` }}>
                      {act.icon}
                    </div>
                    <div className="acard-arr">→</div>
                  </div>
                  <div className="acard-lbl">{act.label}</div>
                  <div className="acard-desc">{act.desc}</div>
                </div>
              ))}
            </div>

            {/* Publish banner */}
            <div className={`pub-banner ${isPublished ? '' : 'offline'}`}>
              <div className="pub-text">
                <h3>{isPublished ? '✅ Boutique en ligne' : '⚠️ Boutique hors ligne'}</h3>
                <p>
                  {isPublished
                    ? 'Accessible aux visiteurs — dernière mise à jour il y a 2h'
                    : 'Publiez votre boutique pour la rendre visible au public'}
                </p>
              </div>
              <div className="pub-btns">
                <button className="btn btn-glass" onClick={() => setIsPublished(p => !p)}>
                  {isPublished ? 'Dépublier' : 'Publier'}
                </button>
                <button className="btn btn-solid-white">
                  Voir le site →
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Template Selection Modal - Larger + Preview inside */}
      {showTemplateModal && (
        <div className="modal-overlay" onClick={() => setShowTemplateModal(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{previewMode ? 'Aperçu du thème' : 'Choisir un nouveau thème'}</h2>
              <button className="modal-close" onClick={() => {
                if (previewMode) closePreview();
                else setShowTemplateModal(false);
              }}>✕</button>
            </div>
            <div className="modal-content">
              {previewMode && previewTemplateId ? (
                <>
                  <div className="preview-header">
                    <button className="btn-back-to-list" onClick={closePreview}>
                      ← Retour à la liste
                    </button>
                  </div>
                  <iframe
                    src={`/preview/${previewTemplateId}`}
                    className="preview-iframe"
                    title="Aperçu du template"
                  />
                </>
              ) : (
                <>
                  {templatesLoading && (
                    <div style={{ textAlign: 'center', padding: '2rem' }}>Chargement des templates...</div>
                  )}
                  {!templatesLoading && templates.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>Aucun template trouvé.</div>
                  )}
                  {!templatesLoading && templates.length > 0 && (
                    <div className="templates-grid">
                      {templates.map((template) => (
                        <div
                          key={template.id}
                          className={`template-card ${selectedTemplateId === template.id ? 'selected' : ''}`}
                        >
                          <Image
                            src={template.preview_image || '/placeholder.jpg'}
                            alt={template.display_name}
                            width={300}
                            height={200}
                            className="template-image"
                          />
                          <div className="template-info">
                            <div className="template-title">{template.display_name}</div>
                            <div className="template-desc">{template.description?.slice(0, 80)}...</div>
                            {template.is_premium && (
                              <span className="premium-badge">Premium</span>
                            )}
                            <div className="template-actions">
                              <button
                                className="btn-preview"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openPreview(template.id);
                                }}
                              >
                                Aperçu
                              </button>
                              <button
                                className="btn-preview"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTemplateId(template.id);
                                }}
                                style={{
                                  background: selectedTemplateId === template.id ? '#1A4D8C' : 'transparent',
                                  color: selectedTemplateId === template.id ? 'white' : '#1A4D8C',
                                  borderColor: '#1A4D8C',
                                }}
                              >
                                Sélectionner
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
            {!previewMode && (
              <div className="modal-actions">
                <button className="btn-cancel" onClick={() => setShowTemplateModal(false)}>
                  Annuler
                </button>
                <button
                  className="btn-confirm"
                  disabled={!selectedTemplateId || submittingTemplate}
                  onClick={handleChangeTemplate}
                >
                  {submittingTemplate ? 'Mise à jour...' : 'Appliquer ce thème'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}