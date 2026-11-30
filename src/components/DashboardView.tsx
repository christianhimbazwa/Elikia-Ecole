import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  CreditCard,
  Download,
  Flame,
  LogOut,
  MessageCircle,
  ShieldCheck,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  COURSE_MAP,
  COURSES,
  DRC_PROVINCES,
  EDUCATION_LEVELS,
  SECTION_MAP,
  SECTIONS,
  TOTAL_LESSONS_COUNT,
} from '../data/drcData';
import {
  StudentEntitlement,
  StudentProfile,
  StudentProgress,
} from '../types/education';
import {
  ADMIN_WHATSAPP_DISPLAY,
  buildPaymentWhatsAppUrl,
  hasActivePass,
  SUBSCRIPTION_PLANS,
} from '../utils/billingStorage';
import { formatPhoneDisplay } from '../utils/storage';

interface DashboardViewProps {
  student: StudentProfile | null;
  progress: StudentProgress;
  entitlement: StudentEntitlement;
  lowBandwidthMode: boolean;
  onToggleLowBandwidth: () => void;
  onOpenCourse: (courseId: string, lessonId?: string) => void;
  onOpenPricing: () => void;
  onOpenAuth: () => void;
  onUpdateProfile: (updated: StudentProfile) => void;
  onLogout: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  student,
  progress,
  entitlement,
  lowBandwidthMode,
  onToggleLowBandwidth,
  onOpenCourse,
  onOpenPricing,
  onOpenAuth,
  onUpdateProfile,
  onLogout,
}) => {
  const passActive = hasActivePass(entitlement);
  const activePlan = SUBSCRIPTION_PLANS.find(
    (p) => p.id === entitlement.activePlanId
  );
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(student?.fullName ?? '');
  const [editProvince, setEditProvince] = useState(student?.province ?? 'Kinshasa');
  const [editLevel, setEditLevel] = useState(
    student?.educationLevel ?? EDUCATION_LEVELS[2]
  );

  const completions = Object.values(progress.completedLessons);
  const completedCount = completions.length;

  const avgScorePct =
    completions.length > 0
      ? Math.round(
          (completions.reduce((sum, c) => sum + c.score / c.total, 0) /
            completions.length) *
            100
        )
      : 0;

  // Recommend the first course that still has an unfinished lesson, prioritizing free/beginner first
  const recommendedCourse =
    COURSES.find((c) => c.lessons.some((l) => !progress.completedLessons[l.id])) ??
    COURSES[0];

  const recommendedNextLesson =
    recommendedCourse.lessons.find((l) => !progress.completedLessons[l.id]) ??
    recommendedCourse.lessons[0];

  const recommendedSection = SECTION_MAP[recommendedCourse.sectionId];

  const offlineCourses = progress.savedOfflineCourseIds
    .map((id) => COURSE_MAP[id])
    .filter(Boolean);

  const recentCompletions = [...completions]
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
    .slice(0, 5);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!student || editName.trim().length < 2) return;
    onUpdateProfile({
      ...student,
      fullName: editName.trim(),
      province: editProvince,
      educationLevel: editLevel,
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-8 pt-2">
      {/* Header / Student Profile Strip */}
      <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            {student ? (
              <>
                <p className="text-xs font-medium text-[#5C574D]">
                  {formatPhoneDisplay(student.phone)} · {student.province} ·{' '}
                  {student.educationLevel}
                </p>
                <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1A1916]">
                  Tableau de bord de {student.fullName}
                </h1>
              </>
            ) : (
              <>
                <p className="text-xs font-medium text-[#5C574D]">
                  Mode invité sur cet appareil
                </p>
                <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1A1916]">
                  Votre tableau de bord
                </h1>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLowBandwidth}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
                lowBandwidthMode
                  ? 'bg-[#EAF4EE] border-[#157A52] text-[#157A52]'
                  : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
              }`}
            >
              {lowBandwidthMode ? (
                <WifiOff className="w-4 h-4" />
              ) : (
                <Wifi className="w-4 h-4" />
              )}
              <span>{lowBandwidthMode ? 'Mode léger : Actif' : 'Mode léger'}</span>
            </button>

            {student ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setEditName(student.fullName);
                    setEditProvince(student.province);
                    setEditLevel(student.educationLevel);
                    setIsEditing((v) => !v);
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F3F0E8] hover:bg-[#E6E2D8] text-xs sm:text-sm font-semibold text-[#1A1916] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isEditing ? 'Fermer' : 'Modifier mon profil'}
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-[#E6E2D8] hover:bg-[#FAECE9] text-xs sm:text-sm font-semibold text-[#A83B24] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Déconnexion</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Créer mon compte / Connexion
              </button>
            )}
          </div>
        </div>

        {/* Inline Profile Editor */}
        {student && isEditing && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 pt-6 border-t border-[#E6E2D8] grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
          >
            <div className="space-y-1">
              <label
                htmlFor="edit-name"
                className="block text-xs font-semibold text-[#5C574D]"
              >
                Nom complet
              </label>
              <input
                id="edit-name"
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="edit-prov"
                className="block text-xs font-semibold text-[#5C574D]"
              >
                Province
              </label>
              <select
                id="edit-prov"
                value={editProvince}
                onChange={(e) => setEditProvince(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
              >
                {DRC_PROVINCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="edit-lvl"
                className="block text-xs font-semibold text-[#5C574D]"
              >
                Niveau d’études
              </label>
              <select
                id="edit-lvl"
                value={editLevel}
                onChange={(e) => setEditLevel(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
              >
                {EDUCATION_LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3 flex justify-end">
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0B5CAD] text-white text-sm font-semibold cursor-pointer"
              >
                Enregistrer les modifications
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Mon abonnement / Pass Elikia */}
      <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span
            className={`h-11 w-11 rounded-2xl flex items-center justify-center shrink-0 ${
              passActive
                ? 'bg-[#EAF4EE] text-[#157A52]'
                : 'bg-[#FBF2E3] text-[#B86B00]'
            }`}
          >
            {passActive ? (
              <ShieldCheck className="w-5 h-5" />
            ) : (
              <CreditCard className="w-5 h-5" />
            )}
          </span>
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#5C574D]">
              Mon accès Elikia École
            </p>
            <h2 className="font-display text-lg font-bold text-[#1A1916]">
              {passActive && entitlement.planExpiresAt
                ? `${activePlan?.name ?? 'Pass Elikia'} actif`
                : entitlement.unlockedCourseIds.length > 0
                ? `Formule Gratuite + ${entitlement.unlockedCourseIds.length} cours débloqué(s)`
                : 'Formule Gratuite (10 cours d’initiation ouverts)'}
            </h2>
            <p className="text-xs sm:text-sm text-[#5C574D]">
              {passActive && entitlement.planExpiresAt
                ? `Valable jusqu’au ${new Intl.DateTimeFormat('fr-FR').format(
                    new Date(entitlement.planExpiresAt)
                  )} sur tous les cours Premium.`
                : `Pour payer en Dollars ($) ou en Francs (FC) dès 1 $ (2 500 FC) et débloquer les 9 cours avancés, contactez-nous sur WhatsApp au ${ADMIN_WHATSAPP_DISPLAY}.`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {!passActive && (
            <a
              href={buildPaymentWhatsAppUrl({
                itemLabel: 'Pass Elikia Mensuel',
                amountCdf: 5000,
                amountUsd: 2,
                studentName: student?.fullName,
                studentPhone: student?.phone,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#157A52] hover:bg-[#116443] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp {ADMIN_WHATSAPP_DISPLAY}</span>
            </a>
          )}

          <button
            type="button"
            onClick={onOpenPricing}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {passActive ? 'Gérer mon Pass' : 'Tarifs & Code'}
          </button>
        </div>
      </section>

      {/* 4 KPI Cards (full-width row, tabular numerals) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
            <span>Leçons terminées</span>
            <BookOpen className="w-4 h-4 text-[#0B5CAD]" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1A1916]">
            {completedCount}
            <span className="text-base font-normal text-[#5C574D]">
              /{TOTAL_LESSONS_COUNT}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
            <span>Score moyen aux quiz</span>
            <Award className="w-4 h-4 text-[#157A52]" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1A1916]">
            {completions.length > 0 ? `${avgScorePct}%` : '—'}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
            <span>Série consécutive</span>
            <Flame className="w-4 h-4 text-[#B86B00]" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1A1916]">
            {progress.streakDays}{' '}
            <span className="text-base font-normal text-[#5C574D]">
              {progress.streakDays > 1 ? 'jours' : 'jour'}
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
            <span>Cours hors-ligne</span>
            <Download className="w-4 h-4 text-[#A83B24]" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1A1916]">
            {offlineCourses.length}
          </div>
        </div>
      </div>

      {/* Recommended Next Course + Section Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Prochain cours conseillé */}
        <section className="lg:col-span-7 rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#0B5CAD]">
              Prochain cours conseillé
            </p>
            <div className="text-xs font-medium text-[#5C574D]">
              <span
                style={{ color: recommendedSection.accentHex }}
                className="font-semibold"
              >
                {recommendedSection.title}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{recommendedCourse.level}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">
                ~{recommendedCourse.estimatedMinutes} min
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1A1916]">
              {recommendedCourse.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5C574D] leading-relaxed">
              Prochaine étape : <strong className="text-[#1A1916]">{recommendedNextLesson.title}</strong> —{' '}
              {recommendedNextLesson.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenCourse(recommendedCourse.id, recommendedNextLesson.id)
            }
            className="w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 self-start transition-opacity hover:opacity-95 cursor-pointer"
            style={{ backgroundColor: recommendedSection.accentHex }}
          >
            <span>Démarrer la leçon</span>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </section>

        {/* Progression par section */}
        <section className="lg:col-span-5 rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-xl font-bold text-[#1A1916]">
            Avancement par section
          </h2>

          <div className="space-y-4">
            {SECTIONS.map((sec) => {
              const secCourses = COURSES.filter((c) => c.sectionId === sec.id);
              const total = secCourses.reduce((s, c) => s + c.lessons.length, 0);
              const done = secCourses.reduce(
                (s, c) =>
                  s +
                  c.lessons.filter((l) => Boolean(progress.completedLessons[l.id]))
                    .length,
                0
              );
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;

              return (
                <div key={sec.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-[#1A1916]">{sec.title}</span>
                    <span className="font-mono-num text-xs text-[#5C574D]">
                      {done}/{total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F3F0E8] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pct}%`, backgroundColor: sec.accentHex }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Scores & Offline Saved Courses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-7 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#1A1916]">
            Dernières leçons terminées
          </h2>

          {recentCompletions.length === 0 ? (
            <p className="text-sm text-[#5C574D] py-4">
              Vous n’avez pas encore terminé de quiz. Ouvrez une leçon pour enregistrer
              votre premier score.
            </p>
          ) : (
            <div className="divide-y divide-[#E6E2D8]">
              {recentCompletions.map((item) => {
                const course = COURSE_MAP[item.courseId];
                const lesson = course?.lessons.find((l) => l.id === item.lessonId);
                if (!course || !lesson) return null;

                return (
                  <button
                    key={item.lessonId}
                    type="button"
                    onClick={() => onOpenCourse(course.id, lesson.id)}
                    className="w-full py-3.5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAF7] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1A1916] truncate">
                        {lesson.title}
                      </p>
                      <p className="text-xs text-[#5C574D] truncate">
                        {SECTION_MAP[course.sectionId].title} · {course.title}
                      </p>
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-[#157A52] inline-flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {item.score}/{item.total}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-7 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#1A1916]">
            Cours enregistrés hors-ligne
          </h2>

          {offlineCourses.length === 0 ? (
            <p className="text-sm text-[#5C574D] py-4">
              Appuyez sur l’icône de téléchargement d’un cours pour le garder accessible
              sans connexion sur cet appareil.
            </p>
          ) : (
            <div className="divide-y divide-[#E6E2D8]">
              {offlineCourses.map((course) => (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => onOpenCourse(course.id)}
                  className="w-full py-3.5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAF7] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1A1916] truncate">
                      {course.title}
                    </p>
                    <p className="text-xs text-[#5C574D]">
                      {SECTION_MAP[course.sectionId].title} · {course.lessons.length}{' '}
                      leçons prêtes hors-ligne
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#5C574D] shrink-0" />
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
