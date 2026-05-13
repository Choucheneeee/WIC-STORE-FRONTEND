// components/store/ActionCard.tsx
interface ActionCardProps {
  action: {
    id: string;
    icon: string;
    label: string;
    desc: string;
  };
  sectionColor: string;
  onClick: () => void;
  delay: number;
}

export default function ActionCard({ action, sectionColor, onClick, delay }: ActionCardProps) {
  const isAccent = sectionColor === '#FF6B6B';
  return (
    <div
      className={`acard ${isAccent ? 'coral' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
      onClick={onClick}
    >
      <div className="acard-top">
        <div className="acard-ico-wrap" style={{ background: `${sectionColor}12` }}>
          {action.icon}
        </div>
        <div className="acard-arr">→</div>
      </div>
      <div className="acard-lbl">{action.label}</div>
      <div className="acard-desc">{action.desc}</div>
    </div>
  );
}