import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookA,
  Compass,
  Newspaper,
  Route,
  Wifi,
  WifiOff,
} from 'lucide-react';
import elikiaLogoImg from '../assets/images/elikia_ecole_logo_1795528791172.jpg';
import heroAccueilImg from '../assets/images/hero_elikia_accueil_1794745398421.jpg';
import { COURSES, PATHWAYS, SECTIONS } from '../data/drcData';
import {
  NewsArticle,
  SectionId,
  StudentProfile,
  StudentProgress,
} from '../types/education';
import { getEligibleAds } from '../utils/adsStorage';
import {
  fetchLatestPublications,
  getCachedPublications,
  getTodayEditionBadgeLabel,
} from '../utils/newsStorage';
import { SectionIllustration } from './SectionIllustration';
import { AdSlot } from './AdSlot';
import { PublicationCard } from './PublicationCard';

interface HomeViewProps {
  student: StudentProfile | null;
  progress: StudentProgress;
  lowBandwidthMode: boolean;
  isOnline: boolean;
  adsVersion: number;
  onStatsChange: () => void;
  onToggleLowBandwidth: () => void;
  onOpenSection: (sectionId: SectionId) => void;
  onOpenCourse: (courseId: string) => void;
  onOpenDictionary: () => void;
  onOpenAtlas?: () => void;
  onOpenPathways: () => void;
  onOpenNews: () => void;
  onOpenAuth: () => void;
  onOpenDashboard: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  student,
  progress,
  lowBandwidthMode,
  isOnline,
  adsVersion,
  onStatsChange,
  onToggleLowBandwidth,
  onOpenSection,
  onOpenCourse,
  onOpenDictionary,
  onOpenAtlas,
  onOpenPathways,
  onOpenNews,
  onOpenAuth,
  onOpenDashboard,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [logoImgError, setLogoImgError] = useState(false);
  const [publications, setPublications] = useState<NewsArticle[]>(() =>
    getCachedPublications()
  );

  const [editionLabel, setEditionLabel] = useState<string>(() =>
    getTodayEditionBadgeLabel()
  );

  useEffect(() => {
    setEditionLabel(getTodayEditionBadgeLabel());
    if (!isOnline) return;
    let active = true;

    const refreshIfNeeded = () => {
      setEditionLabel(getTodayEditionBadgeLabel());
      void fetchLatestPublications(false).then((res) => {
        if (active && res.items.length > 0) {
          setPublications(res.items);
        }
      });
    };

    refreshIfNeeded();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        refreshIfNeeded();
      }
    };

    window.addEventListener('focus', refreshIfNeeded);
    document.addEventListener('visibilitychange', handleVisibility);
    const intervalId = window.setInterval(refreshIfNeeded, 10 * 60 * 1000);

