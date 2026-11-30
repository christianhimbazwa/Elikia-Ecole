import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Lock } from 'lucide-react';
import { COURSE_MAP, PATHWAYS, SECTION_MAP } from '../data/drcData';
import { StudentEntitlement, StudentProgress } from '../types/education';
import {
  formatPriceDual,
  getCoursePriceCdf,
  getCoursePriceUsd,
  hasCourseAccess,
} from '../utils/billingStorage';
import { AdSlot } from './AdSlot';

interface PathwaysViewProps {
  progress: StudentProgress;
  entitlement: StudentEntitlement;
  lowBandwidthMode: boolean;
  isOnline: boolean;
  adsVersion: number;
  onStatsChange: () => void;
  onOpenCourse: (courseId: string) => void;
}

export const PathwaysView: React.FC<PathwaysViewProps> = ({
  progress,
  entitlement,
  lowBandwidthMode,
  isOnline,
  adsVersion,
  onStatsChange,
  onOpenCourse,
}) => {
  return (
    <div className="space-y-8 pt-2">
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
          Parcours guidés
        </h1>
        <p className="text-base text-[#5C574D] max-w-2xl">
          Suivez une progression claire étape par étape : commencez au niveau Débutant
          et avancez jusqu’au niveau Compétent ou Avancé dans chaque section.
        </p>
      </div>

      <div className="space-y-6">
        {PATHWAYS.map((pathway, pIdx) => {
          const sec = SECTION_MAP[pathway.sectionId];
          const pathwayCourses = pathway.courseIds
            .map((id) => COURSE_MAP[id])
            .filter(Boolean);

          const totalLessons = pathwayCourses.reduce(
            (sum, c) => sum + c.lessons.length,
            0
          );
          const doneLessons = pathwayCourses.reduce(
            (sum, c) =>
              sum +
              c.lessons.filter((l) => Boolean(progress.completedLessons[l.id]))
                .length,
            0
          );
          const pct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

          const firstIncomplete =
            pathwayCourses.find((c) =>
              c.lessons.some((l) => !progress.completedLessons[l.id])
            ) ?? pathwayCourses[0];

          return (
            <React.Fragment key={pathway.id}>
              <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E6E2D8]">
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium text-[#5C574D]">
                      <span style={{ color: sec.accentHex }} className="font-semibold">
                        {sec.title}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{pathway.progressionLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">
                        {doneLessons}/{totalLessons} leçons ({pct}%)
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-[#1A1916]">
                      {pathway.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#5C574D] max-w-2xl">
                      {pathway.goal}
                    </p>
                  </div>

                  {firstIncomplete && (
                    <button
                      type="button"
                      onClick={() => onOpenCourse(firstIncomplete.id)}
                      className="min-h-[48px] px-5 py-3 rounded-xl text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-opacity hover:opacity-95 cursor-pointer"
                      style={{ backgroundColor: sec.accentHex }}
                    >
                      <span>
                        {doneLessons > 0 ? 'Poursuivre le parcours' : 'Commencer le parcours'}
                      </span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  )}
                </div>

                {/* Ordered Steps */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {pathwayCourses.map((course, idx) => {
                    const doneCount = course.lessons.filter((l) =>
                      Boolean(progress.completedLessons[l.id])
                    ).length;
                    const isCourseComplete = doneCount === course.lessons.length;
                    const isUnlocked = hasCourseAccess(entitlement, course);

                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => onOpenCourse(course.id)}
                        className="text-left flex flex-col justify-between rounded-2xl bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] p-4 sm:p-5 space-y-4 transition-colors cursor-pointer"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#5C574D]">
                            <span className="font-semibold text-[#1A1916]">
                              Étape {idx + 1} · {course.level}
                            </span>
                            {isCourseComplete ? (
                              <span className="inline-flex items-center gap-1 text-[#157A52] font-semibold">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Terminé</span>
                              </span>
                            ) : !isUnlocked ? (
                              <span className="inline-flex items-center gap-1 text-[#B86B00] font-semibold">
                                <Lock className="w-3.5 h-3.5" />
                                <span>
                                  {formatPriceDual(
                                    getCoursePriceCdf(course),
                                    getCoursePriceUsd(course)
                                  )}
                                </span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[#5C574D]">
                                <Circle className="w-3.5 h-3.5" />
                                <span className="tabular-nums">
                                  {doneCount}/{course.lessons.length}
                                </span>
                              </span>
                            )}
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#1A1916] leading-snug">
                            {course.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#5C574D] leading-relaxed">
                            {course.subtitle}
                          </p>
                        </div>
                        <span
                          className="text-xs font-semibold inline-flex items-center gap-1"
                          style={{ color: isUnlocked ? sec.accentHex : '#B86B00' }}
                        >
                          <span>
                            {isUnlocked
                              ? 'Ouvrir ce cours'
                              : 'Aperçu gratuit · Débloquer'}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {pIdx === 1 && (
                <AdSlot
                  placementKey="pathways-between-modules"
                  variant="sponsored-card"
                  targetSection="all"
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
    </div>
  );
};
