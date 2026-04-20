// components/store/StatCard.tsx

import AnimNum from "./AnimNum";

interface StatCardProps {
  icon: string;
  bg: string;
  value: number;
  label: string;
  trend: string;
  trendClass: string;
  suffix?: string;
  delay: number;
}

export default function StatCard({ icon, bg, value, label, trend, trendClass, suffix, delay }: StatCardProps) {
  return (
    <div className="stat-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="stat-ico" style={{ background: bg }}>{icon}</div>
      <div className="stat-num"><AnimNum val={value} suffix={suffix} /></div>
      <div className="stat-lbl">{label}</div>
      <div className={`stat-trend ${trendClass}`}>{trend}</div>
    </div>
  );
}