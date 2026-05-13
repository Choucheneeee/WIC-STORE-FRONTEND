// components/store/SectionHeader.tsx
interface SectionHeaderProps {
  section: {
    icon: string;
    label: string;
    color: string;
    actions: any[];
  };
}

export default function SectionHeader({ section }: SectionHeaderProps) {
  const isAccent = section.color === '#FF6B6B';
  return (
    <div className="sec-hdr">
      <div className="sec-left">
        <div className="sec-badge" style={{ background: `${section.color}14` }}>
          {section.icon}
        </div>
        <h2 className="sec-title">{section.label}</h2>
        <span className={`sec-count ${isAccent ? 'coral' : ''}`}>
          {section.actions.length} actions
        </span>
      </div>
    </div>
  );
}