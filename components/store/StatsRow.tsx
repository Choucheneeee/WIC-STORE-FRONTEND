// components/store/StatsRow.tsx
import StatCard from './StatCard';

const statsData = [
  { ico:'👁️', bg:'#EBF2FC', val:4820, lbl:'Visiteurs / mois', trend:'↑ +12% ce mois', tcls:'t-up' },
  { ico:'🛍️', bg:'#FFF0F0', val:148,  lbl:'Produits actifs',   trend:'4 en rupture',   tcls:'t-warn' },
  { ico:'📄', bg:'#EBF2FC', val:23,   lbl:'Pages indexées',    trend:'Sitemap à jour', tcls:'t-info' },
  { ico:'📈', bg:'#F0FDF4', val:87,   lbl:'Score SEO',         trend:'↑ Bon niveau',   tcls:'t-up', sfx:'%' },
];

export default function StatsRow() {
  return (
    <div className="stats-row">
      {statsData.map((stat, i) => (
        <StatCard
          key={i}
          icon={stat.ico}
          bg={stat.bg}
          value={stat.val}
          label={stat.lbl}
          trend={stat.trend}
          trendClass={stat.tcls}
          suffix={stat.sfx}
          delay={i * 65}
        />
      ))}
    </div>
  );
}