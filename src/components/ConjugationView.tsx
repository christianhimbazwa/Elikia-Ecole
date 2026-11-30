import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Loader2,
  RotateCcw,
  Search,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  buildConjugationQuiz,
  ConjugationQuizItem,
  CuratedVerbItem,
  getCuratedVerbsForLanguage,
  getSavedCustomVerbs,
  resolveVerbLocally,
  saveCustomVerbConjugation,
  VerbGroupFilter,
} from '../data/verbsData';
import {
  ConjugatedMood,
  ConjugatedTense,
  ConjugationLanguage,
  VerbConjugationResult,
} from '../types/education';
import {
  canUseSpeechSynthesis,
  speakLessonAudio,
  stopLessonAudio,
} from '../utils/storage';

interface ConjugationViewProps {
  onBackToCourses: () => void;
  onOpenConjugationCourse: () => void;
  onOpenLocalConjugationCourse?: () => void;
}

const LANGUAGE_OPTIONS: Array<{
  id: ConjugationLanguage;
  label: string;
  defaultVerb: string;
  placeholder: string;
}> = [
  {
    id: 'fr',
    label: 'Français',
    defaultVerb: 'être',
    placeholder: 'Saisir un verbe français (ex. parler, comprendre, s’appeler, résoudre)…',
  },
  {
    id: 'en',
    label: 'Anglais',
    defaultVerb: 'be',
    placeholder: 'Saisir un verbe anglais (ex. speak, write, learn, go)…',
  },
  {
    id: 'swahili',
    label: 'Kiswahili',
    defaultVerb: 'kusema',
    placeholder: 'Verbe swahili ou français (ex. kusema, kufanya, parler, manger)…',
  },
  {
    id: 'lingala',
    label: 'Lingala',
    defaultVerb: 'koloba',
    placeholder: 'Verbe lingala ou français (ex. koloba, kosala, parler, aller)…',
  },
  {
    id: 'kinyarwanda',
    label: 'Kinyarwanda',
    defaultVerb: 'kuvuga',
    placeholder: 'Verbe kinyarwanda ou français (ex. kuvuga, gukora, parler, aimer)…',
  },
  {
    id: 'mashi',
    label: 'Mashi',
    defaultVerb: 'okudera',
    placeholder: 'Verbe mashi ou français (ex. okudera, okukola, parler, travailler)…',
  },
  {
    id: 'kihavu',
    label: 'Kihavu',
    defaultVerb: 'okudera',
    placeholder: 'Verbe kihavu ou français (ex. okudera, okukola, parler, voir)…',
  },
  {
    id: 'kikongo',
    label: 'Kikongo',
    defaultVerb: 'kutuba',
    placeholder: 'Verbe kikongo ou français (ex. kutuba, kusala, parler, venir)…',
  },
  {
    id: 'tshiluba',
    label: 'Tshiluba',
    defaultVerb: 'kuakula',
    placeholder: 'Verbe tshiluba ou français (ex. kuakula, kuenza, parler, aimer)…',
  },
  {
    id: 'kibembe',
    label: 'Kibembe',
    defaultVerb: 'ubila',
    placeholder: 'Verbe kibembe ou français (ex. ubila, uhola, parler, aller)…',
  },
  {
    id: 'kivira',
    label: 'Kivira',
    defaultVerb: 'kudeta',
    placeholder: 'Verbe kivira ou français (ex. kudeta, kukola, parler, travailler)…',
  },
  {
    id: 'kifuliiru',
    label: 'Kifuliiru',
    defaultVerb: 'kudeta',
    placeholder: 'Verbe kifuliiru ou français (ex. kudeta, kukola, parler, aimer)…',
  },
  {
    id: 'kinande',
    label: 'Kinande',
    defaultVerb: 'eribuga',
    placeholder: 'Verbe kinande ou français (ex. eribuga, erikola, parler, apprendre)…',
  },
  {
    id: 'kitembo',
    label: 'Kitembo',
    defaultVerb: 'kubuga',
    placeholder: 'Verbe kitembo ou français (ex. kubuga, kukola, parler, aller)…',
  },
  {
    id: 'kirega',
    label: 'Kirega',
    defaultVerb: 'kutenda',
    placeholder: 'Verbe kirega ou français (ex. kutenda, kukita, parler, aimer)…',
  },
  {
    id: 'kibemba',
    label: 'Kibemba',
    defaultVerb: 'ukulanda',
    placeholder: 'Verbe kibemba ou français (ex. ukulanda, ukubomba, parler, aimer)…',
  },
  {
    id: 'kiluba',
    label: 'Kiluba',
    defaultVerb: 'kunena',
    placeholder: 'Verbe kiluba ou français (ex. kunena, kwingila, parler, apprendre)…',
  },
  {
    id: 'kitetela',
    label: 'Kitetela',
    defaultVerb: 'teka',
    placeholder: 'Verbe kitetela ou français (ex. teka, kamba, parler, aimer)…',
  },
  {
    id: 'lomongo',
    label: 'Lomongo',
    defaultVerb: 'boloba',
    placeholder: 'Verbe lomongo ou français (ex. boloba, bokamba, parler, aller)…',
  },
  {
    id: 'kiyaka',
    label: 'Kiyaka',
    defaultVerb: 'kuzonzila',
    placeholder: 'Verbe kiyaka ou français (ex. kuzonzila, kusala, parler, venir)…',
  },
  {
    id: 'pazande',
    label: 'Pazande',
    defaultVerb: 'gumbapay',
    placeholder: 'Verbe pazande ou français (ex. gumbapay, manga sunge, parler, aller)…',
  },
  {
    id: 'alur',
    label: 'Alur',
    defaultVerb: 'weco',
    placeholder: 'Verbe alur ou français (ex. weco, tiyo, parler, aimer)…',
  },
  {
    id: 'ngbandi',
    label: 'Ngbandi',
    defaultVerb: 'tene',
    placeholder: 'Verbe ngbandi ou français (ex. tene, li kua, parler, venir)…',
  },
  {
    id: 'kihunde',
    label: 'Kihunde',
    defaultVerb: 'kubuga',
    placeholder: 'Verbe kihunde ou français (ex. kubuga, kukola, parler, aller)…',
  },
  {
    id: 'kinyanga',
    label: 'Kinyanga',
    defaultVerb: 'kubuga',
    placeholder: 'Verbe kinyanga ou français (ex. kubuga, kukola, parler, lire)…',
  },
  {
    id: 'kinyindu',
    label: 'Kinyindu',
    defaultVerb: 'kudeta',
    placeholder: 'Verbe kinyindu ou français (ex. kudeta, kukola, parler, aimer)…',
  },
  {
    id: 'kisongye',
    label: 'Kisongye',
    defaultVerb: 'kuakula',
    placeholder: 'Verbe kisongye ou français (ex. kuakula, kukita, parler, aller)…',
  },
  {
    id: 'tshokwe',
    label: 'Tshokwe',
    defaultVerb: 'kuhanjika',
    placeholder: 'Verbe tshokwe ou français (ex. kuhanjika, kukalakala, parler, venir)…',
  },
  {
    id: 'kilunda',
    label: 'Kilunda (Ruund)',
    defaultVerb: 'kulond',
    placeholder: 'Verbe kilunda ou français (ex. kulond, kusal, parler, aimer)…',
  },
  {
    id: 'kitabwa',
    label: 'Kitabwa',
    defaultVerb: 'ukulanda',
    placeholder: 'Verbe kitabwa ou français (ex. ukulanda, ukubomba, parler, apprendre)…',
  },
  {
    id: 'kipende',
    label: 'Kipende',
    defaultVerb: 'kutuba',
    placeholder: 'Verbe kipende ou français (ex. kutuba, kukalakala, parler, manger)…',
  },
  {
    id: 'kiteke',
    label: 'Kiteke',
    defaultVerb: 'kuzonza',
    placeholder: 'Verbe kiteke ou français (ex. kuzonza, kusala, parler, aimer)…',
  },
  {
    id: 'lokele',
    label: 'Lokele',
    defaultVerb: 'koloba',
    placeholder: 'Verbe lokele ou français (ex. koloba, kokamba, parler, apprendre)…',
  },
  {
    id: 'mangbetu',
    label: 'Mangbetu',
    defaultVerb: 'te',
    placeholder: 'Verbe mangbetu ou français (ex. te, ke, ga, parler, aller)…',
  },
  {
    id: 'lugbara',
    label: 'Lugbara',
    defaultVerb: 'li',
    placeholder: 'Verbe lugbara ou français (ex. li, ngba, mu, parler, manger)…',
  },
  {
    id: 'lendu',
    label: 'Lendu',
    defaultVerb: 'ti',
    placeholder: 'Verbe lendu ou français (ex. ti, du, gu, parler, apprendre)…',
  },
  {
    id: 'ngbaka',
    label: 'Ngbaka',
    defaultVerb: 'to',
    placeholder: 'Verbe ngbaka ou français (ex. to, li, no, parler, venir)…',
  },
];

