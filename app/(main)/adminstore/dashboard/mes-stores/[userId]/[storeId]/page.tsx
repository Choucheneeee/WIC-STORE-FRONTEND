// app/adminstore/stores/[storeId]/page.tsx
'use client';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { SECTIONS } from '@/lib/constants';
import TopBar from '@/components/store/TopBar';
import Sidebar from '@/components/store/Sidebar';
import StoreInfoCard from '@/components/store/StoreInfoCard';
import StatsRow from '@/components/store/StatsRow';
import SectionHeader from '@/components/store/SectionHeader';
import ActionCardsGrid from '@/components/store/ActionCardsGrid';
import PublishBanner from '@/components/store/PublishBanner';
import TemplateModal from '@/components/store/TemplateModal/TemplateModal';
import ProductsModal from '@/components/store/ProductsModal/ProductsModal';
import AddProductModal from '@/components/store/AddProductModal/AddProductModal';
import CategoriesModal from '@/components/store/CategoriesModal/CategoriesModal';
import PromotionsModal from '@/components/store/PromotionsModal/PromotionsModal';
import MembersModal from '@/components/store/MembersModal/MembersModal';
import { DesignSettings } from '@/context/DesignContext';
import ColorsModal from '@/components/store/ColorsModal/ColorsModal';
import LiveColorEditor from '@/components/store/LiveColorEditor/LiveColorEditor';
import LayoutModal from '@/components/store/LayoutModal/LayoutModal';
import SubdomainModal from '@/components/store/SubdomainModal/SubdomainModal';
import StoreSettingsModal from '@/components/store/StoreSettingsModal/StoreSettingsModal';
import LiveTextEditor from '@/components/store/LiveTextEditor/LiveTextEditor';
import LiveImageEditor from '@/components/store/LiveImageEditor/LiveImageEditor';

export default function StoreDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { storeId } = params;
  const [settingsModalMode, setSettingsModalMode] = useState<'profile' | 'logo' | 'hours' | 'social' | 'location' | null>(null);
  const [storeData, setStoreData] = useState<any>(null);
  const [storeLoading, setStoreLoading] = useState(true);
  const [showImageEditor, setShowImageEditor] = useState(false);


  const [storeError, setStoreError] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<
    'template' | 'products' | 'addProduct' | 'categories' | 'promotions' | 'members' | null>
  (null);
  const [submittingTemplate, setSubmittingTemplate] = useState(false);
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  const [mounted, setMounted] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [mobileNav, setMobileNav] = useState(false);
  const [currentTemplateId, setCurrentTemplateId] = useState<string | null>(null);
  const [colorConfig, setColorConfig] = useState<any>(null); // will hold designSettings
  const [showColorsModal, setShowColorsModal] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
const [showLayoutModal, setShowLayoutModal] = useState(false);
const [showSubdomainModal, setShowSubdomainModal] = useState(false);
const [showTextEditor, setShowTextEditor] = useState(false);




const handleSaveLayout = async (newJsonConfig: any) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`/api/store/${storeId}/layout`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ json_config: newJsonConfig }),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update layout');
  }
  alert('Mise en page mise à jour avec succès !');
};
  const fetchCurrentTemplate = async () => {
  try {
    const token = localStorage.getItem('token');
    const res = await fetch(`/api/store/${storeId}/template`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data = await res.json();
      setCurrentTemplateId(data.templateId || null);
    } else {
      setCurrentTemplateId(null);
    }
  } catch (err) {
    console.error('Failed to fetch current template:', err);
    setCurrentTemplateId(null);
  }
};


const [showLiveEditor, setShowLiveEditor] = useState(false);


  const handleProductAdded = () => {
    // If you want to refresh the list modal when it's open, you'd need a ref or context.
    // Simpler: the list modal will fetch fresh data each time it opens.
    // So nothing to do here unless you want to emit an event.
  };

  // Add this function (extracted from the existing useEffect)
