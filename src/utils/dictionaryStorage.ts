import {
  DICTIONARY_CATEGORIES,
  DICTIONARY_LANGUAGES,
  INITIAL_DICTIONARY_ENTRIES,
} from '../data/dictionaryData';
import {
  DictionaryCategory,
  DictionaryEntry,
  DictionaryLanguage,
  DictionaryStatus,
} from '../types/education';

const DICT_STORAGE_KEY = 'elikia_dictionary_v1';

export function getDictionaryEntries(): DictionaryEntry[] {
  try {
    const raw = localStorage.getItem(DICT_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(DICT_STORAGE_KEY, JSON.stringify(INITIAL_DICTIONARY_ENTRIES));
      return INITIAL_DICTIONARY_ENTRIES;
    }
    const stored = JSON.parse(raw) as DictionaryEntry[];
    // Synchronise automatiquement les nouveaux mots officiels ajoutés sans écraser les modifications locales
    const storedMap = new Map(stored.map((item) => [item.id, item]));
    let changed = false;
    if (storedMap.delete('dict-rw-101')) {
      changed = true;
    }
    for (const seed of INITIAL_DICTIONARY_ENTRIES) {
      const existing = storedMap.get(seed.id);
      if (!existing) {
        storedMap.set(seed.id, seed);
        changed = true;
      } else if (existing.status === 'valide' && seed.status === 'valide') {
        // Met à jour les fiches de base si le libellé ou les significations officielles se sont enrichis
        const seedMeaningsKey = JSON.stringify(seed.meanings ?? []);
        const existingMeaningsKey = JSON.stringify(existing.meanings ?? []);
        if (
          existing.frenchWord !== seed.frenchWord ||
          existing.translation !== seed.translation ||
          (seed.meanings && seedMeaningsKey !== existingMeaningsKey && !existing.sources?.length)
        ) {
          storedMap.set(seed.id, {
            ...seed,
            meanings: seed.meanings ?? existing.meanings,
            sources: existing.sources ?? seed.sources,
          });
          changed = true;
        }
      }
    }
    const merged = Array.from(storedMap.values());
    if (changed) {
      localStorage.setItem(DICT_STORAGE_KEY, JSON.stringify(merged));
    }
    return merged;
  } catch {
    return INITIAL_DICTIONARY_ENTRIES;
  }
}

