import {
  ConjugationLanguage,
  VerbConjugationResult,
} from '../types/education';
import { conjugateEnglishVerb } from '../utils/englishConjugator';
import {
  conjugateFrenchVerb,
  normalizeFrenchVerbInput,
} from '../utils/frenchConjugator';
import {
  conjugateLocalLanguageVerb,
  getCuratedVerbsForLocalLanguage,
  LocalVerbLanguage,
} from '../utils/localLanguageConjugator';

export type VerbGroupFilter =
  | 'all'
  | 'auxiliaire'
  | 'groupe1'
  | 'groupe2'
  | 'groupe3'
  | 'pronominal'
  | 'impersonnel';

export interface CuratedVerbItem {
  infinitive: string;
  language: ConjugationLanguage;
  group: Exclude<VerbGroupFilter, 'all'>;
  hint: string;
  translationFr?: string;
}

export const FRENCH_CURATED_VERBS: CuratedVerbItem[] = [
  // Auxiliaires
  { infinitive: 'être', language: 'fr', group: 'auxiliaire', hint: 'Auxiliaire d’état et des temps composés' },
  { infinitive: 'avoir', language: 'fr', group: 'auxiliaire', hint: 'Auxiliaire principal de possession' },

  // 1er groupe (-er) & particularités orthographiques
  { infinitive: 'parler', language: 'fr', group: 'groupe1', hint: 'Modèle régulier du 1er groupe' },
  { infinitive: 'aimer', language: 'fr', group: 'groupe1', hint: 'Élision « j’aime »' },
  { infinitive: 'étudier', language: 'fr', group: 'groupe1', hint: 'Verbe en -ier (nous étudiions)' },
  { infinitive: 'travailler', language: 'fr', group: 'groupe1', hint: '1er groupe courant' },
  { infinitive: 'commencer', language: 'fr', group: 'groupe1', hint: 'Verbe en -cer (nous commençons)' },
  { infinitive: 'manger', language: 'fr', group: 'groupe1', hint: 'Verbe en -ger (nous mangeons)' },
  { infinitive: 'protéger', language: 'fr', group: 'groupe1', hint: 'é → è + ge (je protège, nous protégions)' },
  { infinitive: 'acheter', language: 'fr', group: 'groupe1', hint: 'e → è (j’achète)' },
  { infinitive: 'appeler', language: 'fr', group: 'groupe1', hint: 'Doublement du l (j’appelle)' },
  { infinitive: 'jeter', language: 'fr', group: 'groupe1', hint: 'Doublement du t (je jette)' },
  { infinitive: 'espérer', language: 'fr', group: 'groupe1', hint: 'é → è au présent, é au futur' },
  { infinitive: 'nettoyer', language: 'fr', group: 'groupe1', hint: 'Verbe en -oyer (je nettoie)' },
  { infinitive: 'payer', language: 'fr', group: 'groupe1', hint: 'Verbe en -ayer (je paie / je paye)' },
  { infinitive: 'envoyer', language: 'fr', group: 'groupe1', hint: 'Futur irrégulier : j’enverrai' },
  { infinitive: 'arriver', language: 'fr', group: 'groupe1', hint: 'Auxiliaire « être » aux temps composés' },
  { infinitive: 'entrer', language: 'fr', group: 'groupe1', hint: 'Auxiliaire « être »' },
  { infinitive: 'rester', language: 'fr', group: 'groupe1', hint: 'Auxiliaire « être »' },
  { infinitive: 'tomber', language: 'fr', group: 'groupe1', hint: 'Auxiliaire « être »' },

  // 2e groupe (-ir -> -issons)
  { infinitive: 'finir', language: 'fr', group: 'groupe2', hint: 'Modèle du 2e groupe (-issons)' },
  { infinitive: 'choisir', language: 'fr', group: 'groupe2', hint: '2e groupe courant' },
  { infinitive: 'réussir', language: 'fr', group: 'groupe2', hint: '2e groupe courant' },
  { infinitive: 'agir', language: 'fr', group: 'groupe2', hint: '2e groupe' },
  { infinitive: 'réfléchir', language: 'fr', group: 'groupe2', hint: '2e groupe' },
  { infinitive: 'grandir', language: 'fr', group: 'groupe2', hint: '2e groupe' },
  { infinitive: 'guérir', language: 'fr', group: 'groupe2', hint: '2e groupe' },
  { infinitive: 'obéir', language: 'fr', group: 'groupe2', hint: '2e groupe' },
  { infinitive: 'bâtir', language: 'fr', group: 'groupe2', hint: '2e groupe' },
  { infinitive: 'haïr', language: 'fr', group: 'groupe2', hint: '2e groupe avec particularité du tréma' },

  // 3e groupe (irréguliers essentiels)
  { infinitive: 'aller', language: 'fr', group: 'groupe3', hint: 'Seul verbe en -er du 3e groupe' },
  { infinitive: 'faire', language: 'fr', group: 'groupe3', hint: 'Vous faites · je ferai' },
  { infinitive: 'dire', language: 'fr', group: 'groupe3', hint: 'Vous dites · j’ai dit' },
  { infinitive: 'pouvoir', language: 'fr', group: 'groupe3', hint: 'Je peux / puis · je pourrai' },
  { infinitive: 'vouloir', language: 'fr', group: 'groupe3', hint: 'Je veux · veuillez' },
  { infinitive: 'devoir', language: 'fr', group: 'groupe3', hint: 'Je dois · dû / due' },
  { infinitive: 'savoir', language: 'fr', group: 'groupe3', hint: 'Je sais · sache · je saurai' },
  { infinitive: 'voir', language: 'fr', group: 'groupe3', hint: 'Je vois · je verrai' },
  { infinitive: 'venir', language: 'fr', group: 'groupe3', hint: 'Auxiliaire être · je viendrai' },
  { infinitive: 'tenir', language: 'fr', group: 'groupe3', hint: 'Je tiens · je tiendrai' },
  { infinitive: 'prendre', language: 'fr', group: 'groupe3', hint: 'Je prends · nous prenons · pris' },
  { infinitive: 'comprendre', language: 'fr', group: 'groupe3', hint: 'Modèle prendre' },
  { infinitive: 'apprendre', language: 'fr', group: 'groupe3', hint: 'Modèle prendre' },
  { infinitive: 'mettre', language: 'fr', group: 'groupe3', hint: 'Je mets · j’ai mis' },
  { infinitive: 'partir', language: 'fr', group: 'groupe3', hint: 'Auxiliaire être · je pars' },
  { infinitive: 'sortir', language: 'fr', group: 'groupe3', hint: 'Auxiliaire être · je sors' },
  { infinitive: 'dormir', language: 'fr', group: 'groupe3', hint: 'Je dors · nous dormons' },
  { infinitive: 'ouvrir', language: 'fr', group: 'groupe3', hint: 'J’ouvre · j’ai ouvert' },
  { infinitive: 'recevoir', language: 'fr', group: 'groupe3', hint: 'Je reçois · j’ai reçu' },
  { infinitive: 'lire', language: 'fr', group: 'groupe3', hint: 'Je lis · j’ai lu' },
  { infinitive: 'écrire', language: 'fr', group: 'groupe3', hint: 'J’écris · nous écrivons · écrit' },
  { infinitive: 'conduire', language: 'fr', group: 'groupe3', hint: 'Modèle -uire · conduit' },
  { infinitive: 'boire', language: 'fr', group: 'groupe3', hint: 'Je bois · nous buvons · bu' },
  { infinitive: 'croire', language: 'fr', group: 'groupe3', hint: 'Je crois · j’ai cru' },
  { infinitive: 'connaître', language: 'fr', group: 'groupe3', hint: 'Il connaît · connu' },
  { infinitive: 'naître', language: 'fr', group: 'groupe3', hint: 'Auxiliaire être · né' },
  { infinitive: 'mourir', language: 'fr', group: 'groupe3', hint: 'Auxiliaire être · je mourrai · mort' },
  { infinitive: 'courir', language: 'fr', group: 'groupe3', hint: 'Je courrai · couru' },
  { infinitive: 'vivre', language: 'fr', group: 'groupe3', hint: 'Je vis · j’ai vécu' },
  { infinitive: 'suivre', language: 'fr', group: 'groupe3', hint: 'Je suis · j’ai suivi' },
  { infinitive: 'rendre', language: 'fr', group: 'groupe3', hint: 'Modèle -endre · rendu' },
  { infinitive: 'craindre', language: 'fr', group: 'groupe3', hint: 'Modèle -indre (nous craignons)' },
  { infinitive: 'résoudre', language: 'fr', group: 'groupe3', hint: 'Je résous · résolu' },
  { infinitive: 'valoir', language: 'fr', group: 'groupe3', hint: 'Je vaux · je vaudrai' },

  // Pronominaux
  { infinitive: 'se lever', language: 'fr', group: 'pronominal', hint: 'Pronominal avec e → è' },
  { infinitive: 's’appeler', language: 'fr', group: 'pronominal', hint: 'Pronominal avec doublement du l' },
  { infinitive: 'se souvenir', language: 'fr', group: 'pronominal', hint: 'Pronominal sur le modèle venir' },
  { infinitive: 's’asseoir', language: 'fr', group: 'pronominal', hint: 'Je m’assieds · je me suis assis' },
  { infinitive: 'se laver', language: 'fr', group: 'pronominal', hint: 'Pronominal régulier du 1er groupe' },

  // Impersonnels
  { infinitive: 'falloir', language: 'fr', group: 'impersonnel', hint: 'Impersonnel (il faut · il a fallu)' },
  { infinitive: 'pleuvoir', language: 'fr', group: 'impersonnel', hint: 'Impersonnel (il pleut · il pleuvra)' },
];