const fetchStoreData = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      // router.push('/login');
      return;
    }

    const response = await fetch(`/api/store/${storeId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (response.status === 401) {
      localStorage.removeItem('token');
      // router.push('/login');
      return;
    }

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Erreur lors du chargement de la boutique');
    }

    const data = await response.json();
    setStoreData(data);
    if (data.color_config) {
      setColorConfig(data.color_config.designSettings || null);
    }
    setCurrentTemplateId(data.template_id || null);   // adjust field name if needed
  } catch (err: any) {
    setStoreError(err.message);
  } finally {
    setStoreLoading(false);
  }
};

// Then replace the useEffect that fetches store data:
useEffect(() => {
  if (storeId) {
    fetchStoreData();
  }
}, [storeId, router]);

  const handleSaveColors = async (newDesign: DesignSettings) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`/api/store/${storeId}/design`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ designSettings: newDesign }),
  });
  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.message || 'Failed to update colors');
  }
  // Update local state to reflect new colors
  setColorConfig(newDesign);
  // Optionally refresh other parts of the page
};

useEffect(() => {
  if (storeId) {
    fetchCurrentTemplate();
  }
}, [storeId]);


useEffect(() => {
    const fetchStore = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          // router.push('/login');
          return;
        }

        const response = await fetch(`/api/store/${storeId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 401) {
          localStorage.removeItem('token');
          // router.push('/login');
          return;
        }

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Erreur lors du chargement de la boutique');
        }

        const data = await response.json();
        setStoreData(data);
        if (data.color_config) {
            setColorConfig(data.color_config.designSettings || null);
          }
        setCurrentTemplateId(data.template_id || null);   // adjust field name if needed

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


  useEffect(() => { setTimeout(() => setMounted(true), 60); }, []);
  useEffect(() => { mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' }); }, [active]);

const handleApplyTemplate = async (templateId: string) => {
  setSubmittingTemplate(true);
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      // router.push('/login');
      return;
    }

    // ✅ Add /api prefix
    const response = await fetch(`/api/templates/select/${templateId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ store_id: Number(storeId) }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Erreur lors du changement de template');
    }

    const result = await response.json();
    alert(result.message || 'Template appliqué avec succès !');

    await fetchCurrentTemplate();

    // Optional: refresh store data or redirect
    // router.refresh();
  } catch (err: any) {
    alert(err.message);
  } finally {
    setSubmittingTemplate(false);
  }
};

  const section = SECTIONS.find(s => s.id === active)!;

  return (
    <div className="shell">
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
      <TopBar
        storeId={storeId as string}
        isPublished={isPublished}
        onTogglePublish={() => setIsPublished(p => !p)}
        onMobileNavToggle={() => setMobileNav(o => !o)}
        mounted={mounted}
      />

      <div className="body-row">
        <Sidebar
          activeSection={active}
          onSectionChange={setActive}
          mounted={mounted}
          mobileNavOpen={mobileNav}
          onMobileNavClose={() => setMobileNav(false)}
        />

        <main className={`main ${mounted ? 'in' : ''}`} ref={mainRef}>
          <StoreInfoCard storeData={storeData} loading={storeLoading} error={storeError} />
          <StatsRow />
          <SectionHeader section={section} />
          <ActionCardsGrid
            actions={section.actions}
            sectionColor={section.color}
            onActionClick={(actionId) => {
              console.log('Action clicked:', actionId);
              if (actionId === 'change-template') setActiveModal('template');
              else if (actionId === 'colors') {
                setShowLiveEditor(true);
              }
              else if (actionId === 'list-products') setActiveModal('products');
              else if (actionId === 'add-product') setActiveModal('addProduct');
              else if (actionId === 'categories') setActiveModal('categories');
              else if (actionId === 'promotions') setActiveModal('promotions');
              else if (actionId === 'list-members') setActiveModal('members');
              else if (actionId === 'add-member') setActiveModal('members');
              else if (actionId === 'layout') setShowLayoutModal(true);

              else if (actionId === 'subdomain') setShowSubdomainModal(true);
              else if (actionId === 'edit-profile') setShowTextEditor(true);
              else if (actionId === 'logo-cover') setShowImageEditor(true);



              else if (actionId === 'opening-hours') setSettingsModalMode('hours');
              else if (actionId === 'social-links') setSettingsModalMode('social');
              else if (actionId === 'location') setSettingsModalMode('location');

            }}
          />
          <PublishBanner isPublished={isPublished} onTogglePublish={() => setIsPublished(p => !p)} />
</main>
</div>

{/* Template Modal */}
{activeModal === 'template' && (
  <TemplateModal
    isOpen={true}
    onClose={() => setActiveModal(null)}
    onApplyTemplate={handleApplyTemplate}
    submitting={submittingTemplate}
    storeId={storeId as string}
  />
)}

{/* Products Modal */}
{activeModal === 'products' && (
  <ProductsModal
    isOpen={true}
    onClose={() => setActiveModal(null)}
    storeId={storeId as string}
  />
)}

{showTextEditor && (
  <LiveTextEditor
    isOpen={true}
    onClose={() => setShowTextEditor(false)}
    storeId={storeId as string}
    onSave={() => {
      fetchStoreData();
      fetchCurrentTemplate();
    }}
  />
)}

{settingsModalMode && (
  <StoreSettingsModal
    isOpen={true}
    onClose={() => setSettingsModalMode(null)}
    storeId={storeId as string}
    mode={settingsModalMode}
  />
)}

{/* Add Product Modal */}
{activeModal === 'addProduct' && (
  <AddProductModal
    isOpen={true}
    onClose={() => setActiveModal(null)}
    storeId={storeId as string}
    onProductAdded={handleProductAdded}
  />
)}

{showImageEditor && (
  <LiveImageEditor
    isOpen={true}
    onClose={() => setShowImageEditor(false)}
    storeId={storeId as string}
    onSave={() => {
      fetchStoreData();
      fetchCurrentTemplate();
    }}
  />
)}

      {showLiveEditor && (
  <LiveColorEditor
    isOpen={true}
    onClose={() => setShowLiveEditor(false)}
    storeId={storeId as string}
    onSave={handleSaveColors}
  />
)}

{/* Categories Modal */}
{activeModal === 'categories' && (
  <CategoriesModal
    isOpen={true}
    onClose={() => setActiveModal(null)}
    storeId={storeId as string}
  />
)}

{/* Promotions Modal */}
{activeModal === 'promotions' && (
  <PromotionsModal
    isOpen={true}
    onClose={() => setActiveModal(null)}
    storeId={storeId as string}
  />
)}
{showLayoutModal && (
  <LayoutModal
    isOpen={true}
    onClose={() => setShowLayoutModal(false)}
    storeId={storeId as string}
    onSave={handleSaveLayout}
  />
)}


{/* Members Modal */}
{activeModal === 'members' && (
  <MembersModal
    isOpen={true}
    onClose={() => setActiveModal(null)}
    storeId={storeId as string}
  />
)}

{/* Subdomain Modal */}
{showSubdomainModal && (
  <SubdomainModal
    isOpen={true}
    onClose={() => setShowSubdomainModal(false)}
    storeId={storeId as string}
  />
)}
</div>
);
}