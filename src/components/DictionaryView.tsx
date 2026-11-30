import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  ExternalLink,
  HelpCircle,
  Loader2,
  Plus,
  Search,
  Square,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { DICTIONARY_CATEGORIES, DICTIONARY_LANGUAGES } from '../data/dictionaryData';
import {
  DictionaryCategory,
  DictionaryEntry,
  DictionaryLanguage,
  StudentProfile,
} from '../types/education';
import { safeExternalHref } from '../utils/urlSafety';
import {
  CATEGORY_LABEL_MAP,
  getDictionaryEntries,
  getEntryMeanings,
  getWordOfTheDay,
  LANGUAGE_LABEL_MAP,
  normalizeSearchText,
  proposeDictionaryWord,
  saveDiscoveredDictionaryEntries,
  searchValidatedWithFallback,
} from '../utils/dictionaryStorage';
import {
  canUseSpeechSynthesis,
  speakLessonAudio,
  stopLessonAudio,
} from '../utils/storage';

interface DictionaryViewProps {
  student: StudentProfile | null;
  dictVersion: number;
  initialLanguage?: DictionaryLanguage | 'all';
  onOpenAtlas?: () => void;
  onDictionaryChanged: () => void;
}

interface VocabQuizQuestion {
  entry: DictionaryEntry;
  promptMode: 'to_french' | 'to_local';
  options: string[];
  correctAnswer: string;
}

function buildVocabQuiz(
  pool: DictionaryEntry[],
  allValidated: DictionaryEntry[]
): VocabQuizQuestion[] {
  const source = pool.length >= 4 ? pool : allValidated;
  const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, 4);

  return shuffled.map((entry, idx) => {
    const promptMode = idx % 2 === 0 ? 'to_french' : 'to_local';
    const correctAnswer =
      promptMode === 'to_french' ? entry.frenchWord : entry.translation;

    const distractors = allValidated
      .filter((other) => other.id !== entry.id)
      .sort(() => Math.random() - 0.5)
      .map((other) =>
        promptMode === 'to_french' ? other.frenchWord : other.translation
      )
      .filter((val, i, arr) => val !== correctAnswer && arr.indexOf(val) === i)
      .slice(0, 2);

    const options = [correctAnswer, ...distractors].sort(
      () => Math.random() - 0.5
    );

    return {
      entry,
      promptMode,
      options,
      correctAnswer,
    };
  });
}