export const ENGLISH_CURATED_VERBS: CuratedVerbItem[] = [
  { infinitive: 'be', language: 'en', group: 'auxiliaire', hint: 'être (am / is / are · was / were · been)', translationFr: 'être' },
  { infinitive: 'have', language: 'en', group: 'auxiliaire', hint: 'avoir (have / has · had)', translationFr: 'avoir' },
  { infinitive: 'do', language: 'en', group: 'auxiliaire', hint: 'faire / auxiliaire (do / does · did · done)', translationFr: 'faire' },
  { infinitive: 'go', language: 'en', group: 'groupe3', hint: 'aller (went · gone)', translationFr: 'aller' },
  { infinitive: 'speak', language: 'en', group: 'groupe3', hint: 'parler (spoke · spoken)', translationFr: 'parler' },
  { infinitive: 'write', language: 'en', group: 'groupe3', hint: 'écrire (wrote · written)', translationFr: 'écrire' },
  { infinitive: 'read', language: 'en', group: 'groupe3', hint: 'lire (read · read)', translationFr: 'lire' },
  { infinitive: 'learn', language: 'en', group: 'groupe1', hint: 'apprendre (learnt / learned)', translationFr: 'apprendre' },
  { infinitive: 'work', language: 'en', group: 'groupe1', hint: 'travailler (worked)', translationFr: 'travailler' },
  { infinitive: 'study', language: 'en', group: 'groupe1', hint: 'étudier (studied)', translationFr: 'étudier' },
  { infinitive: 'make', language: 'en', group: 'groupe3', hint: 'faire / fabriquer (made · made)', translationFr: 'fabriquer' },
  { infinitive: 'take', language: 'en', group: 'groupe3', hint: 'prendre (took · taken)', translationFr: 'prendre' },
  { infinitive: 'know', language: 'en', group: 'groupe3', hint: 'savoir / connaître (knew · known)', translationFr: 'savoir' },
  { infinitive: 'think', language: 'en', group: 'groupe3', hint: 'penser (thought · thought)', translationFr: 'penser' },
  { infinitive: 'give', language: 'en', group: 'groupe3', hint: 'donner (gave · given)', translationFr: 'donner' },
  { infinitive: 'come', language: 'en', group: 'groupe3', hint: 'venir (came · come)', translationFr: 'venir' },
  { infinitive: 'see', language: 'en', group: 'groupe3', hint: 'voir (saw · seen)', translationFr: 'voir' },
  { infinitive: 'buy', language: 'en', group: 'groupe3', hint: 'acheter (bought · bought)', translationFr: 'acheter' },
  { infinitive: 'eat', language: 'en', group: 'groupe3', hint: 'manger (ate · eaten)', translationFr: 'manger' },
  { infinitive: 'drink', language: 'en', group: 'groupe3', hint: 'boire (drank · drunk)', translationFr: 'boire' },
];

