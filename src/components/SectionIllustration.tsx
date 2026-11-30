import React, { useState } from 'react';
import { BookOpen, Globe, HeartPulse, Laptop } from 'lucide-react';
import { SectionInfo } from '../types/education';

interface SectionIllustrationProps {
  section: SectionInfo;
  lowBandwidthMode: boolean;
  className?: string;
}

export const SectionIllustration: React.FC<SectionIllustrationProps> = ({
  section,
  lowBandwidthMode,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const renderIcon = () => {
    const iconProps = { className: 'w-9 h-9', style: { color: section.accentHex } };
    switch (section.id) {
      case 'sante':
        return <HeartPulse {...iconProps} />;
      case 'langue':
        return <Globe {...iconProps} />;
      case 'culture':
        return <BookOpen {...iconProps} />;
      case 'technologie':
        return <Laptop {...iconProps} />;
    }
  };

  if (lowBandwidthMode || imgError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden border-b border-[#E6E2D8] ${className}`}
        style={{ backgroundColor: section.surfaceTint }}
      >
        <div className="flex flex-col items-center gap-2 px-4 py-6 text-center">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xs border border-[#E6E2D8]"
          >
            {renderIcon()}
          </div>
          <span className="text-xs font-medium text-[#5C574D]">
            {lowBandwidthMode ? 'Mode connexion faible activé' : section.title}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3F0E8] ${className}`}>
      <img
        src={section.imagePath}
        alt={section.imageAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </div>
  );
};