const GROUP_FILTERS: Array<{ id: VerbGroupFilter; label: string }> = [
  { id: 'all', label: 'Tous les groupes' },
  { id: 'auxiliaire', label: 'Auxiliaires' },
  { id: 'groupe1', label: '1er groupe (-er)' },
  { id: 'groupe2', label: '2e groupe (-ir)' },
  { id: 'groupe3', label: '3e groupe' },
  { id: 'pronominal', label: 'Pronominaux' },
  { id: 'impersonnel', label: 'Impersonnels' },
];

export const ConjugationView: React.FC<ConjugationViewProps> = ({
  onBackToCourses,
  onOpenConjugationCourse,
  onOpenLocalConjugationCourse,
}) => {
  const [language, setLanguage] = useState<ConjugationLanguage>('fr');
  const [groupFilter, setGroupFilter] = useState<VerbGroupFilter>('all');
  const [searchInput, setSearchInput] = useState('');
  const [activeVerbData, setActiveVerbData] = useState<VerbConjugationResult | null>(() =>
    resolveVerbLocally('être', 'fr')
  );
  const [selectedMoodId, setSelectedMoodId] = useState<string>('indicatif');
  const [tenseCategoryFilter, setTenseCategoryFilter] = useState<
    'all' | 'simple' | 'compose'
  >('all');
  const [workspaceMode, setWorkspaceMode] = useState<'study' | 'practice'>('study');

  // Online lookup state for rare verbs
  const [isConsultingOnline, setIsConsultingOnline] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupBanner, setLookupBanner] = useState<string | null>(null);
  const [savedVersion, setSavedVersion] = useState(0);

  // Audio playback state
  const [speakingTenseId, setSpeakingTenseId] = useState<string | null>(null);
  const [loadingAudioTenseId, setLoadingAudioTenseId] = useState<string | null>(null);

  // Interactive practice quiz state
  const [quizScope, setQuizScope] = useState<'current' | 'all'>('all');
  const [quizItems, setQuizItems] = useState<ConjugationQuizItem[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedQuizOpt, setSelectedQuizOpt] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    return () => {
      stopLessonAudio();
    };
  }, []);

  const activeLangMeta = useMemo(
    () => LANGUAGE_OPTIONS.find((opt) => opt.id === language) ?? LANGUAGE_OPTIONS[0],
    [language]
  );

  const curatedList: CuratedVerbItem[] = useMemo(() => {
    const base = getCuratedVerbsForLanguage(language);
    const saved = getSavedCustomVerbs();
    const customItems: CuratedVerbItem[] = Object.values(saved)
      .filter((item) => item.language === language)
      .filter(
        (item) =>
          !base.some(
            (b) => b.infinitive.toLowerCase() === item.infinitive.toLowerCase()
          )
      )
      .map((item) => ({
        infinitive: item.infinitive,
        language: item.language,
        group: 'groupe3',
        hint: `${item.translationFr ? `${item.translationFr} · ` : ''}${item.groupLabel} · enregistré hors-ligne`,
        translationFr: item.translationFr,
      }));
    return [...customItems, ...base];
  }, [language, savedVersion]);

  const filteredVerbs = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    return curatedList.filter((v) => {
      if (language === 'fr' && groupFilter !== 'all' && v.group !== groupFilter) {
        return false;
      }
      if (q) {
        return (
          v.infinitive.toLowerCase().includes(q) ||
          v.hint.toLowerCase().includes(q) ||
          (v.translationFr?.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [curatedList, groupFilter, language, searchInput]);

  const selectVerb = async (rawVerb: string, langOverride?: ConjugationLanguage) => {
    const targetLang = langOverride ?? language;
    const cleaned = rawVerb.trim();
    if (!cleaned) return;

    stopLessonAudio();
    setSpeakingTenseId(null);
    setLoadingAudioTenseId(null);
    setLookupError(null);
    setLookupBanner(null);

    const localResult = resolveVerbLocally(cleaned, targetLang);
    if (localResult) {
      setActiveVerbData(localResult);
      setSelectedMoodId(localResult.moods[0]?.id ?? 'all');
      setTenseCategoryFilter('all');
      if (workspaceMode === 'practice') {
        startPracticeQuiz(
          localResult,
          quizScope === 'all' ? 'all' : localResult.moods[0]?.id ?? 'all'
        );
      }
      return;
    }

    // Consult online for rare/unrecognized verbs
    setIsConsultingOnline(true);
    try {
      const resp = await fetch('/api/verbs/conjugate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verb: cleaned, language: targetLang }),
      });
      const data = (await resp.json()) as VerbConjugationResult & { error?: string };
      if (!resp.ok || !data.moods || data.moods.length === 0) {
        setLookupError(
          data.error ||
            `Impossible de conjuguer « ${cleaned} ». Vérifiez l’orthographe de l’infinitif.`
        );
        return;
      }
      saveCustomVerbConjugation(data);
      setSavedVersion((v) => v + 1);
      setActiveVerbData(data);
      setSelectedMoodId(data.moods[0]?.id ?? 'all');
      setTenseCategoryFilter('all');
      setLookupBanner(
        `Le verbe « ${data.infinitive} » a été conjugué dans tous ses modes et enregistré hors-ligne.`
      );
      if (workspaceMode === 'practice') {
        startPracticeQuiz(data, quizScope === 'all' ? 'all' : data.moods[0]?.id ?? 'all');
      }
    } catch {
      setLookupError(
        'Connexion indisponible pour rechercher un verbe rare. Choisissez un verbe du répertoire local ci-dessous.'
      );
    } finally {
      setIsConsultingOnline(false);
    }
  };

  const handleLanguageChange = (nextLang: ConjugationLanguage) => {
    if (nextLang === language) return;
    setLanguage(nextLang);
    setGroupFilter('all');
    setSearchInput('');
    setWorkspaceMode('study');
    const meta = LANGUAGE_OPTIONS.find((opt) => opt.id === nextLang) ?? LANGUAGE_OPTIONS[0];
    void selectVerb(meta.defaultVerb, nextLang);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    void selectVerb(searchInput);
  };

  const handleSpeakTense = (tense: ConjugatedTense) => {
    if (speakingTenseId === tense.id || loadingAudioTenseId === tense.id) {
      stopLessonAudio();
      setSpeakingTenseId(null);
      setLoadingAudioTenseId(null);
      return;
    }
    if (!canUseSpeechSynthesis()) return;

    const isLocalLang = language !== 'fr' && language !== 'en';
    const spokenForms = tense.forms
      .filter((f) => f.form !== '—' && !f.pronoun.toLowerCase().includes('note'))
      .map((f) => f.fullText.replace(/\(e\)\(s\)|\(e\)s|\(e\)|\(s\)/g, ''))
      .join(', ');

    if (!spokenForms) return;

    const textToSpeak = isLocalLang ? spokenForms : `${tense.name}. ${spokenForms}`;
    const audioLang =
      language === 'en' ? 'en-US' : language === 'fr' ? 'fr-FR' : language;

    setLoadingAudioTenseId(tense.id);
    const started = speakLessonAudio(
      textToSpeak,
      audioLang,
      () => {
        setSpeakingTenseId(null);
        setLoadingAudioTenseId(null);
      },
      () => {
        setLoadingAudioTenseId(null);
        setSpeakingTenseId(tense.id);
      }
    );

    if (!started) {
      setLoadingAudioTenseId(null);
      setSpeakingTenseId(null);
    }
  };

  const startPracticeQuiz = (
    verbData: VerbConjugationResult | null = activeVerbData,
    moodIdOverride?: string
  ) => {
    if (!verbData) return;
    const scopeId =
      moodIdOverride ??
      (quizScope === 'all' || selectedMoodId === 'all' ? 'all' : selectedMoodId);
    const items = buildConjugationQuiz(verbData, scopeId);
    setQuizItems(items);
    setQuizIdx(0);
    setSelectedQuizOpt(null);
    setQuizScore(0);
    setQuizDone(false);
    setWorkspaceMode('practice');
  };

  const visibleMoods: ConjugatedMood[] = useMemo(() => {
    if (!activeVerbData) return [];
    if (selectedMoodId === 'all') return activeVerbData.moods;
    return activeVerbData.moods.filter((m) => m.id === selectedMoodId);
  }, [activeVerbData, selectedMoodId]);

  const totalTensesCount = useMemo(() => {
    if (!activeVerbData) return 0;
    return activeVerbData.moods.reduce((sum, m) => sum + m.tenses.length, 0);
  }, [activeVerbData]);

  const currentQuizItem = quizItems[quizIdx];
  const isLocalLanguage = language !== 'fr' && language !== 'en';

  return (
    <div className="space-y-8 pt-2">
      {/* Navigation & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            stopLessonAudio();
            onBackToCourses();
          }}
          className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-[#1A1916] hover:bg-[#F3F0E8] inline-flex items-center gap-2 self-start cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Retour aux cours</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {isLocalLanguage && onOpenLocalConjugationCourse ? (
            <button
              type="button"
              onClick={() => {
                stopLessonAudio();
                onOpenLocalConjugationCourse();
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FBF2E3] hover:bg-[#F3E5CA] border border-[#E6E2D8] text-sm font-semibold text-[#9A5800] inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Cours : verbes des langues locales</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                stopLessonAudio();
                onOpenConjugationCourse();
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FBF2E3] hover:bg-[#F3E5CA] border border-[#E6E2D8] text-sm font-semibold text-[#9A5800] inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Cours : grammaire des verbes (FR/EN)</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
          Apprentissage complet des verbes, temps et modes
        </h1>
        <p className="text-base text-[#5C574D] max-w-3xl">
          Conjuguez, écoutez (voix homme native) et pratiquez tous les verbes dans chaque mode et chaque temps en français, en anglais et dans les langues des 26 provinces de la RDC (swahili, lingala, kibembe, kivira, kinyarwanda, mashi, kinande, kibemba, kiluba, lomongo, pazande, alur…).
        </p>
      </div>

      {/* Zone de contrôle : Langue + Recherche libre + Filtres de groupes */}
      <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#5C574D]">
              Langue d’apprentissage ({LANGUAGE_OPTIONS.length} langues) :
            </span>
            {activeVerbData && (
              <span className="text-xs font-medium text-[#9A5800] tabular-nums">
                {activeLangMeta.label} · {activeVerbData.moods.length} modes · {totalTensesCount} temps
              </span>
            )}
          </div>

          {/* Multi-Language Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-2xl bg-[#F3F0E8] max-h-44 overflow-y-auto">
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleLanguageChange(opt.id)}
                className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  language === opt.id
                    ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                    : 'text-[#5C574D] hover:text-[#1A1916]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search & conjugate any verb */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={activeLangMeta.placeholder}
              aria-label="Rechercher ou conjuguer un verbe"
              className="w-full min-h-[46px] pl-10 pr-4 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916] placeholder:text-[#5C574D]/70 focus:outline-2 focus:outline-[#0B5CAD]"
            />
          </div>
          <button
            type="submit"
            disabled={isConsultingOnline || !searchInput.trim()}
            className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#B86B00] hover:opacity-95 disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isConsultingOnline ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Analyse…</span>
              </>
            ) : (
              <span>Conjuguer</span>
            )}
          </button>
        </form>

        {/* Verb Group Filter + Quick Picker */}
        <div className="space-y-3 pt-3 border-t border-[#E6E2D8]">
          {language === 'fr' && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-[#5C574D] mr-1">
                Famille :
              </span>
              {GROUP_FILTERS.map((gf) => (
                <button
                  key={gf.id}
                  type="button"
                  onClick={() => setGroupFilter(gf.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    groupFilter === gf.id
                      ? 'bg-[#1A1916] text-white'
                      : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
                  }`}
                >
                  {gf.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2 max-h-44 overflow-y-auto pr-1">
            {filteredVerbs.length === 0 ? (
              <p className="text-sm text-[#5C574D]">
                Aucun verbe correspondant dans la liste rapide — cliquez sur « Conjuguer » pour consulter les données de la langue et générer la table complète de « {searchInput.trim()} ».
              </p>
            ) : (
              filteredVerbs.map((item) => {
                const isSelected =
                  activeVerbData?.infinitive.toLowerCase() ===
                    item.infinitive.toLowerCase() ||
                  activeVerbData?.infinitive.toLowerCase() ===
                    `to ${item.infinitive.toLowerCase()}`;
                return (
                  <button
                    key={`${item.language}-${item.infinitive}`}
                    type="button"
                    title={item.hint}
                    onClick={() => {
                      setSearchInput('');
                      void selectVerb(item.infinitive);
                    }}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#FBF2E3] border-[#B86B00] text-[#9A5800] font-semibold'
                        : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
                    }`}
                  >
                    <span>{item.infinitive}</span>
                    {isLocalLanguage && item.translationFr && (
                      <span className="text-xs text-[#5C574D] font-normal ml-1.5">
                        · {item.translationFr.split('/')[0].trim()}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {lookupError && (
          <div className="rounded-2xl bg-[#FAECE9] border border-[#A83B24]/30 p-4 text-sm text-[#A83B24] font-medium">
            {lookupError}
          </div>
        )}
        {lookupBanner && (
          <div className="rounded-2xl bg-[#EAF4EE] border border-[#157A52]/30 p-4 text-sm text-[#157A52] font-medium">
            {lookupBanner}
          </div>
        )}
      </section>

      {/* Main Active Verb Learning Stage */}
      {activeVerbData && (
        <section className="space-y-6">
          {/* Verb Identity & Mode Switch */}
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C574D]">
                  <span className="font-semibold text-[#9A5800]">
                    {activeVerbData.groupLabel}
                  </span>
                  {activeVerbData.auxiliary && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Auxiliaire « {activeVerbData.auxiliary} »</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {activeVerbData.moods.length} modes · {totalTensesCount} temps
                  </span>
                  {activeVerbData.translationEn && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Anglais : {activeVerbData.translationEn}</span>
                    </>
                  )}
                  {activeVerbData.translationFr && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Français : {activeVerbData.translationFr}</span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
                  Verbe « {activeVerbData.infinitive} »
                </h2>
              </div>

              {/* Study vs Practice Switch */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3F0E8] self-start shrink-0">
                <button
                  type="button"
                  onClick={() => setWorkspaceMode('study')}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    workspaceMode === 'study'
                      ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                      : 'text-[#5C574D] hover:text-[#1A1916]'
                  }`}
                >
                  Tableaux & Règles
                </button>
                <button
                  type="button"
                  onClick={() => startPracticeQuiz(activeVerbData)}
                  className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    workspaceMode === 'practice'
                      ? 'bg-[#0B5CAD] text-white shadow-xs'
                      : 'text-[#5C574D] hover:text-[#1A1916]'
                  }`}
                >
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <span>S’exercer (Quiz)</span>
                </button>
              </div>
            </div>

            {activeVerbData.notes.length > 0 && (
              <div className="rounded-2xl bg-[#FBF2E3] border border-[#E6E2D8] p-4 space-y-1.5">
                <p className="text-xs font-bold text-[#9A5800]">
                  Règles et particularités à retenir
                </p>
                <ul className="space-y-1 text-sm text-[#1A1916]">
                  {activeVerbData.notes.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* ===================== STUDY MODE (ALL MOODS & TENSES) ===================== */}
          {workspaceMode === 'study' && (
            <div className="space-y-6">
              {/* Mood tabs + Simple/Compound filter */}
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeVerbData.moods.map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setSelectedMoodId(mood.id)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        selectedMoodId === mood.id
                          ? 'bg-[#B86B00] text-white'
                          : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
                      }`}
                    >
                      {mood.name} ({mood.tenses.length})
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedMoodId('all')}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selectedMoodId === 'all'
                        ? 'bg-[#1A1916] text-white'
                        : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
                    }`}
                  >
                    Tous les modes ({totalTensesCount})
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E6E2D8]">
                  <span className="text-xs font-medium text-[#5C574D]">
                    Affichage des temps :
                  </span>
                  {(
                    [
                      { id: 'all', label: 'Simples et composés' },
                      { id: 'simple', label: 'Temps simples uniquement' },
                      { id: 'compose', label: 'Temps composés uniquement' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTenseCategoryFilter(opt.id)}
                      className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        tenseCategoryFilter === opt.id
                          ? 'bg-[#0B5CAD] text-white'
                          : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8] hover:text-[#1A1916]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mood Sections & Tense Tables */}
              {visibleMoods.map((mood) => {
                const shownTenses = mood.tenses.filter((t) =>
                  tenseCategoryFilter === 'all'
                    ? true
                    : t.category === tenseCategoryFilter
                );
                if (shownTenses.length === 0) return null;

                return (
                  <div key={mood.id} className="space-y-4">
                    <div className="px-1 space-y-1">
                      <h3 className="font-display text-2xl font-bold text-[#1A1916]">
                        Mode {mood.name}
                      </h3>
                      <p className="text-sm text-[#5C574D]">{mood.description}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {shownTenses.map((tense) => {
                        const isSpeakingThis = speakingTenseId === tense.id;
                        const isLoadingThis = loadingAudioTenseId === tense.id;

                        return (
                          <article
                            key={tense.id}
                            className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 flex flex-col justify-between space-y-4"
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-3">
                                <div className="space-y-0.5">
                                  <p className="text-xs font-medium text-[#5C574D]">
                                    <span className="font-semibold text-[#9A5800]">
                                      {mood.name}
                                    </span>
                                    <span aria-hidden="true"> · </span>
                                    <span>
                                      {tense.category === 'simple'
                                        ? 'Temps simple'
                                        : 'Temps composé'}
                                    </span>
                                  </p>
                                  <h4 className="font-display text-xl font-bold text-[#1A1916]">
                                    {tense.name}
                                  </h4>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleSpeakTense(tense)}
                                  aria-label={`Écouter ${tense.name} du verbe ${activeVerbData.infinitive}`}
                                  className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                                    isSpeakingThis || isLoadingThis
                                      ? 'bg-[#1A1916] border-[#1A1916] text-white'
                                      : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
                                  }`}
                                >
                                  {isSpeakingThis || isLoadingThis ? (
                                    <>
                                      <Square className="w-3.5 h-3.5 fill-current shrink-0" />
                                      <span>
                                        {isLoadingThis ? 'Voix…' : 'Arrêter'}
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Volume2 className="w-3.5 h-3.5 shrink-0" />
                                      <span>Écouter</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              <p className="text-xs text-[#5C574D] leading-relaxed">
                                {tense.usageRule}
                              </p>

                              {/* Conjugation Table */}
                              <div className="rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] divide-y divide-[#E6E2D8]">
                                {tense.forms.map((row, rIdx) => (
                                  <div
                                    key={rIdx}
                                    className="px-3.5 py-2 flex items-baseline justify-between gap-3 text-sm"
                                  >
                                    <span className="text-[#5C574D] font-medium shrink-0">
                                      {row.pronoun}
                                    </span>
                                    <span className="font-semibold text-[#1A1916] text-right">
                                      {row.fullText}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {tense.example && (
                              <p className="text-xs text-[#5C574D] pt-1 border-t border-[#E6E2D8]">
                                <span className="font-semibold text-[#1A1916]">
                                  Exemple :{' '}
                                </span>
                                {tense.example}
                              </p>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ===================== PRACTICE QUIZ MODE ===================== */}
          {workspaceMode === 'practice' && (
            <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E6E2D8]">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1A1916]">
                    Entraînement sur « {activeVerbData.infinitive} »
                  </h3>
                  <p className="text-sm text-[#5C574D]">
                    Choisissez la conjugaison exacte selon le mode et le temps demandés.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizScope('all');
                      startPracticeQuiz(activeVerbData, 'all');
                    }}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      quizScope === 'all'
                        ? 'bg-[#1A1916] text-white'
                        : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8]'
                    }`}
                  >
                    Tous les modes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const scope = selectedMoodId === 'all' ? 'indicatif' : selectedMoodId;
                      setQuizScope('current');
                      startPracticeQuiz(activeVerbData, scope);
                    }}
                    className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      quizScope === 'current'
                        ? 'bg-[#1A1916] text-white'
                        : 'bg-[#FAFAF7] text-[#5C574D] border border-[#E6E2D8]'
                    }`}
                  >
                    Mode sélectionné
                  </button>
                </div>
              </div>

              {quizDone ? (
                <div className="py-6 text-center space-y-5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF4EE] text-[#157A52]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-2xl font-bold text-[#1A1916]">
                      Score :{' '}
                      <span className="font-mono-num">
                        {quizScore} / {quizItems.length}
                      </span>
                    </h4>
                    <p className="text-sm text-[#5C574D] max-w-md mx-auto">
                      {quizScore === quizItems.length
                        ? `Parfait ! Vous maîtrisez la conjugaison de « ${activeVerbData.infinitive} ».`
                        : 'Continuez à pratiquer sur différents modes et temps pour automatiser les terminaisons.'}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => startPracticeQuiz(activeVerbData)}
                      className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" />
                      <span>Nouvelle série d’exercices</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkspaceMode('study')}
                      className="min-h-[48px] px-5 py-2.5 rounded-xl bg-[#F3F0E8] hover:bg-[#E6E2D8] text-[#1A1916] text-sm font-semibold cursor-pointer"
                    >
                      Revoir les tableaux
                    </button>
                  </div>
                </div>
              ) : currentQuizItem ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
                    <span className="text-[#9A5800] font-semibold">
                      {currentQuizItem.moodName} · {currentQuizItem.tenseName}
                    </span>
                    <span className="font-mono-num">
                      Question {quizIdx + 1} / {quizItems.length}
                    </span>
                  </div>

                  <h4 className="font-display text-xl sm:text-2xl font-bold text-[#1A1916]">
                    {currentQuizItem.prompt}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {currentQuizItem.options.map((opt, idx) => {
                      const answered = selectedQuizOpt !== null;
                      const isPicked = selectedQuizOpt === opt;
                      const isRight = opt === currentQuizItem.expectedForm;

                      let cls =
                        'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]';
                      if (answered) {
                        if (isRight) {
                          cls = 'bg-[#EAF4EE] border-[#157A52] text-[#157A52]';
                        } else if (isPicked && !isRight) {
                          cls = 'bg-[#FAECE9] border-[#A83B24] text-[#A83B24]';
                        } else {
                          cls = 'bg-[#FAFAF7] border-[#E6E2D8] text-[#5C574D] opacity-70';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={answered}
                          onClick={() => {
                            if (answered) return;
                            setSelectedQuizOpt(opt);
                            if (isRight) setQuizScore((s) => s + 1);
                          }}
                          className={`min-h-[54px] p-4 rounded-2xl border text-left text-base font-semibold flex items-center justify-between gap-2 transition-colors ${
                            answered ? 'cursor-default' : 'cursor-pointer'
                          } ${cls}`}
                        >
                          <span>{opt}</span>
                          {answered && isRight && (
                            <CheckCircle2 className="w-5 h-5 shrink-0 text-[#157A52]" />
                          )}
                          {answered && isPicked && !isRight && (
                            <XCircle className="w-5 h-5 shrink-0 text-[#A83B24]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedQuizOpt !== null && (
                    <div className="space-y-4">
                      <div
                        className={`rounded-2xl p-4 border text-sm ${
                          selectedQuizOpt === currentQuizItem.expectedForm
                            ? 'bg-[#EAF4EE] border-[#157A52]/40 text-[#1A1916]'
                            : 'bg-[#FAECE9] border-[#A83B24]/40 text-[#1A1916]'
                        }`}
                      >
                        <p className="font-bold mb-1">
                          {selectedQuizOpt === currentQuizItem.expectedForm
                            ? 'Exact !'
                            : `Réponse attendue : « ${currentQuizItem.expectedForm} »`}
                        </p>
                        <p className="text-[#5C574D]">{currentQuizItem.explanation}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (quizIdx + 1 < quizItems.length) {
                            setQuizIdx((i) => i + 1);
                            setSelectedQuizOpt(null);
                          } else {
                            setQuizDone(true);
                          }
                        }}
                        className="w-full min-h-[50px] px-6 py-3 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>
                          {quizIdx + 1 < quizItems.length
                            ? 'Question suivante'
                            : 'Voir mon score'}
                        </span>
                        <ArrowRight className="w-5 h-5 shrink-0" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[#5C574D]">
                  Aucun exercice disponible pour ce filtre. Essayez « Tous les modes ».
                </p>
              )}
            </section>
          )}
        </section>
      )}
    </div>
  );
};