export const DictionaryView: React.FC<DictionaryViewProps> = ({
  student,
  dictVersion,
  initialLanguage,
  onOpenAtlas,
  onDictionaryChanged,
}) => {
  const [query, setQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<DictionaryLanguage | 'all'>(
    initialLanguage ?? 'all'
  );
  const [selectedCategory, setSelectedCategory] = useState<DictionaryCategory | 'all'>('all');

  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);

  useEffect(() => {
    if (initialLanguage) {
      setSelectedLanguage(initialLanguage);
    }
  }, [initialLanguage]);

  useEffect(() => {
    return () => {
      stopLessonAudio();
    };
  }, []);

  // Proposal form state
  const [showProposeForm, setShowProposeForm] = useState(false);
  const [propFrench, setPropFrench] = useState('');
  const [propLang, setPropLang] = useState<DictionaryLanguage>('swahili');
  const [propTranslation, setPropTranslation] = useState('');
  const [propCategory, setPropCategory] = useState<DictionaryCategory>('quotidien');
  const [propExample, setPropExample] = useState('');
  const [propSuccessMsg, setPropSuccessMsg] = useState<string | null>(null);
  const [propErrorMsg, setPropErrorMsg] = useState<string | null>(null);

  // Automatic new-word discovery & enrichment state
  const [isDiscoveringWord, setIsDiscoveringWord] = useState(false);
  const [enrichingEntryId, setEnrichingEntryId] = useState<string | null>(null);
  const [discoverError, setDiscoverError] = useState<string | null>(null);
  const [discoveredBanner, setDiscoveredBanner] = useState<string | null>(null);
  const autoLookupAttemptedRef = useRef<Set<string>>(new Set());
  const latestLookupKeyRef = useRef<string>('');

  // Vocabulary quiz state
  const [quizActive, setQuizActive] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<VocabQuizQuestion[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const QUICK_SEARCH_TERMS = [
    'Bonjour',
    'Eau',
    'Merci',
    'Santé',
    'Savon',
    'Marché',
    'Combien',
    'Manger',
    'Famille',
    'Un',
  ];

  const wordOfTheDay = useMemo(() => {
    void dictVersion;
    return getWordOfTheDay();
  }, [dictVersion]);

  const allEntries = useMemo(() => {
    void dictVersion;
    return getDictionaryEntries();
  }, [dictVersion]);

  const allValidated = useMemo(
    () => allEntries.filter((e) => e.status === 'valide'),
    [allEntries]
  );

  const languageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const entry of allValidated) {
      counts[entry.language] = (counts[entry.language] || 0) + 1;
    }
    return counts;
  }, [allValidated]);

  const { matches: results, crossFilterMatches, hasExactMatch } = useMemo(() => {
    void dictVersion;
    return searchValidatedWithFallback({
      query,
      language: selectedLanguage,
      category: selectedCategory,
    });
  }, [query, selectedLanguage, selectedCategory, dictVersion]);

  const pendingMatches = useMemo(() => {
    const q = normalizeSearchText(query);
    if (!q || results.length > 0) return [];
    return allEntries.filter((e) => {
      if (e.status !== 'en_attente') return false;
      const fr = normalizeSearchText(e.frenchWord);
      const tr = normalizeSearchText(e.translation);
      return fr.includes(q) || tr.includes(q);
    });
  }, [allEntries, query, results.length]);

  const handleListen = (entry: DictionaryEntry) => {
    if (!canUseSpeechSynthesis()) return;
    if (speakingId === entry.id || loadingAudioId === entry.id) {
      stopLessonAudio();
      setSpeakingId(null);
      setLoadingAudioId(null);
      return;
    }

    setSpeakingId(null);
    setLoadingAudioId(entry.id);
    speakLessonAudio(
      `${entry.translation}. ${entry.exampleSentence}`,
      entry.language,
      () => {
        setSpeakingId(null);
        setLoadingAudioId(null);
      },
      () => {
        setLoadingAudioId(null);
        setSpeakingId(entry.id);
      }
    );
  };

  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    setPropErrorMsg(null);
    setPropSuccessMsg(null);

    if (
      propFrench.trim().length < 2 ||
      propTranslation.trim().length < 2 ||
      propExample.trim().length < 4
    ) {
      setPropErrorMsg(
        'Remplissez le mot en français, sa traduction et une courte phrase d’exemple.'
      );
      return;
    }

    proposeDictionaryWord({
      frenchWord: propFrench,
      language: propLang,
      translation: propTranslation,
      exampleSentence: propExample,
      category: propCategory,
      proposedBy: student?.fullName,
    });

    onDictionaryChanged();
    setPropFrench('');
    setPropTranslation('');
    setPropExample('');
    setShowProposeForm(false);
    setPropSuccessMsg(
      'Merci ! Votre mot a été envoyé. Il sera publié avec la mention « Validé » après vérification par l’administrateur.'
    );
  };

  const startQuiz = () => {
    const questions = buildVocabQuiz(results, allValidated);
    setQuizQuestions(questions);
    setQuizIndex(0);
    setSelectedOpt(null);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizActive(true);
  };

  const handleDiscoverWord = async (overrideQuery?: string, isManual = false) => {
    const cleanQuery = (overrideQuery ?? query).trim();
    if (cleanQuery.length < 2 || isDiscoveringWord) return;

    const requestKey = `${selectedLanguage}::${normalizeSearchText(cleanQuery)}`;
    latestLookupKeyRef.current = requestKey;
    if (isManual) {
      autoLookupAttemptedRef.current.add(requestKey);
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setDiscoverError(
        'Vous êtes hors ligne. Connectez-vous à Internet pour consulter les sources de la langue et ajouter ce mot.'
      );
      return;
    }

    setIsDiscoveringWord(true);
    setDiscoverError(null);
    setDiscoveredBanner(null);

    try {
      const response = await fetch('/api/dictionary/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: cleanQuery,
          preferredLanguage: selectedLanguage,
        }),
      });

      const data = (await response.json()) as {
        found?: boolean;
        entries?: Array<{
          frenchWord: string;
          meanings?: string[];
          sources?: Array<{ title: string; uri: string }>;
          language: DictionaryLanguage;
          translation: string;
          exampleSentence: string;
          category: DictionaryCategory;
        }>;
        error?: string;
      };

      if (!response.ok) {
        if (latestLookupKeyRef.current === requestKey) {
          setDiscoverError(
            data.error ||
              'Impossible de consulter les sources de la langue pour le moment. Réessayez ou proposez le mot manuellement.'
          );
        }
        return;
      }

      const foundEntries = data.entries ?? [];
      if (!data.found || foundEntries.length === 0) {
        if (latestLookupKeyRef.current === requestKey) {
          setDiscoverError(
            `Aucune signification fiable n’a été trouvée pour « ${cleanQuery} ». Vérifiez l’orthographe ou proposez ce mot manuellement.`
          );
        }
        return;
      }

      const { added, updated } = saveDiscoveredDictionaryEntries(foundEntries);
      onDictionaryChanged();

      if (latestLookupKeyRef.current !== requestKey) {
        return;
      }

      if (
        selectedLanguage !== 'all' &&
        !foundEntries.some((item) => item.language === selectedLanguage)
      ) {
        setSelectedLanguage('all');
      }
      if (
        selectedCategory !== 'all' &&
        !foundEntries.some((item) => item.category === selectedCategory)
      ) {
        setSelectedCategory('all');
      }

      const savedList = [...added, ...updated];
      if (savedList.length > 0) {
        const summary = savedList
          .map(
            (e) =>
              `${e.translation} (${LANGUAGE_LABEL_MAP[e.language]}, ${getEntryMeanings(e).length} significations)`
          )
          .join(' · ');
        setDiscoveredBanner(
          added.length > 0
            ? `Nouveau mot trouvé et enregistré : ${summary}. Vous le retrouverez désormais directement, même hors ligne.`
            : `Significations mises à jour : ${summary}.`
        );
      } else {
        const summary = foundEntries
          .map(
            (e) =>
              `${e.translation} — ${e.frenchWord} (${LANGUAGE_LABEL_MAP[e.language]})`
          )
          .join(' · ');
        setDiscoveredBanner(
          `Mot déjà présent avec ses significations complètes : ${summary}.`
        );
      }
    } catch {
      if (latestLookupKeyRef.current === requestKey) {
        setDiscoverError(
          'Connexion interrompue pendant la consultation de la langue. Réessayez dans un instant.'
        );
      }
    } finally {
      setIsDiscoveringWord(false);
    }
  };

  useEffect(() => {
    const trimmed = query.trim();
    const lookupKey = `${selectedLanguage}::${normalizeSearchText(trimmed)}`;
    latestLookupKeyRef.current = lookupKey;

    if (
      trimmed.length < 3 ||
      results.length > 0 ||
      crossFilterMatches.length > 0 ||
      pendingMatches.length > 0 ||
      isDiscoveringWord
    ) {
      return;
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return;
    }

    if (autoLookupAttemptedRef.current.has(lookupKey)) {
      return;
    }

    const timer = window.setTimeout(() => {
      autoLookupAttemptedRef.current.add(lookupKey);
      void handleDiscoverWord(trimmed, false);
    }, 650);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    query,
    selectedLanguage,
    results.length,
    crossFilterMatches.length,
    pendingMatches.length,
    isDiscoveringWord,
  ]);

  const handleEnrichEntry = async (entry: DictionaryEntry) => {
    if (enrichingEntryId) return;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setDiscoverError(
        'Vous êtes hors ligne. Connectez-vous pour consulter les significations détaillées de ce mot.'
      );
      return;
    }

    setEnrichingEntryId(entry.id);
    setDiscoverError(null);

    try {
      const response = await fetch('/api/dictionary/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: entry.translation,
          preferredLanguage: entry.language,
        }),
      });
      const data = (await response.json()) as {
        found?: boolean;
        entries?: Array<{
          frenchWord: string;
          meanings?: string[];
          sources?: Array<{ title: string; uri: string }>;
          language: DictionaryLanguage;
          translation: string;
          exampleSentence: string;
          category: DictionaryCategory;
        }>;
        error?: string;
      };

      if (!response.ok || !data.found || !data.entries?.length) {
        setDiscoverError(
          data.error ||
            `Impossible de charger plus de significations pour « ${entry.translation} ».`
        );
        return;
      }

      const targetMatch =
        data.entries.find((item) => item.language === entry.language) ??
        data.entries[0];

      const { updated, added } = saveDiscoveredDictionaryEntries([
        {
          ...targetMatch,
          language: entry.language,
          translation: entry.translation,
        },
      ]);
      onDictionaryChanged();

      if (updated.length > 0 || added.length > 0) {
        setDiscoveredBanner(
          `Significations détaillées enregistrées pour « ${entry.translation} » (${LANGUAGE_LABEL_MAP[entry.language]}).`
        );
      }
    } catch {
      setDiscoverError(
        'Erreur de connexion pendant la consultation des données de la langue.'
      );
    } finally {
      setEnrichingEntryId(null);
    }
  };

  const renderWordCard = (entry: DictionaryEntry) => {
    const meanings = getEntryMeanings(entry);
    const isEnriching = enrichingEntryId === entry.id;

    return (
      <article
        key={entry.id}
        className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 flex flex-col justify-between space-y-4"
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-[#5C574D]">
            <div>
              <span className="font-semibold text-[#9A5800]">
                {LANGUAGE_LABEL_MAP[entry.language]}
              </span>
              <span aria-hidden="true"> · </span>
              <span>{CATEGORY_LABEL_MAP[entry.category]}</span>
            </div>
            <span className="inline-flex items-center gap-1 font-semibold text-[#157A52]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Validé</span>
            </span>
          </div>

          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-bold text-[#1A1916]">
              {entry.translation}
            </h3>

            {meanings.length > 1 ? (
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#5C574D]">
                  Significations ({meanings.length}) :
                </p>
                <ol className="space-y-1 text-sm text-[#1A1916] list-decimal list-inside">
                  {meanings.map((meaning, idx) => (
                    <li key={`${entry.id}-m-${idx}`} className="leading-snug">
                      {meaning}
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <p className="text-sm sm:text-base font-medium text-[#5C574D]">
                Français : <span className="text-[#1A1916]">{entry.frenchWord}</span>
              </p>
            )}
          </div>

          <p className="text-sm text-[#5C574D] leading-relaxed pt-2 border-t border-[#E6E2D8]">
            « {entry.exampleSentence} »
          </p>

          {entry.sources && entry.sources.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C574D]">
              <span className="font-semibold">Sources :</span>
              {entry.sources
                .map((src) => ({ ...src, safeUri: safeExternalHref(src.uri) }))
                .filter((src): src is typeof src & { safeUri: string } => Boolean(src.safeUri))
                .slice(0, 3)
                .map((src) => (
                  <a
                    key={src.safeUri}
                    href={src.safeUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0B5CAD] hover:underline"
                  >
                    <span className="max-w-[180px] truncate">{src.title}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          {meanings.length < 3 ? (
            <button
              type="button"
              disabled={Boolean(enrichingEntryId)}
              onClick={() => void handleEnrichEntry(entry)}
              className="min-h-[40px] px-3 py-2 rounded-xl bg-[#FBF2E3] hover:bg-[#F3E4CB] disabled:opacity-60 border border-[#E6E2D8] text-xs font-semibold text-[#9A5800] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
            >
              {isEnriching ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
              ) : (
                <Search className="w-3.5 h-3.5 shrink-0" />
              )}
              <span>
                {isEnriching ? 'Consultation…' : 'Consulter 3+ significations'}
              </span>
            </button>
          ) : (
            <span />
          )}

          {canUseSpeechSynthesis() && (
            <button
              type="button"
              onClick={() => handleListen(entry)}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                speakingId === entry.id
                  ? 'bg-[#1A1916] border-[#1A1916] text-white'
                  : 'bg-[#FAFAF7] hover:bg-[#F3F0E8] border-[#E6E2D8] text-[#1A1916]'
              }`}
            >
              {speakingId === entry.id ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#9A5800]" />
              )}
              <span>
                {loadingAudioId === entry.id
                  ? 'Préparation…'
                  : speakingId === entry.id
                  ? 'Arrêter'
                  : 'Écouter'}
              </span>
            </button>
          )}
        </div>
      </article>
    );
  };

  // ===================== QUIZ DE VOCABULAIRE =====================
  if (quizActive) {
    const currentQ = quizQuestions[quizIndex];

    if (quizFinished || !currentQ) {
      return (
        <div className="mx-auto max-w-2xl pt-4 space-y-6">
          <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-10 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FBF2E3] text-[#B86B00]">
              <BookOpen className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#9A5800]">
                Quiz de vocabulaire terminé
              </p>
              <h1 className="font-display text-3xl font-bold text-[#1A1916]">
                Score :{' '}
                <span className="font-mono-num">
                  {quizScore} / {quizQuestions.length}
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#5C574D]">
                {quizScore === quizQuestions.length
                  ? 'Bravo ! Vous connaissez parfaitement ces expressions locales.'
                  : 'Continuez à pratiquer les fiches du dictionnaire pour enrichir votre vocabulaire.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={startQuiz}
                className="w-full sm:w-auto min-h-[50px] px-6 py-3 rounded-2xl bg-[#B86B00] hover:opacity-95 text-white text-base font-semibold cursor-pointer"
              >
                Nouveau quiz
              </button>
              <button
                type="button"
                onClick={() => setQuizActive(false)}
                className="w-full sm:w-auto min-h-[50px] px-6 py-3 rounded-2xl bg-[#F3F0E8] hover:bg-[#E6E2D8] text-[#1A1916] text-base font-semibold cursor-pointer"
              >
                Retour au dictionnaire
              </button>
            </div>
          </section>
        </div>
      );
    }

    const hasAnswered = selectedOpt !== null;
    const isCorrect = selectedOpt === currentQ.correctAnswer;

    const handleChooseOption = (opt: string) => {
      if (hasAnswered) return;
      setSelectedOpt(opt);
      if (opt === currentQ.correctAnswer) {
        setQuizScore((s) => s + 1);
      }
    };

    const handleNext = () => {
      if (quizIndex + 1 < quizQuestions.length) {
        setQuizIndex((i) => i + 1);
        setSelectedOpt(null);
      } else {
        setQuizFinished(true);
      }
    };

    return (
      <div className="mx-auto max-w-2xl pt-2 space-y-6">
        <button
          type="button"
          onClick={() => setQuizActive(false)}
          className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-[#1A1916] hover:bg-[#F3F0E8] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quitter le quiz</span>
        </button>

        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
              <span className="font-semibold text-[#9A5800]">
                Quiz de vocabulaire · {LANGUAGE_LABEL_MAP[currentQ.entry.language]}
              </span>
              <span className="font-mono-num">
                Question {quizIndex + 1} / {quizQuestions.length}
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#F3F0E8] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#B86B00] transition-all duration-200"
                style={{
                  width: `${((quizIndex + (hasAnswered ? 1 : 0)) / quizQuestions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1916] pt-2 leading-snug">
              {currentQ.promptMode === 'to_french'
                ? `Que signifie « ${currentQ.entry.translation} » en français ?`
                : `Comment dit-on « ${currentQ.entry.frenchWord} » en ${LANGUAGE_LABEL_MAP[currentQ.entry.language]} ?`}
            </h2>
          </div>

          <div className="space-y-3">
            {currentQ.options.map((opt) => {
              const isChosen = selectedOpt === opt;
              const isRight = opt === currentQ.correctAnswer;

              let style =
                'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]';
              if (hasAnswered) {
                if (isRight) {
                  style = 'bg-[#EAF4EE] border-[#157A52] text-[#157A52]';
                } else if (isChosen && !isRight) {
                  style = 'bg-[#FAECE9] border-[#A83B24] text-[#A83B24]';
                } else {
                  style = 'bg-[#FAFAF7] border-[#E6E2D8] text-[#5C574D] opacity-75';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleChooseOption(opt)}
                  className={`w-full min-h-[54px] p-4 rounded-2xl border text-left text-base font-medium flex items-center justify-between gap-3 transition-colors ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${style}`}
                >
                  <span>{opt}</span>
                  {hasAnswered && isRight && (
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-[#157A52]" />
                  )}
                  {hasAnswered && isChosen && !isRight && (
                    <XCircle className="w-5 h-5 shrink-0 text-[#A83B24]" />
                  )}
                </button>
              );
            })}
          </div>

          {hasAnswered && (
            <div
              className={`rounded-2xl p-4 border space-y-1 ${
                isCorrect
                  ? 'bg-[#EAF4EE] border-[#157A52]/40'
                  : 'bg-[#FAECE9] border-[#A83B24]/40'
              }`}
            >
              <p className="text-sm font-bold text-[#1A1916]">
                {isCorrect
                  ? 'Bonne réponse !'
                  : `Réponse exacte : ${currentQ.correctAnswer}`}
              </p>
              <p className="text-sm text-[#5C574D]">
                Exemple : « {currentQ.entry.exampleSentence} »
              </p>
            </div>
          )}

          {hasAnswered && (
            <button
              type="button"
              onClick={handleNext}
              className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>
                {quizIndex + 1 < quizQuestions.length
                  ? 'Question suivante'
                  : 'Voir mon score'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </section>
      </div>
    );
  }

  // ===================== VUE PRINCIPALE DU DICTIONNAIRE =====================
  return (
    <div className="space-y-8 pt-2">
      {/* Header + Primary Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#9A5800]">
            Section Langue · {allValidated.length} mots validés
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
            Dictionnaire des langues
          </h1>
          <p className="text-base text-[#5C574D] max-w-2xl">
            Recherchez dans les deux sens entre le français, l’anglais et les langues
            parlées à travers les 26 provinces de la RDC (swahili, lingala, kikongo,
            tshiluba, kibembe, kivira, kifuliiru, mashi, kihavu, kinande, kibemba,
            kiluba, kitetela, lomongo, kiyaka, pazande, alur, ngbandi…).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {onOpenAtlas && (
            <button
              type="button"
              onClick={onOpenAtlas}
              className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#FAECE9] hover:bg-[#F5DBD5] border border-[#E6E2D8] text-[#A83B24] text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>Atlas 26 provinces</span>
            </button>
          )}

          <button
            type="button"
            onClick={startQuiz}
            className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#B86B00] hover:opacity-95 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Quiz de vocabulaire</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowProposeForm((v) => !v);
              setPropSuccessMsg(null);
            }}
            className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#FFFFFF] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-[#1A1916] text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>Proposer un mot</span>
          </button>
        </div>
      </div>

      {/* Proposal Confirmation Banner */}
      {propSuccessMsg && (
        <div
          role="status"
          className="rounded-2xl bg-[#EAF4EE] border border-[#157A52]/40 p-4 sm:p-5 flex items-start justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#157A52] shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-[#1A1916]">{propSuccessMsg}</p>
          </div>
          <button
            type="button"
            onClick={() => setPropSuccessMsg(null)}
            aria-label="Fermer le message"
            className="text-[#5C574D] hover:text-[#1A1916] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Discovered Word Confirmation Banner */}
      {discoveredBanner && (
        <div
          role="status"
          className="rounded-2xl bg-[#EAF4EE] border border-[#157A52]/40 p-4 sm:p-5 flex items-start justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#157A52] shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-[#1A1916]">{discoveredBanner}</p>
          </div>
          <button
            type="button"
            onClick={() => setDiscoveredBanner(null)}
            aria-label="Fermer le message"
            className="text-[#5C574D] hover:text-[#1A1916] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Propose a Word Form */}
      {showProposeForm && (
        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E6E2D8]">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1A1916]">
                Proposer un mot au dictionnaire
              </h2>
              <p className="text-sm text-[#5C574D]">
                Votre proposition sera relue et publiée après validation par un administrateur.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowProposeForm(false)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F3F0E8] text-sm font-semibold text-[#1A1916] cursor-pointer"
            >
              Fermer
            </button>
          </div>

          {propErrorMsg && (
            <div className="rounded-xl bg-[#FAECE9] border border-[#A83B24]/40 p-4 text-sm font-medium text-[#A83B24]">
              {propErrorMsg}
            </div>
          )}

          <form onSubmit={handleSubmitProposal} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="prop-french"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Mot ou expression en français
                </label>
                <input
                  id="prop-french"
                  type="text"
                  required
                  value={propFrench}
                  onChange={(e) => setPropFrench(e.target.value)}
                  placeholder="Ex. Bienvenue"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prop-translation"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Traduction en langue locale
                </label>
                <input
                  id="prop-translation"
                  type="text"
                  required
                  value={propTranslation}
                  onChange={(e) => setPropTranslation(e.target.value)}
                  placeholder="Ex. Karibu"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="prop-lang"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Langue
                </label>
                <select
                  id="prop-lang"
                  value={propLang}
                  onChange={(e) => setPropLang(e.target.value as DictionaryLanguage)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                >
                  {DICTIONARY_LANGUAGES.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label} ({l.region})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="prop-cat"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Catégorie
                </label>
                <select
                  id="prop-cat"
                  value={propCategory}
                  onChange={(e) => setPropCategory(e.target.value as DictionaryCategory)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                >
                  {DICTIONARY_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="prop-example"
                className="block text-sm font-semibold text-[#1A1916]"
              >
                Exemple de phrase dans la langue
              </label>
              <input
                id="prop-example"
                type="text"
                required
                value={propExample}
                onChange={(e) => setPropExample(e.target.value)}
                placeholder="Ex. Karibu nyumbani kwetu !"
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold cursor-pointer"
              >
                Envoyer pour validation
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Mot du jour */}
      {wordOfTheDay && (
        <section
          aria-label="Mot du jour"
          className="rounded-3xl bg-[#FBF2E3] border border-[#E6E2D8] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574D]">
              <span className="font-semibold text-[#9A5800]">Mot du jour</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#1A1916]">
                {LANGUAGE_LABEL_MAP[wordOfTheDay.language]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{CATEGORY_LABEL_MAP[wordOfTheDay.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#157A52]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Validé</span>
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1916]">
                {wordOfTheDay.translation}
              </h2>
              <span className="text-base sm:text-lg font-medium text-[#5C574D]">
                — {wordOfTheDay.frenchWord}
              </span>
            </div>

            <p className="text-sm text-[#1A1916]/85">
              « {wordOfTheDay.exampleSentence} »
            </p>
          </div>

          {canUseSpeechSynthesis() && (
            <button
              type="button"
              onClick={() => handleListen(wordOfTheDay)}
              className={`min-h-[46px] px-4 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                speakingId === wordOfTheDay.id
                  ? 'bg-[#1A1916] border-[#1A1916] text-white'
                  : 'bg-[#FFFFFF] hover:bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916]'
              }`}
            >
              {speakingId === wordOfTheDay.id ? (
                <Square className="w-4 h-4 fill-current" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#9A5800]" />
              )}
              <span>
                {loadingAudioId === wordOfTheDay.id
                  ? 'Préparation…'
                  : speakingId === wordOfTheDay.id
                  ? 'Arrêter'
                  : 'Écouter'}
              </span>
            </button>
          )}
        </section>
      )}

      {/* Search & Filters */}
      <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 sm:p-5 space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!hasExactMatch && query.trim().length >= 2) {
              void handleDiscoverWord(undefined, true);
            }
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#5C574D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (discoverError) setDiscoverError(null);
              }}
              placeholder="Rechercher un mot en français ou en langue locale (ex. eau, maji, zando, bwakeye)…"
              aria-label="Rechercher dans le dictionnaire"
              className="w-full min-h-[52px] pl-12 pr-10 py-3 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916] placeholder:text-[#5C574D]/75 focus:outline-2 focus:outline-[#0B5CAD]"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setDiscoverError(null);
                }}
                aria-label="Effacer la recherche"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#5C574D] hover:text-[#1A1916] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {query.trim().length >= 2 && !hasExactMatch && pendingMatches.length === 0 && (
            <button
              type="submit"
              disabled={isDiscoveringWord}
              className="min-h-[52px] px-5 py-3 rounded-xl bg-[#B86B00] hover:opacity-95 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDiscoveringWord ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              ) : (
                <Search className="w-4 h-4 shrink-0" />
              )}
              <span>
                {isDiscoveringWord ? 'Recherche…' : 'Trouver et ajouter'}
              </span>
            </button>
          )}
        </form>

        {/* Quick Search Suggestions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-semibold text-[#5C574D] mr-1">
            Recherches rapides :
          </span>
          {QUICK_SEARCH_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                normalizeSearchText(query) === normalizeSearchText(term)
                  ? 'bg-[#0B5CAD] text-white'
                  : 'bg-[#FAFAF7] border border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
              }`}
            >
              {term}
            </button>
          ))}
        </div>

        {/* Language selector */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#5C574D]">
              Langue ({DICTIONARY_LANGUAGES.length} langues · 26 provinces) :
            </p>
            {selectedLanguage !== 'all' && (
              <span className="text-xs font-medium text-[#9A5800]">
                {DICTIONARY_LANGUAGES.find((l) => l.id === selectedLanguage)?.region}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 max-h-40 overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => setSelectedLanguage('all')}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedLanguage === 'all'
                  ? 'bg-[#1A1916] text-white'
                  : 'bg-[#F3F0E8] text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Toutes ({allValidated.length})
            </button>
            {DICTIONARY_LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => setSelectedLanguage(lang.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedLanguage === lang.id
                    ? 'bg-[#B86B00] text-white'
                    : 'bg-[#F3F0E8] text-[#5C574D] hover:text-[#1A1916]'
                }`}
              >
                {lang.label} ({languageCounts[lang.id] ?? 0})
              </button>
            ))}
          </div>
        </div>

        {/* Category selector */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E6E2D8]">
          <span className="text-xs font-semibold text-[#5C574D] mr-1">Catégorie :</span>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#1A1916] text-white'
                : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
            }`}
          >
            Toutes
          </button>
          {DICTIONARY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#1A1916] text-white'
                  : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-[#5C574D] px-1">
        <span className="tabular-nums">
          {results.length} {results.length > 1 ? 'mots trouvés' : 'mot trouvé'}
        </span>
        {(query || selectedLanguage !== 'all' || selectedCategory !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedLanguage('all');
              setSelectedCategory('all');
            }}
            className="text-xs font-semibold text-[#0B5CAD] hover:underline cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {/* Dictionary Word Cards */}
      {results.length === 0 ? (
        <div className="space-y-6">
          {crossFilterMatches.length > 0 && (
            <section className="space-y-4">
              <div className="rounded-2xl bg-[#FBF2E3] border border-[#E6E2D8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm font-medium text-[#1A1916]">
                  Aucun résultat avec le filtre actif, mais « {query} » existe dans{' '}
                  <span className="font-bold tabular-nums">{crossFilterMatches.length}</span>{' '}
                  {crossFilterMatches.length > 1 ? 'autres fiches' : 'autre fiche'} :
                </p>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {selectedLanguage !== 'all' && query.trim().length >= 2 && (
                    <button
                      type="button"
                      disabled={isDiscoveringWord}
                      onClick={() => void handleDiscoverWord(undefined, true)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isDiscoveringWord && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>Chercher en {LANGUAGE_LABEL_MAP[selectedLanguage]}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedLanguage('all');
                      setSelectedCategory('all');
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#B86B00] hover:opacity-95 text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Afficher toutes les langues
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {crossFilterMatches.map(renderWordCard)}
              </div>
            </section>
          )}

          {pendingMatches.length > 0 && (
            <div className="rounded-2xl bg-[#FBF2E3] border border-[#E6E2D8] p-5 space-y-2">
              <p className="text-sm font-bold text-[#9A5800]">
                Mot proposé en attente de validation
              </p>
              <p className="text-sm text-[#1A1916]">
                {pendingMatches
                  .map(
                    (e) =>
                      `« ${e.frenchWord} » → ${e.translation} (${LANGUAGE_LABEL_MAP[e.language]})`
                  )
                  .join(' · ')}{' '}
                est déjà enregistré et apparaîtra ici dès qu’un administrateur l’aura validé dans l’espace Admin.
              </p>
            </div>
          )}

          {crossFilterMatches.length === 0 && (
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8 text-center space-y-4">
              <p className="text-base font-semibold text-[#1A1916]">
                {isDiscoveringWord
                  ? `Recherche de « ${query.trim()} » en cours…`
                  : `« ${query.trim()} » n’est pas encore dans votre dictionnaire.`}
              </p>
              <p className="text-sm text-[#5C574D] max-w-lg mx-auto">
                L’application consulte automatiquement les sources de la langue et enregistre la fiche ici pour vos prochaines recherches.
              </p>

              {discoverError && (
                <div
                  role="alert"
                  className="max-w-lg mx-auto rounded-xl bg-[#FAECE9] border border-[#A83B24]/40 p-3.5 text-sm font-medium text-[#A83B24]"
                >
                  {discoverError}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3">
                {query.trim().length >= 2 && (
                  <button
                    type="button"
                    disabled={isDiscoveringWord}
                    onClick={() => void handleDiscoverWord(undefined, true)}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#B86B00] hover:opacity-95 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    {isDiscoveringWord ? (
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    ) : (
                      <Search className="w-4 h-4 shrink-0" />
                    )}
                    <span>
                      {isDiscoveringWord
                        ? 'Recherche et ajout en cours…'
                        : `Trouver et ajouter « ${query.trim()} »`}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setPropFrench(query.trim());
                    if (selectedLanguage !== 'all') setPropLang(selectedLanguage);
                    if (selectedCategory !== 'all') setPropCategory(selectedCategory);
                    setShowProposeForm(true);
                  }}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  Proposer manuellement
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedLanguage('all');
                    setSelectedCategory('all');
                    setDiscoverError(null);
                  }}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F3F0E8] hover:bg-[#E6E2D8] text-[#1A1916] text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  Voir tout le dictionnaire
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {query.trim().length >= 2 && !hasExactMatch && pendingMatches.length === 0 && (
            <div className="rounded-2xl bg-[#FBF2E3] border border-[#E6E2D8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#1A1916]">
                « {query.trim()} » n’a pas encore de fiche exacte — seuls des mots proches apparaissent ci-dessous.
              </p>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={isDiscoveringWord}
                  onClick={() => void handleDiscoverWord(undefined, true)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#B86B00] hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  {isDiscoveringWord ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : (
                    <Search className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {isDiscoveringWord
                      ? 'Recherche…'
                      : `Trouver et ajouter « ${query.trim()} »`}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPropFrench(query.trim());
                    if (selectedLanguage !== 'all') setPropLang(selectedLanguage);
                    if (selectedCategory !== 'all') setPropCategory(selectedCategory);
                    setShowProposeForm(true);
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E2D8] hover:bg-[#FAFAF7] text-[#1A1916] text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  Proposer manuellement
                </button>
              </div>
            </div>
          )}

          {discoverError && (
            <div
              role="alert"
              className="rounded-xl bg-[#FAECE9] border border-[#A83B24]/40 p-3.5 text-sm font-medium text-[#A83B24]"
            >
              {discoverError}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.map(renderWordCard)}
          </div>
        </div>
      )}
    </div>
  );
};
