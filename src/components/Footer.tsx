import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import elikiaLogoImg from '../assets/images/elikia_ecole_logo_1795528791172.jpg';
import { AppView, SectionId } from '../types/education';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onOpenSection: (sectionId: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSection }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="mt-16 pb-20 md:pb-10">
      <div className="kuba-divider" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm text-[#5C574D]">
        <div className="inline-flex items-center gap-2.5 whitespace-nowrap">
          <span className="h-7 w-7 rounded-lg overflow-hidden border border-[#E6E2D8] bg-[#FAFAF7] flex items-center justify-center shrink-0">
            {logoError ? (
              <BookOpen className="w-3.5 h-3.5 text-[#0B5CAD]" />
            ) : (
              <img
                src={elikiaLogoImg}
                alt="Logo Elikia École"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full object-cover scale-125"
              />
            )}
          </span>
          <p className="font-display font-bold text-[#1A1916]">Elikia École</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
          <button
            type="button"
            onClick={() => onOpenSection('sante')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Santé
          </button>
          <button
            type="button"
            onClick={() => onOpenSection('langue')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Langue
          </button>
          <button
            type="button"
            onClick={() => onOpenSection('culture')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Culture
          </button>
          <button
            type="button"
            onClick={() => onOpenSection('technologie')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Technologie
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dictionary')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Dictionnaire
          </button>
          <button
            type="button"
            onClick={() => onNavigate('pathways')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Parcours
          </button>
          <button
            type="button"
            onClick={() => onNavigate('news')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Actualité
          </button>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Tarifs
          </button>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Tableau de bord
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className="hover:text-[#1A1916] transition-colors cursor-pointer"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
};
