import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookA,
  ChevronLeft,
  ChevronRight,
  Compass,
  Languages,
  Loader2,
  MapPin,
  Search,
  Square,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import {
  DRC_MACRO_REGIONS,
  DRC_PROVINCES_ATLAS,
  DrcMacroRegion,
  DrcProvinceAtlasEntry,
  TOTAL_ATLAS_LANGUAGES_COUNT,
  TOTAL_ATLAS_PEOPLES_COUNT,
} from '../data/drcAtlasData';
import { DictionaryLanguage } from '../types/education';
import {
  canUseSpeechSynthesis,
  speakLessonAudio,
  stopLessonAudio,
} from '../utils/storage';

interface AtlasViewProps {
  onBackToCourses: () => void;
  onOpenDictionary: (language?: DictionaryLanguage) => void;
  onOpenConjugation: () => void;
}

export const AtlasView: React.FC<AtlasViewProps> = ({
  onBackToCourses,
  onOpenDictionary,
  onOpenConjugation,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<DrcMacroRegion | 'all'>('all');
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>('kinshasa');
  const [query, setQuery] = useState('');
  const [showAllMatching, setShowAllMatching] = useState(false);

  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [loadingAudioKey, setLoadingAudioKey] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopLessonAudio();
    };
  }, []);

  const regionFilteredProvinces = useMemo(() => {
    if (selectedRegion === 'all') return DRC_PROVINCES_ATLAS;
    return DRC_PROVINCES_ATLAS.filter((p) => p.macroRegion === selectedRegion);
  }, [selectedRegion]);

  const filteredProvinces = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return regionFilteredProvinces;
    return regionFilteredProvinces.filter((p) => {
      const hay = [
        p.name,
        p.capital,
        p.macroRegion,
        ...p.territories,
        ...p.peoples,
        ...p.languages.map((l) => `${l.name} ${l.family} ${l.sampleGreeting} ${l.sampleGlossFr}`),
        p.cultures.kingdomsAndGovernance,
        p.cultures.artsAndMasks,
        p.cultures.musicAndDances,
        p.cultures.socialAndRites,
        p.cultures.gastronomy,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [regionFilteredProvinces, query]);

  const activeProvince: DrcProvinceAtlasEntry | null = useMemo(() => {
    if (filteredProvinces.length === 0) return null;
    return (
      filteredProvinces.find((p) => p.id === selectedProvinceId) ??
      filteredProvinces[0]
    );
  }, [filteredProvinces, selectedProvinceId]);

  const activeIndex = activeProvince
    ? filteredProvinces.findIndex((p) => p.id === activeProvince.id)
    : -1;

  const handlePlayGreeting = (
    audioKey: string,
    text: string,
    langIdentifier: string
  ) => {
    if (!canUseSpeechSynthesis()) return;
    if (speakingKey === audioKey || loadingAudioKey === audioKey) {
      stopLessonAudio();
      setSpeakingKey(null);
      setLoadingAudioKey(null);
      return;
    }

    setSpeakingKey(null);
    setLoadingAudioKey(audioKey);
    speakLessonAudio(
      text,
      langIdentifier,
      () => {
        setSpeakingKey(null);
        setLoadingAudioKey(null);
      },
      () => {
        setLoadingAudioKey(null);
        setSpeakingKey(audioKey);
      }
    );
  };

  const renderProvinceDetail = (province: DrcProvinceAtlasEntry) => (
    <article
      key={province.id}
      className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-7"
    >
      {/* En-tête de la province */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#E6E2D8]">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#A83B24]">
            <span>{province.macroRegion}</span>
            <span aria-hidden="true" className="text-[#5C574D]">
              ·
            </span>
            <span className="text-[#5C574D]">Chef-lieu : {province.capital}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1916]">
            {province.name}
          </h2>
          <div className="flex items-start gap-2 text-xs sm:text-sm text-[#5C574D]">
            <MapPin className="w-4 h-4 text-[#A83B24] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#1A1916]">Territoires & villes :</strong>{' '}
              {province.territories.join(', ')}
            </span>
          </div>
        </div>

        {query.trim().length === 0 && !showAllMatching && filteredProvinces.length > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                const prevIdx =
                  (activeIndex - 1 + filteredProvinces.length) %
                  filteredProvinces.length;
                setSelectedProvinceId(filteredProvinces[prevIdx].id);
              }}
              aria-label="Province précédente"
              className="min-h-[42px] px-3 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-xs font-semibold text-[#1A1916] inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Précédente</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const nextIdx = (activeIndex + 1) % filteredProvinces.length;
                setSelectedProvinceId(filteredProvinces[nextIdx].id);
              }}
              aria-label="Province suivante"
              className="min-h-[42px] px-3 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-xs font-semibold text-[#1A1916] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Suivante</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Peuples et communautés */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-[#A83B24] shrink-0" />
          <h3 className="font-display text-lg font-bold text-[#1A1916]">
            Peuples & communautés ({province.peoples.length})
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {province.peoples.map((people) => (
            <span
              key={`${province.id}-${people}`}
              className="px-3 py-1.5 rounded-xl bg-[#FAECE9]/70 border border-[#E6E2D8] text-xs sm:text-sm font-medium text-[#1A1916]"
            >
              {people}
            </span>
          ))}
        </div>
      </section>

      {/* Langues & parlers */}
      <section className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Languages className="w-4 h-4 text-[#B86B00] shrink-0" />
            <h3 className="font-display text-lg font-bold text-[#1A1916]">
              Langues & parlers de la province ({province.languages.length})
            </h3>
          </div>
          <span className="text-xs text-[#5C574D]">
            Prononciation native masculine sur chaque langue
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {province.languages.map((lang) => {
            const audioKey = `${province.id}::${lang.name}`;
            const isSpeaking = speakingKey === audioKey;
            const isLoading = loadingAudioKey === audioKey;
            const ttsTargetLang = lang.dictId ?? lang.name.split(/[/(]/)[0].trim();

            return (
              <div
                key={audioKey}
                className="rounded-2xl bg-[#FAFAF7] border border-[#E6E2D8] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-[#1A1916]">
                      {lang.name}
                    </h4>
                    <span className="text-[11px] font-semibold text-[#9A5800] whitespace-nowrap">
                      {lang.family}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[#1A1916]">
                    « {lang.sampleGreeting} »
                  </p>
                  <p className="text-xs text-[#5C574D]">
                    Sens : {lang.sampleGlossFr}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {canUseSpeechSynthesis() && (
                    <button
                      type="button"
                      onClick={() =>
                        handlePlayGreeting(audioKey, lang.sampleGreeting, ttsTargetLang)
                      }
                      className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                        isSpeaking
                          ? 'bg-[#1A1916] border-[#1A1916] text-white'
                          : 'bg-[#FFFFFF] hover:bg-[#F3F0E8] border-[#E6E2D8] text-[#1A1916]'
                      }`}
                    >
                      {isLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#9A5800]" />
                      ) : isSpeaking ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-[#9A5800]" />
                      )}
                      <span>
                        {isLoading ? 'Préparation…' : isSpeaking ? 'Arrêter' : 'Écouter'}
                      </span>
                    </button>
                  )}

                  {lang.dictId && (
                    <button
                      type="button"
                      onClick={() => onOpenDictionary(lang.dictId)}
                      className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FBF2E3] hover:bg-[#F3E4CB] border border-[#E6E2D8] text-xs font-semibold text-[#9A5800] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <BookA className="w-3.5 h-3.5" />
                      <span>Dictionnaire</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cultures & traditions (5 piliers) */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#A83B24] shrink-0" />
          <h3 className="font-display text-lg font-bold text-[#1A1916]">
            Cultures & traditions appliquées
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#A83B24]">
              Royaumes, chefferies & gouvernance
            </p>
            <p className="text-sm text-[#1A1916] leading-relaxed">
              {province.cultures.kingdomsAndGovernance}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#A83B24]">
              Arts, masques & savoir-faire
            </p>
            <p className="text-sm text-[#1A1916] leading-relaxed">
              {province.cultures.artsAndMasks}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#A83B24]">
              Musiques, danses & épopées
            </p>
            <p className="text-sm text-[#1A1916] leading-relaxed">
              {province.cultures.musicAndDances}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#A83B24]">
              Institutions sociales & rites
            </p>
            <p className="text-sm text-[#1A1916] leading-relaxed">
              {province.cultures.socialAndRites}
            </p>
          </div>

          <div className="md:col-span-2 rounded-2xl bg-[#F3F0E8]/65 border border-[#E6E2D8] p-4 space-y-1">
            <p className="text-xs font-semibold text-[#A83B24]">
              Gastronomie & arts de la table
            </p>
            <p className="text-sm text-[#1A1916] leading-relaxed">
              {province.cultures.gastronomy}
            </p>
          </div>
        </div>
      </section>
    </article>
  );

  return (
    <div className="space-y-8 pt-2">
      {/* Top navigation & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackToCourses}
            className="min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold text-[#5C574D] hover:text-[#1A1916] hover:bg-[#F3F0E8] inline-flex items-center gap-1.5 cursor-pointer -ml-3"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour aux cours</span>
          </button>

          <p className="text-xs font-semibold text-[#A83B24]">
            Section Culture & Langue · 26 provinces · {TOTAL_ATLAS_PEOPLES_COUNT}{' '}
            peuples · {TOTAL_ATLAS_LANGUAGES_COUNT} langues & parlers
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
            Atlas des 26 provinces de la RDC
          </h1>
          <p className="text-base text-[#5C574D] max-w-2xl">
            Explorez chaque province, ses territoires, tous les peuples qui y vivent,
            leurs langues parlées avec écoute vocale native, et l’ensemble des traditions
            culturelles, royaumes, arts et cuisines de la RDC.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenDictionary()}
            className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#B86B00] hover:opacity-95 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <BookA className="w-4 h-4 shrink-0" />
            <span>Dictionnaire (36 langues)</span>
          </button>

          <button
            type="button"
            onClick={onOpenConjugation}
            className="min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Conjugaison</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* Recherche & Filtres par grande région */}
      <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#5C574D] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher une province, un peuple (ex. Mbuti, Babembe, Bakuba), une langue (ex. Lokele, Mangbetu, Tshokwe) ou une tradition…"
              aria-label="Rechercher dans l’Atlas de la RDC"
              className="w-full min-h-[50px] pl-12 pr-10 py-3 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm sm:text-base text-[#1A1916] placeholder:text-[#5C574D]/75 focus:outline-2 focus:outline-[#A83B24]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Effacer la recherche"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#5C574D] hover:text-[#1A1916] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {query.trim().length === 0 && (
            <button
              type="button"
              onClick={() => setShowAllMatching((v) => !v)}
              className={`min-h-[50px] px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                showAllMatching
                  ? 'bg-[#A83B24] border-[#A83B24] text-white'
                  : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
              }`}
            >
              {showAllMatching
                ? 'Afficher 1 province à la fois'
                : `Tout lister (${filteredProvinces.length})`}
            </button>
          )}
        </div>

        {/* Onglets macro-régions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedRegion('all')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedRegion === 'all'
                ? 'bg-[#1A1916] text-white'
                : 'bg-[#F3F0E8] text-[#5C574D] hover:text-[#1A1916]'
            }`}
          >
            Toutes les régions (26)
          </button>
          {DRC_MACRO_REGIONS.map((reg) => {
            const count = DRC_PROVINCES_ATLAS.filter((p) => p.macroRegion === reg).length;
            return (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedRegion === reg
                    ? 'bg-[#A83B24] text-white'
                    : 'bg-[#F3F0E8] text-[#5C574D] hover:text-[#1A1916]'
                }`}
              >
                {reg} ({count})
              </button>
            );
          })}
        </div>

        {/* Sélecteur rapide des provinces */}
        {query.trim().length === 0 && !showAllMatching && filteredProvinces.length > 0 && (
          <div className="pt-3 border-t border-[#E6E2D8] space-y-2">
            <p className="text-xs font-semibold text-[#5C574D]">
              Sélectionner une province ({filteredProvinces.length}) :
            </p>
            <div className="flex flex-wrap gap-1.5">
              {filteredProvinces.map((prov) => {
                const isSelected = activeProvince?.id === prov.id;
                return (
                  <button
                    key={prov.id}
                    type="button"
                    onClick={() => setSelectedProvinceId(prov.id)}
                    className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#A83B24] text-white'
                        : 'bg-[#FAFAF7] border border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
                    }`}
                  >
                    {prov.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Résultats */}
      {filteredProvinces.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-8 text-center space-y-3">
          <p className="text-base font-semibold text-[#1A1916]">
            Aucune province, langue ou communauté ne correspond à « {query} ».
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedRegion('all');
            }}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#A83B24] text-white text-sm font-semibold cursor-pointer"
          >
            Réinitialiser la recherche
          </button>
        </div>
      ) : query.trim().length > 0 || showAllMatching ? (
        <div className="space-y-6">
          <p className="text-sm font-medium text-[#5C574D] px-1">
            {filteredProvinces.length}{' '}
            {filteredProvinces.length > 1
              ? 'provinces affichées'
              : 'province affichée'}
          </p>
          {filteredProvinces.map(renderProvinceDetail)}
        </div>
      ) : (
        activeProvince && renderProvinceDetail(activeProvince)
      )}
    </div>
  );
};
