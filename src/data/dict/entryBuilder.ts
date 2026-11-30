import {
  DictionaryCategory,
  DictionaryEntry,
  DictionaryLanguage,
} from '../../types/education';

export type SeedTuple = readonly [
  frenchWord: string,
  translation: string,
  exampleSentence: string,
  category: DictionaryCategory
];

const LANG_PREFIX: Record<DictionaryLanguage, string> = {
  swahili: 'sw',
  lingala: 'ln',
  kinyarwanda: 'rw',
  mashi: 'ms',
  kihavu: 'kh',
  kibembe: 'kb',
  kivira: 'kv',
  kifuliiru: 'kf',
  kinande: 'kn',
  kitembo: 'kt',
  kirega: 'kr',
  kihunde: 'hu',
  kinyanga: 'ny',
  kinyindu: 'ni',
  kikongo: 'kg',
  tshiluba: 'lu',
  kibemba: 'bm',
  kiluba: 'kl',
  kitetela: 'tt',
  kisongye: 'sg',
  tshokwe: 'ck',
  kilunda: 'ld',
  kitabwa: 'tb',
  lomongo: 'lm',
  kiyaka: 'ky',
  kipende: 'pd',
  kiteke: 'tk',
  lokele: 'lk',
  mangbetu: 'mg',
  lugbara: 'lg',
  lendu: 'lnu',
  pazande: 'pz',
  alur: 'al',
  ngbandi: 'ng',
  ngbaka: 'nb',
  anglais: 'en',
};

export function buildLanguageEntries(
  language: DictionaryLanguage,
  startNumber: number,
  rows: readonly SeedTuple[]
): DictionaryEntry[] {
  const prefix = LANG_PREFIX[language];
  return rows.map(([frenchWord, translation, exampleSentence, category], idx) => ({
    id: `dict-${prefix}-${startNumber + idx}`,
    frenchWord,
    language,
    translation,
    exampleSentence,
    category,
    status: 'valide',
    createdAt: `2026-10-12T08:${String(idx % 60).padStart(2, '0')}:00.000Z`,
  }));
}
