// components/store/ActionCardsGrid.tsx
import ActionCard from './ActionCard';

interface ActionCardsGridProps {
  actions: any[];
  sectionColor: string;
  onActionClick: (actionId: string) => void;
}

export default function ActionCardsGrid({ actions, sectionColor, onActionClick }: ActionCardsGridProps) {
  return (
    <div className="cards-grid">
      {actions.map((act, idx) => (
        <ActionCard
          key={act.id}
          action={act}
          sectionColor={sectionColor}
          onClick={() => onActionClick(act.id)}
          delay={idx * 55}
        />
      ))}
    </div>
  );
}