    return () => {
      active = false;
      window.removeEventListener('focus', refreshIfNeeded);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
  }, [isOnline]);

  const activeAds = useMemo(
    () => {
      void adsVersion;
      return getEligibleAds({ targetSection: 'all', isOnline });
    },
    [adsVersion, isOnline]
  );

  const nextCourse =
    COURSES.find((course) =>
      course.lessons.some((lesson) => !progress.completedLessons[lesson.id])
    ) ?? COURSES[0];

  const firstName = student ? student.fullName.split(' ')[0] : '';
  const showHeroPhoto = !lowBandwidthMode && !heroImgError;

  return (
    <div className="space-y-8 sm:space-y-12 pt-4 sm:pt-6">
      {/* Band 1: Immersive Hero Showcase */}
      <section
        aria-labelledby="hero-heading"
        className={`relative overflow-hidden rounded-3xl border border-[#E6E2D8] ${
          showHeroPhoto
            ? 'min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] bg-[#0E2238]'
            : 'bg-[#0E2238]'
        }`}
      >
        {showHeroPhoto && (
          <>
            <img
              src={heroAccueilImg}
              alt="Apprenants congolais étudiant ensemble face au fleuve Congo"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A192B]/95 via-[#0A192B]/70 to-[#0A192B]/30 lg:bg-gradient-to-r lg:from-[#0A192B]/95 lg:via-[#0A192B]/75 lg:to-[#0A192B]/20"
            />
          </>
        )}

        <div className="relative z-10 flex h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[440px] flex-col justify-between p-6 sm:p-10 lg:p-12">
          {/* Top row: Emblem + concise scope + low-bandwidth switch */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3">
              {!logoImgError && (
                <span className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl overflow-hidden border border-white/25 bg-[#FAFAF7] shadow-sm shrink-0">
                  <img
                    src={elikiaLogoImg}
                    alt="Emblème Elikia École"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoImgError(true)}
                    className="h-full w-full object-cover scale-125"
                  />
                </span>
              )}
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-white/90">
                RDC · 26 provinces
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleLowBandwidth}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-black/35 hover:bg-black/50 border border-white/15 text-xs sm:text-sm font-medium text-white inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {lowBandwidthMode ? (
                <WifiOff className="w-4 h-4 text-[#5CE1A6] shrink-0" />
              ) : (
                <Wifi className="w-4 h-4 text-[#F3C669] shrink-0" />
              )}
              <span>{lowBandwidthMode ? 'Sans images' : 'Mode léger'}</span>
            </button>
          </div>

          {/* Bottom anchor: Bold short title & clean actions */}
          <div className="max-w-xl space-y-5 pt-10 sm:pt-12">
            <h1
              id="hero-heading"
              className="font-display text-[2.25rem] sm:text-[3rem] lg:text-[3.6rem] font-bold tracking-tight text-white leading-[1.06] [text-wrap:balance]"
            >
              {student ? `Mbote ${firstName}.` : 'Apprendre l’essentiel.'}
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              {student ? (
                <button
                  type="button"
                  onClick={() => onOpenCourse(nextCourse.id)}
                  className="min-h-[50px] px-7 py-3 rounded-2xl bg-[#D98218] hover:bg-[#C27110] text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Continuer</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenSection('sante')}
                  className="min-h-[50px] px-7 py-3 rounded-2xl bg-[#D98218] hover:bg-[#C27110] text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Commencer</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>
              )}

              {student ? (
                <button
                  type="button"
                  onClick={onOpenDashboard}
                  className="min-h-[50px] px-6 py-3 rounded-2xl bg-white/95 hover:bg-white text-[#1A1916] text-base font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Tableau de bord
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="min-h-[50px] px-6 py-3 rounded-2xl bg-white/95 hover:bg-white text-[#1A1916] text-base font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  Mon compte
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: 2x2 Visual Domain Cards */}
      <section aria-label="Sections">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SECTIONS.map((section) => {
            const sectionCourseCount = COURSES.filter(
              (c) => c.sectionId === section.id
            ).length;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onOpenSection(section.id)}
                className="group relative overflow-hidden rounded-3xl border border-[#E6E2D8] bg-[#FFFFFF] text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5CAD]"
              >
                {lowBandwidthMode ? (
                  <div className="p-6 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <SectionIllustration
                        section={section}
                        lowBandwidthMode={true}
                        className="h-16 w-16 rounded-2xl border border-[#E6E2D8] shrink-0"
                      />
                      <div>
                        <span className="block font-display text-xl font-bold text-[#1A1916]">
                          {section.title}
                        </span>
                        <span className="text-xs font-medium text-[#5C574D] tabular-nums">
                          {sectionCourseCount} cours
                        </span>
                      </div>
                    </div>
                    <span
                      className="h-10 w-10 rounded-xl text-white flex items-center justify-center shrink-0"
                      style={{ backgroundColor: section.accentHex }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </span>
                  </div>
                ) : (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <SectionIllustration
                      section={section}
                      lowBandwidthMode={false}
                      className="h-full w-full"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                      <div>
                        <span className="block font-display text-2xl sm:text-[1.65rem] font-bold text-white leading-tight">
                          {section.title}
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-white/80 tabular-nums">
                          {sectionCourseCount} cours
                        </span>
                      </div>
                      <span
                        className="h-11 w-11 rounded-2xl text-white flex items-center justify-center shrink-0 shadow-sm transition-transform duration-200 group-hover:translate-x-0.5"
                        style={{ backgroundColor: section.accentHex }}
                      >
                        <ArrowRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Band 3: 3 Visual Quick-Access Tiles */}
      <section aria-label="Accès rapides" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={onOpenDictionary}
          className="group min-h-[72px] p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FBF2E3]/60 border border-[#E6E2D8] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="h-11 w-11 rounded-xl bg-[#FBF2E3] border border-[#E6E2D8] text-[#B86B00] flex items-center justify-center shrink-0">
              <BookA className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <span className="block font-display text-base font-bold text-[#1A1916] whitespace-nowrap">
                Dictionnaire
              </span>
              <span className="block text-xs text-[#5C574D] whitespace-nowrap">
                36 langues
              </span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#B86B00] shrink-0 transition-transform group-hover:translate-x-0.5" />
        </button>

        {onOpenAtlas && (
          <button
            type="button"
            onClick={onOpenAtlas}
            className="group min-h-[72px] p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] hover:bg-[#FAECE9]/60 border border-[#E6E2D8] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="h-11 w-11 rounded-xl bg-[#FAECE9] border border-[#E6E2D8] text-[#A83B24] flex items-center justify-center shrink-0">
                <Compass className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <span className="block font-display text-base font-bold text-[#1A1916] whitespace-nowrap">
                  Atlas RDC
                </span>
                <span className="block text-xs text-[#5C574D] whitespace-nowrap">
                  26 provinces
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#A83B24] shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
        )}

        <button
          type="button"
          onClick={onOpenPathways}
          className="group min-h-[72px] p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] hover:bg-[#EAF2FB]/70 border border-[#E6E2D8] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="h-11 w-11 rounded-xl bg-[#EAF2FB] border border-[#E6E2D8] text-[#0B5CAD] flex items-center justify-center shrink-0">
              <Route className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <span className="block font-display text-base font-bold text-[#1A1916] whitespace-nowrap">
                Parcours
              </span>
              <span className="block text-xs text-[#5C574D] tabular-nums whitespace-nowrap">
                {PATHWAYS.length} guidés
              </span>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-[#0B5CAD] shrink-0 transition-transform group-hover:translate-x-0.5" />
        </button>
      </section>

      {/* Band 4: Publications (concise cards on the cover page) */}
      <section aria-labelledby="home-publications-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center gap-2.5">
              <Newspaper className="w-5 h-5 text-[#0B5CAD] shrink-0" />
              <h2
                id="home-publications-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[#1A1916]"
              >
                Publications RDC
              </h2>
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#5C574D] whitespace-nowrap">
              · {editionLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenNews}
            className="text-sm font-semibold text-[#0B5CAD] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Tout voir</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {publications.slice(0, 4).map((article) => (
            <PublicationCard
              key={article.id}
              article={article}
              lowBandwidthMode={lowBandwidthMode}
              compact={true}
              onReadMore={onOpenNews}
            />
          ))}
        </div>
      </section>

      {/* Publications partenaires / annonces approuvées sur la page de garde */}
      {activeAds.length > 0 && (
        <section aria-label="Annonces partenaires" className="space-y-3">
          {activeAds.slice(0, 2).map((ad, idx) => (
            <AdSlot
              key={ad.id}
              placementKey={`home-bottom-banner-${idx}`}
              variant="banner"
              targetSection="all"
              includeAllSections={true}
              lowBandwidthMode={lowBandwidthMode}
              isOnline={isOnline}
              adIndex={idx}
              adsVersion={adsVersion}
              onStatsChange={onStatsChange}
            />
          ))}
        </section>
      )}
    </div>
  );
};
