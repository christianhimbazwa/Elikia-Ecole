import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookA,
  CheckCircle2,
  Compass,
  CreditCard,
  Download,
  Lock,
  Search,
} from 'lucide-react';
import { COURSES, SECTION_MAP, SECTIONS } from '../data/drcData';
import {
  CourseLevel,
  SectionId,
  StudentEntitlement,
  StudentProgress,
} from '../types/education';
import {
  formatPriceDual,
  getCoursePriceCdf,
  getCoursePriceUsd,
  hasActivePass,
  hasCourseAccess,
} from '../utils/billingStorage';
import { AdSlot } from './AdSlot';

interface CatalogViewProps {
  selectedSection: SectionId | 'all';
  onSelectSection: (section: SectionId | 'all') => void;
  progress: StudentProgress;
  entitlement: StudentEntitlement;
  lowBandwidthMode: boolean;
  isOnline: boolean;
  adsVersion: number;
  onStatsChange: () => void;
  onOpenCourse: (courseId: string) => void;
  onOpenPricing: (courseId?: string) => void;
  onOpenDictionary: () => void;
  onOpenConjugation: () => void;
  onOpenAtlas: () => void;
  onToggleOffline: (courseId: string) => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  selectedSection,
  onSelectSection,
  progress,
  entitlement,
  lowBandwidthMode,
  isOnline,
  adsVersion,
  onStatsChange,
  onOpenCourse,
  onOpenPricing,
  onOpenDictionary,
  onOpenConjugation,
  onOpenAtlas,
  onToggleOffline,
}) => {
  const [selectedLevel, setSelectedLevel] = useState<CourseLevel | 'all'>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [query, setQuery] = useState('');
  const passActive = hasActivePass(entitlement);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (selectedSection !== 'all' && course.sectionId !== selectedSection) {
        return false;
      }
      if (selectedLevel !== 'all' && course.level !== selectedLevel) {
        return false;
      }
      if (priceFilter === 'free' && !course.isFree) {
        return false;
      }
      if (priceFilter === 'paid' && course.isFree) {
        return false;
      }
      if (q) {
        const hay = `${course.title} ${course.subtitle}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [selectedSection, selectedLevel, priceFilter, query]);

  const activeSectionInfo =
    selectedSection !== 'all' ? SECTION_MAP[selectedSection] : null;

  return (
    <div className="space-y-8 pt-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
            {activeSectionInfo
              ? `Section ${activeSectionInfo.title}`
              : 'Catalogue des cours'}
          </h1>
          <p className="text-base text-[#5C574D] max-w-2xl">
            {activeSectionInfo
              ? activeSectionInfo.description
              : '10 cours d’initiation gratuits et 9 formations avancées payantes (avec Leçon 1 offerte en aperçu).'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenPricing()}
          className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FBF2E3] hover:bg-[#F5E4C3] border border-[#D98218]/30 text-sm font-semibold text-[#9A5800] inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <CreditCard className="w-4 h-4 shrink-0" />
          <span>{passActive ? 'Pass Elikia actif' : 'Pass Elikia · Tarifs'}</span>
        </button>
      </div>

      {/* Outils Langue : Conjugaison complète & Dictionnaire */}
      {(selectedSection === 'langue' || selectedSection === 'all') && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="rounded-3xl bg-[#E9F2FB] border border-[#E6E2D8] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0B5CAD]">
                Outil Cours · Tous les verbes, temps et modes (37 langues)
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1916]">
                Atelier de conjugaison complète
              </h2>
              <p className="text-sm text-[#5C574D]">
                Tous les verbes en français, anglais et langues des 26 provinces de la RDC (swahili, lingala, kikongo, tshiluba, kibembe, kivira, kinyarwanda, mashi, lokele, mangbetu, tshokwe…) avec voix homme native et quiz.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenConjugation}
              className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap self-start cursor-pointer"
            >
              <span>Apprendre tous les verbes</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </section>

          <section className="rounded-3xl bg-[#FBF2E3] border border-[#E6E2D8] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#9A5800]">
                Outil Langue · 36 langues & recherche dans les deux sens
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1916]">
                Dictionnaire des langues locales
              </h2>
              <p className="text-sm text-[#5C574D]">
                Toutes les grandes langues des 26 provinces de la RDC (Est, Kasaï, Katanga, Grand Nord, Équateur, Ouest) et l’anglais — avec significations vérifiées et quiz de vocabulaire.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenDictionary}
              className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#B86B00] hover:opacity-95 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap self-start cursor-pointer"
            >
              <BookA className="w-4 h-4 shrink-0" />
              <span>Ouvrir le dictionnaire</span>
            </button>
          </section>
        </div>
      )}

      {/* Atlas Culturel : 26 Provinces, Peuples, Langues & Cultures */}
      {(selectedSection === 'culture' || selectedSection === 'all') && (
        <section className="rounded-3xl bg-[#FAECE9] border border-[#E6E2D8] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-[#A83B24]">
              Outil Culture & Langues · 26 Provinces · Peuples & Traditions
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1916]">
              Atlas des 26 provinces : Peuples, Langues & Cultures de la RDC
            </h2>
            <p className="text-sm text-[#5C574D]">
              Consultez chaque province et ses territoires, les peuples autochtones et ethnies correspondantes, plus de 100 parlers locaux avec écoute vocale native, ainsi que les royaumes, masques, danses, rites et cuisines.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAtlas}
            className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#A83B24] hover:opacity-95 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 self-start md:self-center cursor-pointer"
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>Explorer l’Atlas RDC</span>
          </button>
        </section>
      )}

      {/* Filters & Search */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Section tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3F0E8]">
            <button
              type="button"
              onClick={() => onSelectSection('all')}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedSection === 'all'
                  ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Tout voir
            </button>
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => onSelectSection(sec.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedSection === sec.id
                    ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                    : 'text-[#5C574D] hover:text-[#1A1916]'
                }`}
              >
                {sec.title}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un cours…"
              aria-label="Rechercher un cours"
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916] placeholder:text-[#5C574D]/70 focus:outline-2 focus:outline-[#0B5CAD]"
            />
          </div>
        </div>

        {/* Level & Price segmented filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E6E2D8]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#5C574D] mr-1">Niveau :</span>
            {(['all', 'Débutant', 'Intermédiaire', 'Avancé'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-[#1A1916] text-white'
                    : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
                }`}
              >
                {lvl === 'all' ? 'Tous niveaux' : lvl}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {([
              { id: 'all', label: 'Tous tarifs' },
              { id: 'free', label: 'Gratuits' },
              { id: 'paid', label: 'Payants' },
            ] as const).map((pf) => (
              <button
                key={pf.id}
                type="button"
                onClick={() => setPriceFilter(pf.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  priceFilter === pf.id
                    ? 'bg-[#B86B00] text-white'
                    : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
                }`}
              >
                {pf.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-8 text-center space-y-3">
          <p className="text-base font-semibold text-[#1A1916]">
            Aucun cours ne correspond à votre recherche.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectSection('all');
              setSelectedLevel('all');
              setPriceFilter('all');
              setQuery('');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] text-white text-sm font-semibold cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course, idx) => {
            const sec = SECTION_MAP[course.sectionId];
            const completedInCourse = course.lessons.filter((l) =>
              Boolean(progress.completedLessons[l.id])
            ).length;
            const totalLessons = course.lessons.length;
            const pct = Math.round((completedInCourse / totalLessons) * 100);
            const isSavedOffline = progress.savedOfflineCourseIds.includes(course.id);
            const isUnlocked = hasCourseAccess(entitlement, course);
            const priceCdf = getCoursePriceCdf(course);
            const priceUsd = getCoursePriceUsd(course);

            return (
              <React.Fragment key={course.id}>
                <article className="flex flex-col justify-between rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 space-y-5">
                  <div className="space-y-3">
                    {/* Unboxed clean metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C574D]">
                      <div>
                        <span style={{ color: sec.accentHex }} className="font-semibold">
                          {sec.title}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{course.level}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="tabular-nums">{course.estimatedMinutes} min</span>
                      </div>
                      <span
                        className={`text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap ${
                          course.isFree || isUnlocked
                            ? 'text-[#157A52]'
                            : 'text-[#B86B00]'
                        }`}
                      >
                        {course.isFree ? (
                          'Gratuit'
                        ) : isUnlocked ? (
                          'Débloqué'
                        ) : (
                          <>
                            <Lock className="w-3 h-3 shrink-0" />
                            <span>{formatPriceDual(priceCdf, priceUsd)}</span>
                          </>
                        )}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-[#1A1916] leading-snug">
                      {course.title}
                    </h2>
                    <p className="text-sm text-[#5C574D] leading-relaxed">
                      {course.subtitle}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Progress bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[#5C574D]">
                        <span className="tabular-nums">
                          {completedInCourse}/{totalLessons} leçons terminées
                        </span>
                        <span className="font-mono-num font-semibold text-[#1A1916]">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#F3F0E8] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${pct}%`,
                            backgroundColor: sec.accentHex,
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenCourse(course.id)}
                        className="flex-1 min-h-[48px] px-4 py-3 rounded-xl text-white text-sm font-semibold inline-flex items-center justify-between transition-opacity hover:opacity-95 cursor-pointer"
                        style={{ backgroundColor: sec.accentHex }}
                      >
                        <span>{completedInCourse > 0 ? 'Continuer' : 'Ouvrir le cours'}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (!isUnlocked) {
                            onOpenPricing(course.id);
                            return;
                          }
                          onToggleOffline(course.id);
                        }}
                        title={
                          !isUnlocked
                            ? 'Cours payant — débloquer pour télécharger hors-ligne'
                            : isSavedOffline
                            ? 'Retirer du mode hors-ligne'
                            : 'Enregistrer hors-ligne'
                        }
                        aria-label={
                          !isUnlocked
                            ? `Débloquer ${course.title} pour le mode hors-ligne`
                            : isSavedOffline
                            ? `Retirer ${course.title} du mode hors-ligne`
                            : `Enregistrer ${course.title} hors-ligne`
                        }
                        className={`min-h-[48px] min-w-[48px] flex items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                          !isUnlocked
                            ? 'bg-[#FBF2E3] border-[#D98218]/30 text-[#B86B00] hover:bg-[#F5E4C3]'
                            : isSavedOffline
                            ? 'bg-[#EAF4EE] border-[#157A52] text-[#157A52]'
                            : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#5C574D] hover:text-[#1A1916]'
                        }`}
                      >
                        {!isUnlocked ? (
                          <Lock className="w-5 h-5" />
                        ) : isSavedOffline ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Download className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                </article>

                {/* Carte Sponsorisé insérée entre les modules */}
                {idx === 1 && (
                  <AdSlot
                    placementKey={`catalog-between-modules-${selectedSection}`}
                    variant="sponsored-card"
                    targetSection={selectedSection}
                    lowBandwidthMode={lowBandwidthMode}
                    isOnline={isOnline}
                    adIndex={0}
                    adsVersion={adsVersion}
                    onStatsChange={onStatsChange}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* Bandeau en bas des pages de section */}
      <AdSlot
        placementKey={`catalog-bottom-banner-${selectedSection}`}
        variant="banner"
        targetSection={selectedSection}
        lowBandwidthMode={lowBandwidthMode}
        isOnline={isOnline}
        adIndex={1}
        adsVersion={adsVersion}
        onStatsChange={onStatsChange}
      />
    </div>
  );
};