function persistDictionary(entries: DictionaryEntry[]): void {
  try {
    localStorage.setItem(DICT_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // ignore storage errors
  }
}

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`´.,!?;:/\\()"-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeSearchCollapsed(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`´-]+/g, '')
    .replace(/[.,!?;:/\\()"]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }
  return matrix[a.length][b.length];
}

function scoreEntryMatch(
  entry: DictionaryEntry,
  queryNorm: string,
  queryCollapsed: string
): number {
  if (!queryNorm) return 1;

  const meaningsList = entry.meanings ?? [];
  const meaningsText = meaningsList.join(' ');
  const frHead = normalizeSearchText(entry.frenchWord);
  const frHeadCollapsed = normalizeSearchCollapsed(entry.frenchWord);
  const fr = normalizeSearchText(`${entry.frenchWord} ${meaningsText}`);
  const frCollapsed = normalizeSearchCollapsed(`${entry.frenchWord} ${meaningsText}`);
  const tr = normalizeSearchText(entry.translation);
  const trCollapsed = normalizeSearchCollapsed(entry.translation);
  const ex = normalizeSearchText(entry.exampleSentence);
  const langName = normalizeSearchText(LANGUAGE_LABEL_MAP[entry.language] || '');

  // Correspondance exacte prioritaire (y compris avec/sans apostrophe)
  if (
    frHead === queryNorm ||
    tr === queryNorm ||
    (queryCollapsed.length > 0 &&
      (frHeadCollapsed === queryCollapsed || trCollapsed === queryCollapsed))
  ) {
    return 100;
  }

  if (
    meaningsList.some((m) => {
      const mNorm = normalizeSearchText(m);
      const mCollapsed = normalizeSearchCollapsed(m);
      return mNorm === queryNorm || (queryCollapsed.length > 0 && mCollapsed === queryCollapsed);
    })
  ) {
    return 95;
  }

  const frWords = fr.split(' ');
  const trWords = tr.split(' ');
  const frCollapsedWords = frCollapsed.split(' ');
  const trCollapsedWords = trCollapsed.split(' ');
  if (
    frWords.includes(queryNorm) ||
    trWords.includes(queryNorm) ||
    (queryCollapsed.length > 0 &&
      (frCollapsedWords.includes(queryCollapsed) || trCollapsedWords.includes(queryCollapsed)))
  ) {
    return 90;
  }

  if (
    fr.startsWith(queryNorm) ||
    tr.startsWith(queryNorm) ||
    (queryCollapsed.length > 0 &&
      (frCollapsed.startsWith(queryCollapsed) || trCollapsed.startsWith(queryCollapsed)))
  ) {
    return 80;
  }
  if (fr.includes(queryNorm) || tr.includes(queryNorm)) return 70;

  // Recherche multi-mots : tous les tokens importants présents
  const queryTokens = queryNorm.split(' ').filter((t) => t.length >= 2);
  if (queryTokens.length > 1) {
    const combined = `${fr} ${tr} ${ex}`;
    if (queryTokens.every((t) => combined.includes(t))) return 60;
  }

  if (ex.includes(queryNorm) || langName === queryNorm) return 45;

  // Tolérance aux fautes de frappe (distance de Levenshtein <= 1 ou 2)
  if (queryNorm.length >= 4) {
    const candidateWords = [...frWords, ...trWords].filter((w) => w.length >= 3);
    const maxDist = queryNorm.length >= 6 ? 2 : 1;
    for (const word of candidateWords) {
      if (Math.abs(word.length - queryNorm.length) <= maxDist) {
        const dist = levenshtein(word, queryNorm);
        if (dist <= maxDist) {
          return 30 - dist * 5;
        }
      }
    }
  }

  return 0;
}

export interface SearchResultBundle {
  matches: DictionaryEntry[];
  crossFilterMatches: DictionaryEntry[];
  hasExactMatch: boolean;
}

export function searchValidatedWithFallback(params: {
  query: string;
  language: DictionaryLanguage | 'all';
  category: DictionaryCategory | 'all';
}): SearchResultBundle {
  const allValidated = getDictionaryEntries().filter((e) => e.status === 'valide');
  const q = normalizeSearchText(params.query);
  const qCollapsed = normalizeSearchCollapsed(params.query);

  const scoredAll = allValidated
    .map((entry) => ({ entry, score: scoreEntryMatch(entry, q, qCollapsed) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const filteredScored = scoredAll.filter(({ entry }) => {
    if (params.language !== 'all' && entry.language !== params.language) {
      return false;
    }
    if (params.category !== 'all' && entry.category !== params.category) {
      return false;
    }
    return true;
  });

  const matches = filteredScored.map((item) => item.entry);
  const hasExactMatch =
    q.length === 0 || filteredScored.some((item) => item.score >= 90);

  // Si aucun résultat avec le filtre actif mais la recherche existe dans d'autres langues/catégories
  let crossFilterMatches: DictionaryEntry[] = [];
  if (
    matches.length === 0 &&
    q.length > 0 &&
    (params.language !== 'all' || params.category !== 'all')
  ) {
    crossFilterMatches = scoredAll.map((item) => item.entry).slice(0, 8);
  }

  return { matches, crossFilterMatches, hasExactMatch };
}

export function searchValidatedEntries(params: {
  query: string;
  language: DictionaryLanguage | 'all';
  category: DictionaryCategory | 'all';
}): DictionaryEntry[] {
  return searchValidatedWithFallback(params).matches;
}

export function getWordOfTheDay(): DictionaryEntry | null {
  const validated = getDictionaryEntries().filter((e) => e.status === 'valide');
  if (validated.length === 0) return null;
  const now = new Date();
  const dayIndex =
    now.getFullYear() * 366 + (now.getMonth() + 1) * 31 + now.getDate();
  return validated[dayIndex % validated.length] ?? validated[0];
}

export function proposeDictionaryWord(input: {
  frenchWord: string;
  language: DictionaryLanguage;
  translation: string;
  exampleSentence: string;
  category: DictionaryCategory;
  proposedBy?: string;
}): DictionaryEntry[] {
  const entries = getDictionaryEntries();
  const newEntry: DictionaryEntry = {
    id: `dict_${Date.now()}`,
    frenchWord: input.frenchWord.trim(),
    language: input.language,
    translation: input.translation.trim(),
    exampleSentence: input.exampleSentence.trim(),
    category: input.category,
    status: 'en_attente',
    proposedBy: input.proposedBy?.trim() || 'Apprenant',
    createdAt: new Date().toISOString(),
  };
  const next = [newEntry, ...entries];
  persistDictionary(next);
  return next;
}

export function getEntryMeanings(entry: DictionaryEntry): string[] {
  if (entry.meanings && entry.meanings.length > 0) {
    return entry.meanings;
  }
  const split = entry.frenchWord
    .split(/\s*\/\s*|\s*;\s*/)
    .map((part) => part.trim())
    .filter(Boolean);
  return split.length > 0 ? split : [entry.frenchWord];
}

export interface SaveDiscoveredResult {
  added: DictionaryEntry[];
  updated: DictionaryEntry[];
}

export function saveDiscoveredDictionaryEntries(
  discovered: Array<{
    frenchWord: string;
    meanings?: string[];
    sources?: Array<{ title: string; uri: string }>;
    language: DictionaryLanguage;
    translation: string;
    exampleSentence: string;
    category: DictionaryCategory;
  }>
): SaveDiscoveredResult {
  const entries = [...getDictionaryEntries()];
  const byKey = new Map<string, number>();
  entries.forEach((e, index) => {
    const key = `${e.language}::${normalizeSearchText(e.translation)}`;
    if (!byKey.has(key)) byKey.set(key, index);
  });

  const added: DictionaryEntry[] = [];
  const updated: DictionaryEntry[] = [];
  const baseTime = Date.now();

  discovered.forEach((item, idx) => {
    const fr = item.frenchWord.trim();
    const tr = item.translation.trim();
    const ex = item.exampleSentence.trim();
    const meanings = (item.meanings ?? [])
      .map((m) => m.trim())
      .filter(Boolean);
    const sources = (item.sources ?? []).filter(
      (s) => s.title?.trim() && s.uri?.trim()
    );
    if (!fr || !tr || !ex) return;

    const langTrKey = `${item.language}::${normalizeSearchText(tr)}`;
    const existingIdx = byKey.get(langTrKey);

    if (existingIdx !== undefined) {
      const existing = entries[existingIdx];
      const existingMeaningsCount = getEntryMeanings(existing).length;
      if (
        (meanings.length > existingMeaningsCount || !existing.meanings?.length) &&
        meanings.length > 0
      ) {
        const enriched: DictionaryEntry = {
          ...existing,
          frenchWord: existing.frenchWord || fr,
          meanings,
          sources: sources.length > 0 ? sources : existing.sources,
          exampleSentence: existing.exampleSentence || ex,
        };
        entries[existingIdx] = enriched;
        updated.push(enriched);
      }
      return;
    }

    const newEntry: DictionaryEntry = {
      id: `dict_auto_${baseTime}_${idx}`,
      frenchWord: fr,
      meanings: meanings.length > 0 ? meanings : [fr],
      sources: sources.length > 0 ? sources : undefined,
      language: item.language,
      translation: tr,
      exampleSentence: ex,
      category: item.category,
      status: 'valide',
      proposedBy: 'Découverte automatique',
      createdAt: new Date().toISOString(),
    };
    byKey.set(langTrKey, -1);
    added.push(newEntry);
  });

  if (added.length > 0 || updated.length > 0) {
    const next = [...added, ...entries];
    persistDictionary(next);
  }
  return { added, updated };
}

export function adminSaveDictionaryWord(input: {
  id?: string;
  frenchWord: string;
  language: DictionaryLanguage;
  translation: string;
  exampleSentence: string;
  category: DictionaryCategory;
  status: DictionaryStatus;
}): DictionaryEntry[] {
  const entries = getDictionaryEntries();
  if (input.id) {
    const next = entries.map((e) =>
      e.id === input.id
        ? {
            ...e,
            frenchWord: input.frenchWord.trim(),
            language: input.language,
            translation: input.translation.trim(),
            exampleSentence: input.exampleSentence.trim(),
            category: input.category,
            status: input.status,
          }
        : e
    );
    persistDictionary(next);
    return next;
  }

  const newEntry: DictionaryEntry = {
    id: `dict_${Date.now()}`,
    frenchWord: input.frenchWord.trim(),
    language: input.language,
    translation: input.translation.trim(),
    exampleSentence: input.exampleSentence.trim(),
    category: input.category,
    status: input.status,
    createdAt: new Date().toISOString(),
  };
  const next = [newEntry, ...entries];
  persistDictionary(next);
  return next;
}

export function setDictionaryStatus(
  entryId: string,
  status: DictionaryStatus
): DictionaryEntry[] {
  const entries = getDictionaryEntries();
  const next = entries.map((e) => (e.id === entryId ? { ...e, status } : e));
  persistDictionary(next);
  return next;
}

export function deleteDictionaryEntry(entryId: string): DictionaryEntry[] {
  const next = getDictionaryEntries().filter((e) => e.id !== entryId);
  persistDictionary(next);
  return next;
}

export const LANGUAGE_LABEL_MAP: Record<DictionaryLanguage, string> = Object.fromEntries(
  DICTIONARY_LANGUAGES.map((l) => [l.id, l.label])
) as Record<DictionaryLanguage, string>;

export const CATEGORY_LABEL_MAP: Record<DictionaryCategory, string> = Object.fromEntries(
  DICTIONARY_CATEGORIES.map((c) => [c.id, c.label])
) as Record<DictionaryCategory, string>;
