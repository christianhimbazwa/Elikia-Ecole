import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  HelpCircle,
  Lock,
  LockOpen,
  MessageCircle,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { SECTION_MAP } from '../data/drcData';
import {
  Course,
  Lesson,
  StudentEntitlement,
  StudentProgress,
} from '../types/education';
import {
  ADMIN_WHATSAPP_DISPLAY,
  buildPaymentWhatsAppUrl,
  formatCdf,
  formatPriceDual,
  formatUsd,
  getCoursePriceCdf,
  getCoursePriceUsd,
  hasCourseAccess,
  hasLessonAccess,
} from '../utils/billingStorage';
import {
  canUseSpeechSynthesis,
  speakLessonAudio,
  stopLessonAudio,
} from '../utils/storage';

interface CourseViewProps {
  course: Course;
  initialLessonId: string | null;
  progress: StudentProgress;
  entitlement: StudentEntitlement;
  onBack: () => void;
  onToggleOffline: (courseId: string) => void;
  onCompleteQuiz: (params: {
    lessonId: string;
    courseId: string;
    sectionId: Course['sectionId'];
    score: number;
    total: number;
  }) => void;
  onSelectLesson: (lessonId: string | null) => void;
  onOpenPricing: (courseId?: string) => void;
  onOpenConjugation?: () => void;
}