export function getCuratedVerbsForLanguage(
  language: ConjugationLanguage
): CuratedVerbItem[] {
  if (language === 'fr') return FRENCH_CURATED_VERBS;
  if (language === 'en') return ENGLISH_CURATED_VERBS;

  const localList = getCuratedVerbsForLocalLanguage(language as LocalVerbLanguage);
  return localList.map((item, idx) => ({
    infinitive: item.infinitive,
    language,
    group: idx < 2 ? 'auxiliaire' : 'groupe1',
    hint: item.hint,
    translationFr: item.translationFr,
  }));
}

const CUSTOM_VERBS_STORAGE_KEY = 'elikia_custom_verbs_v1';

export function getSavedCustomVerbs(): Record<string, VerbConjugationResult> {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(CUSTOM_VERBS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, VerbConjugationResult>;
  } catch {
    return {};
  }
}

export function saveCustomVerbConjugation(result: VerbConjugationResult): void {
  try {
    if (typeof localStorage === 'undefined') return;
    const existing = getSavedCustomVerbs();
    const key = `${result.language}::${result.infinitive.toLowerCase()}`;
    existing[key] = result;
    localStorage.setItem(CUSTOM_VERBS_STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // ignore storage quota errors
  }
}

export function resolveVerbLocally(
  rawQuery: string,
  language: ConjugationLanguage
): VerbConjugationResult | null {
  const cleaned =
    language === 'fr'
      ? normalizeFrenchVerbInput(rawQuery)
      : language === 'en'
      ? rawQuery.trim().toLowerCase().replace(/^to\s+/, '')
      : rawQuery.trim().toLowerCase();

  if (!cleaned) return null;

  const saved = getSavedCustomVerbs();
  const savedKey =
    language === 'fr'
      ? `fr::${cleaned}`
      : language === 'en'
      ? `en::to ${cleaned}`
      : `${language}::${cleaned}`;
  if (saved[savedKey]) {
    return saved[savedKey];
  }

  if (language === 'fr') return conjugateFrenchVerb(cleaned);
  if (language === 'en') return conjugateEnglishVerb(cleaned);
  return conjugateLocalLanguageVerb(cleaned, language as LocalVerbLanguage);
}

export interface ConjugationQuizItem {
  id: string;
  moodName: string;
  tenseName: string;
  pronoun: string;
  prompt: string;
  expectedForm: string;
  options: string[];
  explanation: string;
}

export function buildConjugationQuiz(
  verbData: VerbConjugationResult,
  selectedMoodId: string | 'all'
): ConjugationQuizItem[] {
  const candidateMoods =
    selectedMoodId === 'all'
      ? verbData.moods
      : verbData.moods.filter((m) => m.id === selectedMoodId);

  const pool: Array<{
    moodName: string;
    tenseName: string;
    usageRule: string;
    pronoun: string;
    form: string;
    fullText: string;
    allFormsInTense: string[];
  }> = [];

  for (const mood of candidateMoods) {
    for (const tense of mood.tenses) {
      const validForms = tense.forms.filter(
        (f) => f.form && f.form !== '—' && !f.pronoun.toLowerCase().includes('note')
      );
      if (validForms.length === 0) continue;
      const allFormsInTense = validForms.map((f) => f.fullText);
      for (const f of validForms) {
        pool.push({
          moodName: mood.name,
          tenseName: tense.name,
          usageRule: tense.usageRule,
          pronoun: f.pronoun,
          form: f.form,
          fullText: f.fullText,
          allFormsInTense,
        });
      }
    }
  }

  if (pool.length === 0) return [];

  const allVerbFullForms = Array.from(
    new Set(
      verbData.moods.flatMap((m) =>
        m.tenses.flatMap((t) =>
          t.forms
            .filter((f) => f.form !== '—' && !f.pronoun.toLowerCase().includes('note'))
            .map((f) => f.fullText)
        )
      )
    )
  );

  const selected = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);

  return selected.map((item, idx) => {
    const samePronounDiffTense = verbData.moods
      .flatMap((m) => m.tenses)
      .flatMap((t) => t.forms)
      .filter(
        (f) =>
          f.pronoun === item.pronoun &&
          f.fullText !== item.fullText &&
          f.form !== '—'
      )
      .map((f) => f.fullText);

    const distractorCandidates = Array.from(
      new Set([
        ...samePronounDiffTense,
        ...item.allFormsInTense.filter((x) => x !== item.fullText),
        ...allVerbFullForms.filter((x) => x !== item.fullText),
      ])
    )
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    const options = [item.fullText, ...distractorCandidates].sort(
      () => Math.random() - 0.5
    );

    return {
      id: `vq-${idx}-${item.tenseName}-${item.pronoun}`,
      moodName: item.moodName,
      tenseName: item.tenseName,
      pronoun: item.pronoun,
      prompt:
        item.pronoun === 'Forme' || item.pronoun === 'Form'
          ? `Quelle est la forme correcte de « ${verbData.infinitive} » au ${item.moodName} — ${item.tenseName} ?`
          : `Conjuguez « ${verbData.infinitive} » au ${item.moodName} (${item.tenseName}) pour « ${item.pronoun} » :`,
      expectedForm: item.fullText,
      options,
      explanation: `${item.moodName} · ${item.tenseName} : « ${item.fullText} ». Emploi : ${item.usageRule}`,
    };
  });
}
