'use client';
import { useDesign } from '@/context/DesignContext';

interface OpeningHoursProps {
  hours?: {
    monday?: string;
    tuesday?: string;
    wednesday?: string;
    thursday?: string;
    friday?: string;
    saturday?: string;
    sunday?: string;
  };
  design?: any;
  style?: React.CSSProperties;
}

const defaultHours = {
  monday: '09:00 - 18:00',
  tuesday: '09:00 - 18:00',
  wednesday: '09:00 - 18:00',
  thursday: '09:00 - 18:00',
  friday: '09:00 - 18:00',
  saturday: '10:00 - 16:00',
  sunday: 'Closed',
};

const dayLabels: Record<keyof typeof defaultHours, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday',
};

export default function OpeningHours({
  hours = defaultHours,
  design: propDesign,
  style,
}: OpeningHoursProps) {
  const contextDesign = useDesign();
  const design = propDesign || contextDesign;

  const bgColor = design?.colors?.background || '#FFFFFF';
  const textColor = design?.colors?.text || '#1E1E1E';
  const textLight = design?.colors?.textLight || '#6B6B6B';
  const borderColor = design?.colors?.border || '#E8E4DA';
  const headingFont = design?.typography?.headingFont || "'Inter', sans-serif";
  const bodyFont = design?.typography?.bodyFont || "'Inter', sans-serif";
  const containerMaxWidth = design?.spacing?.containerMaxWidth || '1200px';
  const sectionPaddingTop = design?.spacing?.sectionPaddingTop || '60px';
  const sectionPaddingBottom = design?.spacing?.sectionPaddingBottom || '60px';

  // Merge hours with defaults for missing days
  const mergedHours = { ...defaultHours, ...hours };

  return (
    <section
      className="opening-hours-section"
      style={{
        background: bgColor,
        padding: `${sectionPaddingTop} 0 ${sectionPaddingBottom} 0`,
        ...style,
      }}
    >
      <div className="container" style={{ maxWidth: containerMaxWidth, margin: '0 auto', padding: '0 1.5rem' }}>
        <h2
          className="opening-hours-title"
          style={{
            fontFamily: headingFont,
            fontSize: '1.8rem',
            fontWeight: 600,
            color: textColor,
            marginBottom: '1.5rem',
            textAlign: 'center',
          }}
        >
          Opening Hours
        </h2>
        <div
          className="opening-hours-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '1rem',
          }}
        >
          {Object.entries(mergedHours).map(([day, time]) => (
            <div
              key={day}
              className="opening-hours-item"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderBottom: `1px solid ${borderColor}`,
                fontFamily: bodyFont,
                fontSize: '0.95rem',
              }}
            >
              <span style={{ color: textLight, fontWeight: 500 }}>
                {dayLabels[day as keyof typeof dayLabels] || day}
              </span>
              <span style={{ color: textColor, fontWeight: 600 }}>{time}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}