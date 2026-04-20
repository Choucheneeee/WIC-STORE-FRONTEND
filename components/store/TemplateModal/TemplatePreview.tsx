// components/store/TemplateModal/TemplatePreview.tsx
interface TemplatePreviewProps {
  templateId: string;
  onBack: () => void;
}

export default function TemplatePreview({ templateId, onBack }: TemplatePreviewProps) {
  return (
    <>
      <div className="preview-header">
        <button className="btn-back-to-list" onClick={onBack}>
          ← Retour à la liste
        </button>
      </div>
      <iframe
        src={`/preview/${templateId}`}
        className="preview-iframe"
        title="Aperçu du template"
      />
    </>
  );
}