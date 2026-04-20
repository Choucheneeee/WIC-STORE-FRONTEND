// components/store/Sidebar.tsx
'use client';

import { SECTIONS } from "@/lib/constants";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (id: string) => void;
  mounted: boolean;
  mobileNavOpen: boolean;
  onMobileNavClose: () => void;
}

export default function Sidebar({
  activeSection,
  onSectionChange,
  mounted,
  mobileNavOpen,
  onMobileNavClose
}: SidebarProps) {
  return (
    <>
      <div className={`overlay ${mobileNavOpen ? 'show' : ''}`} onClick={onMobileNavClose} />
      <nav className={`sidebar ${mounted ? 'in' : ''} ${mobileNavOpen ? 'mob-open' : ''}`}>
        {SECTIONS.map((sec:any) => {
          const isActive = activeSection === sec.id;
          const isCoral = sec.color === '#FF6B6B';
          return (
            <div
              key={sec.id}
              className={`nav-item ${isActive ? (isCoral ? 'active-coral' : 'active') : ''}`}
              onClick={() => { onSectionChange(sec.id); onMobileNavClose(); }}
            >
              <span className="nav-ico">{sec.icon}</span>
              <span className="nav-lbl">{sec.label}</span>
            </div>
          );
        })}
      </nav>
    </>
  );
}