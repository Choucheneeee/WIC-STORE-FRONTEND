// components/store/TemplateModal/TemplateCard.tsx
import Image from 'next/image';

interface TemplateCardProps {
  template: any;
  isSelected: boolean;
  onSelect: () => void;
  onPreview: () => void;
}

export default function TemplateCard({ template, isSelected, onSelect, onPreview }: TemplateCardProps) {
  return (
    <div className={`template-card ${isSelected ? 'selected' : ''}`}>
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
        {template.is_premium && <span className="premium-badge">Premium</span>}
        <div className="template-actions">
          <button className="btn-preview" onClick={(e) => { e.stopPropagation(); onPreview(); }}>
            Aperçu
          </button>
          <button
            className="btn-preview"
            onClick={(e) => { e.stopPropagation(); onSelect(); }}
            style={{
              background: isSelected ? '#1A4D8C' : 'transparent',
              color: isSelected ? 'white' : '#1A4D8C',
              borderColor: '#1A4D8C',
            }}
          >
            Sélectionner
          </button>
        </div>
      </div>
    </div>
  );
}