export const CourseView: React.FC<CourseViewProps> = ({
  course,
  initialLessonId,
  progress,
  entitlement,
  onBack,
  onToggleOffline,
  onCompleteQuiz,
  onSelectLesson,
  onOpenPricing,
  onOpenConjugation,
}) => {
  const sec = SECTION_MAP[course.sectionId];
  const isSavedOffline = progress.savedOfflineCourseIds.includes(course.id);
  const courseUnlocked = hasCourseAccess(entitlement, course);
  const priceCdf = getCoursePriceCdf(course);
  const priceUsd = getCoursePriceUsd(course);

  const activeLesson: Lesson | null =
    initialLessonId
      ? course.lessons.find((l) => l.id === initialLessonId) ?? null
      : null;

  const [mode, setMode] = useState<'read' | 'quiz' | 'result'>('read');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioUnavailableMsg, setAudioUnavailableMsg] = useState<string | null>(null);

  // Quiz state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setMode('read');
    setQuestionIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setIsSpeaking(false);
    setIsLoadingAudio(false);
    setAudioUnavailableMsg(null);
    stopLessonAudio();
  }, [initialLessonId, course.id]);

  useEffect(() => {
    return () => {
      stopLessonAudio();
    };
  }, []);

  const getCourseAudioLang = (): string => {
    if (!activeLesson) return 'fr-FR';
    if (course.id === 'langue-lingala-quotidien') return 'lingala';
    if (course.id === 'langue-swahili-pratique') return 'swahili';
    return activeLesson.audioLang;
  };

  const handleToggleAudio = () => {
    if (!activeLesson) return;
    if (isSpeaking || isLoadingAudio) {
      stopLessonAudio();
      setIsSpeaking(false);
      setIsLoadingAudio(false);
      return;
    }
    if (!canUseSpeechSynthesis()) {
      setAudioUnavailableMsg(
        'La lecture audio vocale n’est pas prise en charge par ce navigateur. Lisez les points clés ci-dessous.'
      );
      return;
    }
    setAudioUnavailableMsg(null);
    setIsLoadingAudio(true);
    const started = speakLessonAudio(
      activeLesson.audioText,
      getCourseAudioLang(),
      () => {
        setIsSpeaking(false);
        setIsLoadingAudio(false);
      },
      () => {
        setIsLoadingAudio(false);
        setIsSpeaking(true);
      }
    );
    if (!started) {
      setIsSpeaking(false);
      setIsLoadingAudio(false);
      setAudioUnavailableMsg(
        'Impossible de lancer la voix audio sur cet appareil.'
      );
    }
  };

  // ===================== LESSON + QUIZ READER =====================
  if (activeLesson) {
    const lessonIndex = course.lessons.findIndex((l) => l.id === activeLesson.id);
    const isLessonLocked = !hasLessonAccess(entitlement, course, lessonIndex);

    if (isLessonLocked) {
      return (
        <div className="mx-auto max-w-3xl space-y-6 pt-2">
          <button
            type="button"
            onClick={() => {
              stopLessonAudio();
              onSelectLesson(null);
            }}
            className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-[#1A1916] hover:bg-[#F3F0E8] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Retour au cours</span>
          </button>

          <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-10 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FBF2E3] border border-[#D98218]/25 text-[#B86B00]">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <p className="text-xs font-semibold text-[#B86B00]">
                Cours Premium · Leçon {lessonIndex + 1} sur {course.lessons.length}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1916]">
                {activeLesson.title}
              </h1>
              <p className="text-sm sm:text-base text-[#5C574D] leading-relaxed">
                La Leçon 1 est ouverte en aperçu gratuit. Pour payer et débloquer
                ce cours ({formatCdf(priceCdf)} ou {formatUsd(priceUsd)}) ou
                prendre un Pass Elikia, contactez-nous directement sur WhatsApp au{' '}
                <strong className="font-mono-num text-[#1A1916]">
                  {ADMIN_WHATSAPP_DISPLAY}
                </strong>
                .
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={buildPaymentWhatsAppUrl({
                  itemLabel: `Cours : ${course.title}`,
                  amountCdf: priceCdf,
                  amountUsd: priceUsd,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#157A52] hover:bg-[#116443] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Payer via WhatsApp ({ADMIN_WHATSAPP_DISPLAY})</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenPricing(course.id)}
                className="w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <LockOpen className="w-4 h-4 shrink-0" />
                <span>Voir tarifs ou entrer un code</span>
              </button>
            </div>
          </section>
        </div>
      );
    }

    const nextLesson =
      lessonIndex >= 0 && lessonIndex < course.lessons.length - 1
        ? course.lessons[lessonIndex + 1]
        : null;

    const currentQuizQ = activeLesson.quiz[questionIndex];
    const hasAnsweredCurrent = selectedOption !== null;
    const isCurrentCorrect =
      hasAnsweredCurrent && selectedOption === currentQuizQ?.correctIndex;

    const handleSelectOption = (optIdx: number) => {
      if (hasAnsweredCurrent || !currentQuizQ) return;
      setSelectedOption(optIdx);
      setAnswers((prev) => ({
        ...prev,
        [currentQuizQ.id]: optIdx,
      }));
    };

    const handleNextQuestion = () => {
      if (questionIndex + 1 < activeLesson.quiz.length) {
        setQuestionIndex((i) => i + 1);
        setSelectedOption(null);
      } else {
        // Calculate final score
        const score = activeLesson.quiz.reduce((sum, q) => {
          return sum + (answers[q.id] === q.correctIndex ? 1 : 0);
        }, 0);
        onCompleteQuiz({
          lessonId: activeLesson.id,
          courseId: course.id,
          sectionId: course.sectionId,
          score,
          total: activeLesson.quiz.length,
        });
        setMode('result');
      }
    };

    const finalScore = activeLesson.quiz.reduce(
      (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );

    return (
      <div className="mx-auto max-w-3xl space-y-6 pt-2">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              stopLessonAudio();
              onSelectLesson(null);
            }}
            className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-[#1A1916] hover:bg-[#F3F0E8] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Retour au cours</span>
          </button>

          <div className="text-xs font-medium text-[#5C574D] tabular-nums">
            Leçon {lessonIndex + 1} sur {course.lessons.length} · {activeLesson.durationMin} min
          </div>
        </div>

        {/* Lesson Reading View */}
        {mode === 'read' && (
          <article className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-9 space-y-6">
            <div className="space-y-3 border-b border-[#E6E2D8] pb-5">
              <div className="text-xs font-medium text-[#5C574D]">
                <span style={{ color: sec.accentHex }} className="font-semibold">
                  {sec.title}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{course.title}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1916] leading-snug">
                {activeLesson.title}
              </h1>
              <p className="text-sm sm:text-base text-[#5C574D]">
                {activeLesson.summary}
              </p>

              {/* Optional Audio Button */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className={`min-h-[46px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2.5 transition-colors cursor-pointer ${
                    isSpeaking || isLoadingAudio
                      ? 'bg-[#1A1916] border-[#1A1916] text-white'
                      : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
                  }`}
                >
                  {isSpeaking || isLoadingAudio ? (
                    <>
                      <Square className="w-4 h-4 fill-current shrink-0" />
                      <span>
                        {isLoadingAudio ? 'Préparation de la voix…' : 'Arrêter l’audio'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 shrink-0" />
                      <span>Écouter l’audio (voix homme)</span>
                    </>
                  )}
                </button>
                {(course.id === 'langue-conjugaison-complete' ||
                  course.id === 'langue-conjugaison-langues-locales') &&
                  onOpenConjugation && (
                    <button
                      type="button"
                      onClick={() => {
                        stopLessonAudio();
                        onOpenConjugation();
                      }}
                      className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#E9F2FB] hover:bg-[#D7E8F8] border border-[#E6E2D8] text-sm font-semibold text-[#0B5CAD] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Ouvrir le conjugueur interactif</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  )}
              </div>
              {audioUnavailableMsg && (
                <p className="mt-2 text-xs text-[#A83B24]">{audioUnavailableMsg}</p>
              )}
            </div>

            {/* Clean readable paragraphs */}
            <div className="space-y-4 text-base sm:text-[17px] text-[#1A1916] leading-[1.7] max-w-[65ch]">
              {activeLesson.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Key Takeaways - clean tonal box, no thick left border */}
            <div
              className="rounded-2xl p-5 sm:p-6 space-y-3 border border-[#E6E2D8]"
              style={{ backgroundColor: sec.surfaceTint }}
            >
              <h2 className="font-display text-lg font-bold text-[#1A1916]">
                À retenir
              </h2>
              <ul className="space-y-2 text-sm sm:text-base text-[#1A1916]">
                {activeLesson.keyPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: sec.accentHex }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Big primary CTA to start quiz */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  stopLessonAudio();
                  setIsSpeaking(false);
                  setMode('quiz');
                }}
                className="w-full min-h-[54px] px-6 py-4 rounded-2xl text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-opacity hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: sec.accentHex }}
              >
                <HelpCircle className="w-5 h-5 shrink-0" />
                <span>Passer au quiz ({activeLesson.quiz.length} questions)</span>
              </button>
            </div>
          </article>
        )}

        {/* Interactive Quiz View */}
        {mode === 'quiz' && currentQuizQ && (
          <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-9 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
                <span style={{ color: sec.accentHex }} className="font-semibold">
                  Quiz de vérification
                </span>
                <span className="font-mono-num">
                  Question {questionIndex + 1} / {activeLesson.quiz.length}
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-[#F3F0E8] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-200"
                  style={{
                    width: `${((questionIndex + (hasAnsweredCurrent ? 1 : 0)) / activeLesson.quiz.length) * 100}%`,
                    backgroundColor: sec.accentHex,
                  }}
                />
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1916] pt-2 leading-snug">
                {currentQuizQ.question}
              </h2>
            </div>

            <div className="space-y-3">
              {currentQuizQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrectOpt = idx === currentQuizQ.correctIndex;

                let btnStyle =
                  'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]';
                if (hasAnsweredCurrent) {
                  if (isCorrectOpt) {
                    btnStyle = 'bg-[#EAF4EE] border-[#157A52] text-[#157A52]';
                  } else if (isSelected && !isCorrectOpt) {
                    btnStyle = 'bg-[#FAECE9] border-[#A83B24] text-[#A83B24]';
                  } else {
                    btnStyle = 'bg-[#FAFAF7] border-[#E6E2D8] text-[#5C574D] opacity-75';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full min-h-[56px] p-4 rounded-2xl border text-left text-sm sm:text-base font-medium flex items-center justify-between gap-3 transition-colors ${
                      hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                    } ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {hasAnsweredCurrent && isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-[#157A52]" />
                    )}
                    {hasAnsweredCurrent && isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 shrink-0 text-[#A83B24]" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnsweredCurrent && (
              <div
                className={`rounded-2xl p-4 sm:p-5 border space-y-1.5 ${
                  isCurrentCorrect
                    ? 'bg-[#EAF4EE] border-[#157A52]/40 text-[#1A1916]'
                    : 'bg-[#FAECE9] border-[#A83B24]/40 text-[#1A1916]'
                }`}
              >
                <p className="text-sm font-bold flex items-center gap-2">
                  {isCurrentCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#157A52]" />
                      <span className="text-[#157A52]">Bonne réponse !</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-[#A83B24]" />
                      <span className="text-[#A83B24]">Pas tout à fait</span>
                    </>
                  )}
                </p>
                <p className="text-sm text-[#1A1916] leading-relaxed">
                  {currentQuizQ.explanation}
                </p>
              </div>
            )}

            {hasAnsweredCurrent && (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>
                  {questionIndex + 1 < activeLesson.quiz.length
                    ? 'Question suivante'
                    : 'Voir mon résultat'}
                </span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            )}
          </section>
        )}

        {/* Quiz Result View */}
        {mode === 'result' && (
          <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-10 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF4EE] text-[#157A52]">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#157A52]">
                Leçon terminée et enregistrée
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1916]">
                Score :{' '}
                <span className="font-mono-num">
                  {finalScore} / {activeLesson.quiz.length}
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#5C574D] max-w-md mx-auto">
                {finalScore === activeLesson.quiz.length
                  ? 'Excellent travail ! Vous maîtrisez tous les points de cette leçon.'
                  : 'Bravo pour votre régularité ! Vous pouvez relire la leçon ou passer à la suivante.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              {nextLesson ? (
                <button
                  type="button"
                  onClick={() => onSelectLesson(nextLesson.id)}
                  className="w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl text-white text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  style={{ backgroundColor: sec.accentHex }}
                >
                  <span>Leçon suivante : {nextLesson.title}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectLesson(null)}
                  className="w-full sm:w-auto min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#157A52] text-white text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Cours terminé · Revenir au sommaire</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMode('quiz');
                  setQuestionIndex(0);
                  setSelectedOption(null);
                  setAnswers({});
                }}
                className="w-full sm:w-auto min-h-[52px] px-5 py-3.5 rounded-2xl bg-[#F3F0E8] hover:bg-[#E6E2D8] text-[#1A1916] text-sm font-semibold cursor-pointer"
              >
                Refaire le quiz
              </button>
            </div>
          </section>
        )}
      </div>
    );
  }

  // ===================== COURSE SUMMARY & LESSON LIST =====================
  const completedInCourse = course.lessons.filter((l) =>
    Boolean(progress.completedLessons[l.id])
  ).length;
  const pct = Math.round((completedInCourse / course.lessons.length) * 100);

  return (
    <div className="mx-auto max-w-4xl space-y-6 pt-2">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-[#1A1916] hover:bg-[#F3F0E8] inline-flex items-center gap-2 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 shrink-0" />
        <span>Retour aux cours</span>
      </button>

      {/* Course Header */}
      <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C574D]">
            <div>
              <span style={{ color: sec.accentHex }} className="font-semibold">
                {sec.title}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{course.level}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{course.lessons.length} leçons</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">~{course.estimatedMinutes} min</span>
            </div>
            <span
              className={`font-semibold inline-flex items-center gap-1 ${
                course.isFree || courseUnlocked
                  ? 'text-[#157A52]'
                  : 'text-[#B86B00]'
              }`}
            >
              {course.isFree ? (
                'Gratuit'
              ) : courseUnlocked ? (
                'Accès débloqué'
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Payant · {formatPriceDual(priceCdf, priceUsd)}</span>
                </>
              )}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1A1916] leading-tight">
            {course.title}
          </h1>
          <p className="text-base text-[#5C574D] max-w-2xl">{course.subtitle}</p>
        </div>

        {/* Progress + Offline Save / Unlock Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E6E2D8]">
          <div className="flex-1 max-w-sm space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#5C574D]">
              <span className="tabular-nums">
                {completedInCourse} sur {course.lessons.length} leçons terminées
              </span>
              <span className="font-mono-num font-semibold text-[#1A1916]">
                {pct}%
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#F3F0E8] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, backgroundColor: sec.accentHex }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!courseUnlocked && (
              <button
                type="button"
                onClick={() => onOpenPricing(course.id)}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#D98218] hover:bg-[#C27110] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <LockOpen className="w-4 h-4 shrink-0" />
                <span>Débloquer ({formatPriceDual(priceCdf, priceUsd)})</span>
              </button>
            )}

            {(course.id === 'langue-conjugaison-complete' ||
              course.id === 'langue-conjugaison-langues-locales') &&
              onOpenConjugation && (
                <button
                  type="button"
                  onClick={onOpenConjugation}
                  className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Ouvrir le conjugueur complet</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}

            <button
              type="button"
              onClick={() => {
                if (!courseUnlocked) {
                  onOpenPricing(course.id);
                  return;
                }
                onToggleOffline(course.id);
              }}
              className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                !courseUnlocked
                  ? 'bg-[#FAFAF7] border-[#E6E2D8] text-[#5C574D] hover:bg-[#F3F0E8]'
                  : isSavedOffline
                  ? 'bg-[#EAF4EE] border-[#157A52] text-[#157A52]'
                  : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
              }`}
            >
              {!courseUnlocked ? (
                <>
                  <Lock className="w-4 h-4 shrink-0" />
                  <span>Hors-ligne (Premium)</span>
                </>
              ) : isSavedOffline ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Enregistré hors-ligne</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Enregistrer hors-ligne</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display text-xl font-bold text-[#1A1916]">
            Programme des leçons
          </h2>
          {!course.isFree && !courseUnlocked && (
            <span className="text-xs font-medium text-[#157A52]">
              Leçon 1 gratuite en aperçu
            </span>
          )}
        </div>

        {course.lessons.map((lesson, idx) => {
          const completion = progress.completedLessons[lesson.id];
          const lessonUnlocked = hasLessonAccess(entitlement, course, idx);

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectLesson(lesson.id)}
              className="w-full text-left rounded-2xl bg-[#FFFFFF] hover:bg-[#F3F0E8]/60 border border-[#E6E2D8] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574D]">
                  <span className="font-semibold text-[#1A1916]">
                    Leçon {idx + 1}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{lesson.durationMin} min</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{lesson.quiz.length} questions</span>
                  {!course.isFree && idx === 0 && !courseUnlocked && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#157A52]">
                        Aperçu gratuit
                      </span>
                    </>
                  )}
                  {!lessonUnlocked && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#B86B00] inline-flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Payant</span>
                      </span>
                    </>
                  )}
                  {completion && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#157A52] inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span className="font-mono-num">
                          Quiz {completion.score}/{completion.total}
                        </span>
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-display text-lg font-bold text-[#1A1916]">
                  {lesson.title}
                </h3>
                <p className="text-sm text-[#5C574D]">{lesson.summary}</p>
              </div>

              <span
                className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-white inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center"
                style={{
                  backgroundColor: lessonUnlocked ? sec.accentHex : '#B86B00',
                }}
              >
                {lessonUnlocked ? (
                  <>
                    <span>{completion ? 'Revoir' : 'Étudier'}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>Débloquer</span>
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
