import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { DICTIONARY_CATEGORIES, DICTIONARY_LANGUAGES } from '../data/dictionaryData';
import {
  DictionaryCategory,
  DictionaryEntry,
  DictionaryLanguage,
  DictionaryStatus,
} from '../types/education';
import {
  adminSaveDictionaryWord,
  CATEGORY_LABEL_MAP,
  deleteDictionaryEntry,
  getDictionaryEntries,
  LANGUAGE_LABEL_MAP,
  normalizeSearchText,
  setDictionaryStatus,
} from '../utils/dictionaryStorage';

interface AdminDictionaryPanelProps {
  onDictionaryChanged: () => void;
}

export const AdminDictionaryPanel: React.FC<AdminDictionaryPanelProps> = ({
  onDictionaryChanged,
}) => {
  const [entries, setEntries] = useState<DictionaryEntry[]>(() =>
    getDictionaryEntries()
  );
  const [statusFilter, setStatusFilter] = useState<DictionaryStatus | 'all'>('all');
  const [query, setQuery] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [frenchWord, setFrenchWord] = useState('');
  const [language, setLanguage] = useState<DictionaryLanguage>('swahili');
  const [translation, setTranslation] = useState('');
  const [category, setCategory] = useState<DictionaryCategory>('quotidien');
  const [exampleSentence, setExampleSentence] = useState('');
  const [status, setStatus] = useState<DictionaryStatus>('valide');

  const validatedCount = entries.filter((e) => e.status === 'valide').length;
  const pendingCount = entries.filter((e) => e.status === 'en_attente').length;

  const filtered = useMemo(() => {
    const q = normalizeSearchText(query);
    return entries.filter((entry) => {
      if (statusFilter !== 'all' && entry.status !== statusFilter) return false;
      if (!q) return true;
      const hay = normalizeSearchText(
        `${entry.frenchWord} ${entry.translation} ${entry.exampleSentence} ${LANGUAGE_LABEL_MAP[entry.language]}`
      );
      return hay.includes(q);
    });
  }, [entries, statusFilter, query]);

  const resetForm = () => {
    setEditingId(null);
    setFrenchWord('');
    setLanguage('swahili');
    setTranslation('');
    setCategory('quotidien');
    setExampleSentence('');
    setStatus('valide');
  };

  const openCreate = () => {
    resetForm();
    setShowForm(true);
  };

  const openEdit = (entry: DictionaryEntry) => {
    setEditingId(entry.id);
    setFrenchWord(entry.frenchWord);
    setLanguage(entry.language);
    setTranslation(entry.translation);
    setCategory(entry.category);
    setExampleSentence(entry.exampleSentence);
    setStatus(entry.status);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!frenchWord.trim() || !translation.trim() || !exampleSentence.trim()) {
      return;
    }
    const next = adminSaveDictionaryWord({
      id: editingId ?? undefined,
      frenchWord,
      language,
      translation,
      exampleSentence,
      category,
      status,
    });
    setEntries(next);
    onDictionaryChanged();
    setShowForm(false);
    resetForm();
  };

  const handleValidate = (id: string) => {
    const next = setDictionaryStatus(id, 'valide');
    setEntries(next);
    onDictionaryChanged();
  };

  const handleDelete = (id: string) => {
    const next = deleteDictionaryEntry(id);
    setEntries(next);
    onDictionaryChanged();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="grid grid-cols-3 gap-3 sm:gap-4 flex-1 max-w-xl">
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4">
            <p className="text-xs text-[#5C574D]">Validés</p>
            <p className="font-mono-num text-2xl font-bold text-[#157A52]">
              {validatedCount}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4">
            <p className="text-xs text-[#5C574D]">En attente</p>
            <p className="font-mono-num text-2xl font-bold text-[#B86B00]">
              {pendingCount}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4">
            <p className="text-xs text-[#5C574D]">Langues</p>
            <p className="font-mono-num text-2xl font-bold text-[#1A1916]">
              {DICTIONARY_LANGUAGES.length}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Ajouter un mot</span>
        </button>
      </div>

      {showForm && (
        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6E2D8]">
            <h2 className="font-display text-xl font-bold text-[#1A1916]">
              {editingId ? 'Modifier le mot' : 'Nouveau mot du dictionnaire'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F3F0E8] text-sm font-semibold text-[#1A1916] cursor-pointer"
            >
              Annuler
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#5C574D]">
                  Mot en français
                </label>
                <input
                  type="text"
                  required
                  value={frenchWord}
                  onChange={(e) => setFrenchWord(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#5C574D]">
                  Traduction locale
                </label>
                <input
                  type="text"
                  required
                  value={translation}
                  onChange={(e) => setTranslation(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#5C574D]">
                  Langue
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as DictionaryLanguage)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm"
                >
                  {DICTIONARY_LANGUAGES.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#5C574D]">
                  Catégorie
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as DictionaryCategory)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm"
                >
                  {DICTIONARY_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#5C574D]">
                  Statut
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as DictionaryStatus)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm"
                >
                  <option value="valide">Validé (publié)</option>
                  <option value="en_attente">En attente</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#5C574D]">
                Phrase d’exemple
              </label>
              <input
                type="text"
                required
                value={exampleSentence}
                onChange={(e) => setExampleSentence(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] text-white text-sm font-semibold cursor-pointer"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3F0E8] w-fit">
          {(
            [
              ['all', 'Tous'],
              ['en_attente', 'En attente'],
              ['valide', 'Validés'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer ${
                statusFilter === key
                  ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrer les mots…"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E2D8] text-sm"
          />
        </div>
      </div>

      {/* Entries */}
      <div className="space-y-3">
        {filtered.map((entry) => (
          <article
            key={entry.id}
            className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574D]">
                {entry.status === 'valide' ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#157A52]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Validé</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#B86B00]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>En attente de validation</span>
                  </span>
                )}
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#1A1916]">
                  {LANGUAGE_LABEL_MAP[entry.language]}
                </span>
                <span aria-hidden="true">·</span>
                <span>{CATEGORY_LABEL_MAP[entry.category]}</span>
                {entry.proposedBy && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Proposé par {entry.proposedBy}</span>
                  </>
                )}
              </div>

              <p className="font-display text-lg font-bold text-[#1A1916]">
                {entry.translation}{' '}
                <span className="font-sans text-sm font-medium text-[#5C574D]">
                  — {entry.frenchWord}
                </span>
              </p>
              <p className="text-xs sm:text-sm text-[#5C574D]">
                « {entry.exampleSentence} »
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {entry.status === 'en_attente' && (
                <button
                  type="button"
                  onClick={() => handleValidate(entry.id)}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#157A52] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Valider</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => openEdit(entry)}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-xs font-semibold text-[#1A1916] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" />
                <span>Modifier</span>
              </button>

              <button
                type="button"
                onClick={() => handleDelete(entry.id)}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#FAECE9] border border-[#E6E2D8] text-xs font-semibold text-[#A83B24] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Supprimer</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
