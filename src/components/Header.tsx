import React, { useState } from 'react';
import { BookA, BookOpen, Home, Newspaper, ShieldCheck } from 'lucide-react';
import elikiaLogoImg from '../assets/images/elikia_ecole_logo_1795528791172.jpg';
import { AppView, StudentProfile } from '../types/education';

interface HeaderProps {
  currentView: AppView;
  student: StudentProfile | null;
  onNavigate: (view: AppView) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  student,
  onNavigate,
}) => {
  const [logoError, setLogoError] = useState(false);

  const isCatalogActive =
    currentView === 'catalog' ||
    currentView === 'course' ||
    currentView === 'lesson' ||
    currentView === 'conjugation' ||
    currentView === 'atlas';

  const firstName = student ? student.fullName.split(' ')[0] : '';

  return (
    <>
      <header className="sticky top-0 z-30 h-13 md:h-16 bg-[#FAFAF7]/95 backdrop-blur-sm border-b border-[#E6E2D8]">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line brand mark + wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-[#1A1916] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD] cursor-pointer"
          >
            <span className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg overflow-hidden border border-[#E6E2D8] bg-[#FAFAF7] flex items-center justify-center shrink-0">
              {logoError ? (
                <BookOpen className="w-4 h-4 text-[#0B5CAD]" />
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
            <span>Elikia École</span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                currentView === 'home'
                  ? 'text-[#0B5CAD] underline decoration-2 underline-offset-8'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Accueil
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isCatalogActive
                  ? 'text-[#0B5CAD] underline decoration-2 underline-offset-8'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Cours
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dictionary')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                currentView === 'dictionary'
                  ? 'text-[#0B5CAD] underline decoration-2 underline-offset-8'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Dictionnaire
            </button>
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                currentView === 'news'
                  ? 'text-[#0B5CAD] underline decoration-2 underline-offset-8'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Actualité
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                currentView === 'admin'
                  ? 'text-[#0B5CAD] underline decoration-2 underline-offset-8'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Admin
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            {student ? (
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer truncate max-w-[160px]"
              >
                {firstName}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('auth')}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                S’inscrire
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile bottom thumb-zone navigation */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#FFFFFF]/95 backdrop-blur-sm border-t border-[#E6E2D8]"
      >
        <div className="grid h-full grid-cols-5 items-center">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`flex flex-col items-center justify-center h-full min-w-[44px] cursor-pointer ${
              currentView === 'home' ? 'text-[#0B5CAD]' : 'text-[#5C574D]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">
              Accueil
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className={`flex flex-col items-center justify-center h-full min-w-[44px] cursor-pointer ${
              isCatalogActive ? 'text-[#0B5CAD]' : 'text-[#5C574D]'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">
              Cours
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('dictionary')}
            className={`flex flex-col items-center justify-center h-full min-w-[44px] cursor-pointer ${
              currentView === 'dictionary' ? 'text-[#0B5CAD]' : 'text-[#5C574D]'
            }`}
          >
            <BookA className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">
              Dico
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('news')}
            className={`flex flex-col items-center justify-center h-full min-w-[44px] cursor-pointer ${
              currentView === 'news' ? 'text-[#0B5CAD]' : 'text-[#5C574D]'
            }`}
          >
            <Newspaper className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">
              Actualité
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className={`flex flex-col items-center justify-center h-full min-w-[44px] cursor-pointer ${
              currentView === 'admin' ? 'text-[#0B5CAD]' : 'text-[#5C574D]'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5 whitespace-nowrap">
              Admin
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
