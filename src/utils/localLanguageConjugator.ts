import {
  ConjugatedForm,
  ConjugatedMood,
  ConjugatedTense,
  ConjugationLanguage,
  VerbConjugationResult,
} from '../types/education';
import {
  conjugateExtendedRegionalVerb,
  getCuratedVerbsForExtendedLanguage,
  isExtendedRegionalLanguage,
} from './regionalVerbsExtended';

export type LocalVerbLanguage = Exclude<ConjugationLanguage, 'fr' | 'en'>;

export interface LocalVerbSummary {
  infinitive: string;
  translationFr: string;
  hint: string;
}

const SWAHILI_PRONOUNS = [
  'mimi (je)',
  'wewe (tu)',
  'yeye (il / elle)',
  'sisi (nous)',
  'ninyi (vous)',
  'wao (ils / elles)',
];

const LINGALA_PRONOUNS = [
  'ngai (je)',
  'yo (tu)',
  'ye (il / elle)',
  'biso (nous)',
  'bino (vous)',
  'bango (ils / elles)',
];

const KINYARWANDA_PRONOUNS = [
  'njyewe (je)',
  'wowe (tu)',
  'we (il / elle)',
  'twebwe (nous)',
  'mwebwe (vous)',
  'bo (ils / elles)',
];

const MASHI_PRONOUNS = [
  'nie (je)',
  'we (tu)',
  'ye (il / elle)',
  'rhwe (nous)',
  'mwe (vous)',
  'bo (ils / elles)',
];

const KIHAVU_PRONOUNS = [
  'nie (je)',
  'we (tu)',
  'ye (il / elle)',
  'twe (nous)',
  'mwe (vous)',
  'bo (ils / elles)',
];

const KIKONGO_PRONOUNS = [
  'mono (je)',
  'nge (tu)',
  'yandi (il / elle)',
  'beto (nous)',
  'beno (vous)',
  'bau (ils / elles)',
];

const TSHILUBA_PRONOUNS = [
  'meme (je)',
  'wewe (tu)',
  'yeye (il / elle)',
  'tuetu (nous)',
  'nuenu (vous)',
  'bobo (ils / elles)',
];

function makeForms(pronouns: string[], forms: string[]): ConjugatedForm[] {
  return pronouns.map((pronoun, idx) => ({
    pronoun,
    form: forms[idx] ?? '',
    fullText: forms[idx] ?? '',
  }));
}

// ============================================================================
// 1. KISWAHILI (Moteur complet + verbes irréguliers/monosyllabiques)
// ============================================================================

interface SwahiliLexiconEntry {
  infinitive: string;
  fr: string;
  monosyllabic?: boolean;
  foreignVowelEnd?: boolean;
  imperativeSg?: string;
  imperativePl?: string;
  special?: 'kuwa' | 'kuwa na' | 'kwenda';
}

const SWAHILI_LEXICON: SwahiliLexiconEntry[] = [
  { infinitive: 'kuwa', fr: 'être', monosyllabic: true, special: 'kuwa', imperativeSg: 'uwe', imperativePl: 'muwe' },
  { infinitive: 'kuwa na', fr: 'avoir', monosyllabic: true, special: 'kuwa na', imperativeSg: 'uwe na', imperativePl: 'muwe na' },
  { infinitive: 'kusema', fr: 'parler / dire' },
  { infinitive: 'kufanya', fr: 'faire / travailler' },
  { infinitive: 'kupenda', fr: 'aimer' },
  { infinitive: 'kwenda', fr: 'aller', special: 'kwenda', imperativeSg: 'nenda', imperativePl: 'nendeni' },
  { infinitive: 'kuja', fr: 'venir', monosyllabic: true, imperativeSg: 'njoo', imperativePl: 'njooni' },
  { infinitive: 'kula', fr: 'manger', monosyllabic: true },
  { infinitive: 'kunywa', fr: 'boire', monosyllabic: true },
  { infinitive: 'kujua', fr: 'savoir / connaître' },
  { infinitive: 'kutaka', fr: 'vouloir / désirer' },
  { infinitive: 'kuona', fr: 'voir' },
  { infinitive: 'kusoma', fr: 'lire / étudier' },
  { infinitive: 'kuandika', fr: 'écrire' },
  { infinitive: 'kununua', fr: 'acheter' },
  { infinitive: 'kulipa', fr: 'payer' },
  { infinitive: 'kusaidia', fr: 'aider' },
  { infinitive: 'kufundisha', fr: 'enseigner' },
  { infinitive: 'kuishi', fr: 'vivre / habiter', foreignVowelEnd: true },
  { infinitive: 'kurudi', fr: 'revenir / retourner', foreignVowelEnd: true },
  { infinitive: 'kujibu', fr: 'répondre', foreignVowelEnd: true },
  { infinitive: 'kushukuru', fr: 'remercier', foreignVowelEnd: true },
  { infinitive: 'kulala', fr: 'dormir' },
  { infinitive: 'kuamka', fr: 'se réveiller' },
  { infinitive: 'kufika', fr: 'arriver' },
  { infinitive: 'kuelewa', fr: 'comprendre' },
  { infinitive: 'kutoa', fr: 'donner / offrir' },
];

export function conjugateSwahiliVerb(raw: string): VerbConjugationResult | null {
  const clean = raw.trim().toLowerCase();
  const byFr = SWAHILI_LEXICON.find(
    (v) =>
      v.infinitive === clean ||
      v.fr
        .split('/')
        .map((x) => x.trim().toLowerCase())
        .includes(clean)
  );

  const inf = byFr ? byFr.infinitive : clean;
  if (!inf.startsWith('ku') && !inf.startsWith('kw')) return null;

  const entry: SwahiliLexiconEntry =
    byFr ?? {
      infinitive: inf,
      fr: 'verbe en kiswahili',
      foreignVowelEnd: /[eiu]$/.test(inf),
      monosyllabic: inf.length <= 5 && /^ku[^aeiou]{1,2}[aeiou]$/.test(inf),
    };

  const affSp = ['ni', 'u', 'a', 'tu', 'm', 'wa'];
  const negSp = ['si', 'hu', 'ha', 'hatu', 'ham', 'hawa'];

  const isKuwa = entry.special === 'kuwa';
  const isKuwaNa = entry.special === 'kuwa na';
  const isKwenda = entry.special === 'kwenda';

  const baseWithoutSuffix = isKuwaNa
    ? 'wa na'
    : entry.infinitive.startsWith('kw')
    ? entry.infinitive.slice(1)
    : entry.infinitive.slice(2); // e.g. 'sema', 'la', 'amini'

  const stemForTam = entry.monosyllabic
    ? entry.infinitive // keeps ku- e.g. kuwa, kula, kuja
    : isKwenda
    ? 'kwenda'
    : baseWithoutSuffix;

  const bareStem = isKuwaNa
    ? 'wa'
    : isKwenda
    ? 'enda'
    : baseWithoutSuffix;

  const negPresStem = isKuwaNa
    ? 'na'
    : entry.foreignVowelEnd || !bareStem.endsWith('a')
    ? bareStem
    : `${bareStem.slice(0, -1)}i`;

  const subjStem = isKuwaNa
    ? 'we na'
    : entry.foreignVowelEnd || !bareStem.endsWith('a')
    ? bareStem
    : `${bareStem.slice(0, -1)}e`;

  const presForms = isKuwa
    ? ['ni', 'ni', 'ni', 'ni', 'ni', 'ni']
    : isKuwaNa
    ? ['nina', 'una', 'ana', 'tuna', 'mna', 'wana']
    : affSp.map((sp) => `${sp}na${stemForTam}`);

  const habForms = isKuwa
    ? affSp.map(() => 'huwa')
    : isKuwaNa
    ? affSp.map(() => 'huwa na')
    : affSp.map(() => `hu${bareStem}`);

  const perfForms = isKuwa
    ? affSp.map((sp) => `${sp}mekuwa`)
    : isKuwaNa
    ? affSp.map((sp) => `${sp}mekuwa na`)
    : affSp.map((sp) => `${sp}me${stemForTam}`);

  const pastForms = isKuwa
    ? affSp.map((sp) => `${sp}likuwa`)
    : isKuwaNa
    ? affSp.map((sp) => `${sp}likuwa na`)
    : affSp.map((sp) => `${sp}li${stemForTam}`);

  const futForms = isKuwa
    ? affSp.map((sp) => `${sp}takuwa`)
    : isKuwaNa
    ? affSp.map((sp) => `${sp}takuwa na`)
    : affSp.map((sp) => `${sp}ta${stemForTam}`);

  const negPresForms = isKuwa
    ? ['si', 'si', 'si', 'si', 'si', 'si']
    : isKuwaNa
    ? ['sina', 'huna', 'hana', 'hatuna', 'hamna', 'hawana']
    : negSp.map((sp) => `${sp}${negPresStem}`);

  const negPastForms = isKuwa
    ? negSp.map((sp) => `${sp}kuwa`)
    : isKuwaNa
    ? negSp.map((sp) => `${sp}kuwa na`)
    : negSp.map((sp) => `${sp}ku${bareStem}`);

  const negFutForms = isKuwa
    ? negSp.map((sp) => `${sp}takuwa`)
    : isKuwaNa
    ? negSp.map((sp) => `${sp}takuwa na`)
    : negSp.map((sp) => `${sp}ta${stemForTam}`);

  const subjAffForms = affSp.map((sp) => `${sp}${subjStem}`);
  const subjNegForms = affSp.map((sp) => `${sp}si${subjStem}`);

  const condPresForms = affSp.map((sp) => `${sp}nge${stemForTam}`);
  const condPastForms = affSp.map((sp) => `${sp}ngali${stemForTam}`);
  const condNegForms = affSp.map((sp) => `${sp}singe${stemForTam}`);

  const impSg =
    entry.imperativeSg ??
    (entry.monosyllabic ? entry.infinitive : bareStem);
  const impPl =
    entry.imperativePl ??
    (entry.monosyllabic
      ? `${entry.infinitive.slice(0, -1)}eni`
      : entry.foreignVowelEnd || !bareStem.endsWith('a')
      ? `${bareStem}ni`
      : `${bareStem.slice(0, -1)}eni`);

  const negInf = isKuwaNa
    ? 'kutokuwa na'
    : `kuto${entry.monosyllabic || isKwenda ? stemForTam : bareStem}`;

  const moods: ConjugatedMood[] = [
    {
      id: 'indicatif',
      name: 'Indicatif (Hali ya kuonyesha)',
      description: 'Temps réels en kiswahili : préfixe sujet + marque temporelle (-na-, -me-, -li-, -ta-) + radical.',
      tenses: [
        {
          id: 'sw-pres',
          name: 'Présent actuel (-na-)',
          category: 'simple',
          usageRule: 'Action en train de se dérouler maintenant.',
          example: `Sasa, ${presForms[0]} vizuri.`,
          forms: makeForms(SWAHILI_PRONOUNS, presForms),
        },
        {
          id: 'sw-hab',
          name: 'Présent habituel (hu-)',
          category: 'simple',
          usageRule: 'Habitude ou vérité générale (marque invariable hu-).',
          example: `Kila siku, yeye ${habForms[2]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, habForms),
        },
        {
          id: 'sw-perf',
          name: 'Passé récent / Parfait (-me-)',
          category: 'compose',
          usageRule: 'Action déjà accomplie dont le résultat est visible au présent.',
          example: `Tayari, ${perfForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, perfForms),
        },
        {
          id: 'sw-past',
          name: 'Passé simple (-li-)',
          category: 'simple',
          usageRule: 'Action achevée dans le passé (hier, autrefois).',
          example: `Jana, ${pastForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, pastForms),
        },
        {
          id: 'sw-fut',
          name: 'Futur (-ta-)',
          category: 'simple',
          usageRule: 'Action à venir (demain, plus tard).',
          example: `Kesho, ${futForms[3]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, futForms),
        },
        {
          id: 'sw-neg-pres',
          name: 'Présent négatif (si- / ha-... -i)',
          category: 'simple',
          usageRule: 'Négation au présent : préfixes négatifs (si-, hu-, ha-…) et finale en -i pour les verbes bantous en -a.',
          example: `Hapana, ${negPresForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, negPresForms),
        },
        {
          id: 'sw-neg-past',
          name: 'Passé négatif (-ku-)',
          category: 'simple',
          usageRule: 'Négation au passé avec la marque -ku-.',
          example: `Jana, ${negPastForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, negPastForms),
        },
        {
          id: 'sw-neg-fut',
          name: 'Futur négatif (-ta-)',
          category: 'simple',
          usageRule: 'Négation au futur.',
          example: `Kesho, ${negFutForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, negFutForms),
        },
      ],
    },
    {
      id: 'subjonctif',
      name: 'Subjonctif (Hali ya kuomba / kutaka)',
      description: 'Exprime la demande polie, le souhait, le but (« afin que… »). La terminaison -a devient -e.',
      tenses: [
        {
          id: 'sw-subj-aff',
          name: 'Subjonctif affirmatif (-e)',
          category: 'simple',
          usageRule: 'Sans marque temporelle, avec finale en -e pour les verbes bantous en -a.',
          example: `Ni muhimu ${subjAffForms[3]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, subjAffForms),
        },
        {
          id: 'sw-subj-neg',
          name: 'Subjonctif négatif (-si-... -e)',
          category: 'simple',
          usageRule: 'Insère -si- entre le préfixe sujet et le radical.',
          example: `Tafadhali, ${subjNegForms[1]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, subjNegForms),
        },
      ],
    },
    {
      id: 'conditionnel',
      name: 'Conditionnel (Hali ya sharti)',
      description: 'Exprime l’hypothèse ou le regret avec les infixes -nge- (présent) et -ngali- (passé).',
      tenses: [
        {
          id: 'sw-cond-pres',
          name: 'Conditionnel présent (-nge-)',
          category: 'simple',
          usageRule: 'Hypothèse réalisable ou souhait (« si… je ferais »).',
          example: `Kama ningepata nafasi, ${condPresForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, condPresForms),
        },
        {
          id: 'sw-cond-past',
          name: 'Conditionnel passé (-ngali-)',
          category: 'compose',
          usageRule: 'Hypothèse non réalisée dans le passé (« j’aurais fait »).',
          example: `Kama ningalijua, ${condPastForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, condPastForms),
        },
        {
          id: 'sw-cond-neg',
          name: 'Conditionnel négatif (-singe-)',
          category: 'simple',
          usageRule: 'Négation au conditionnel présent.',
          example: `Bila wewe, ${condNegForms[0]}.`,
          forms: makeForms(SWAHILI_PRONOUNS, condNegForms),
        },
      ],
    },
    {
      id: 'imperatif',
      name: 'Impératif (Hali ya amri)',
      description: 'Donner un ordre, un encouragement ou formuler une défense.',
      tenses: [
        {
          id: 'sw-imp-aff',
          name: 'Impératif affirmatif',
          category: 'simple',
          usageRule: 'Singulier sans ku-, pluriel avec finale -eni / -ni.',
          example: `${impSg}! / ${impPl}!`,
          forms: [
            { pronoun: 'wewe (tu)', form: impSg, fullText: impSg },
            { pronoun: 'ninyi (vous)', form: impPl, fullText: impPl },
          ],
        },
        {
          id: 'sw-imp-neg',
          name: 'Impératif négatif (subjonctif négatif)',
          category: 'simple',
          usageRule: 'Se forme avec u-si- (tu) et m-si- (vous) + radical en -e.',
          example: `${subjNegForms[1]}! / ${subjNegForms[4]}!`,
          forms: [
            { pronoun: 'wewe (tu)', form: subjNegForms[1], fullText: subjNegForms[1] },
            { pronoun: 'ninyi (vous)', form: subjNegForms[4], fullText: subjNegForms[4] },
          ],
        },
      ],
    },
    {
      id: 'infinitif',
      name: 'Infinitif & Participe',
      description: 'Forme nominale du verbe en ku- / kw- et gérondif en kwa + infinitif.',
      tenses: [
        {
          id: 'sw-inf-aff',
          name: 'Infinitif affirmatif (ku-)',
          category: 'simple',
          usageRule: 'Le préfixe ku- (ou kw-) sert aussi à nommer l’action (« le fait de… »).',
          example: `Ninapenda ${entry.infinitive}.`,
          forms: [{ pronoun: 'Forme', form: entry.infinitive, fullText: entry.infinitive }],
        },
        {
          id: 'sw-inf-neg',
          name: 'Infinitif négatif (kuto-)',
          category: 'simple',
          usageRule: 'Exprime le fait de ne pas faire l’action.',
          example: `Ni vibaya ${negInf}.`,
          forms: [{ pronoun: 'Forme', form: negInf, fullText: negInf }],
        },
        {
          id: 'sw-gerund',
          name: 'Gérondif / Manière (kwa + ku-)',
          category: 'compose',
          usageRule: 'Exprime la manière ou le moyen (« en faisant… »).',
          example: `Utajifunza kwa ${entry.infinitive}.`,
          forms: [
            {
              pronoun: 'Forme',
              form: `kwa ${entry.infinitive}`,
              fullText: `kwa ${entry.infinitive}`,
            },
          ],
        },
      ],
    },
  ];

  const notes = [
    'En kiswahili, le verbe se construit dans l’ordre : Préfixe sujet + Temps/Aspect + Radical.',
  ];
  if (entry.monosyllabic) {
    notes.push('Verbe monosyllabique : conserve le préfixe « ku- » dans les temps -na-, -li-, -me-, -ta-, -nge-.');
  }
  if (entry.foreignVowelEnd) {
    notes.push('Verbe terminé par -i/-e/-u : garde sa voyelle finale au négatif présent et au subjonctif.');
  }

  return {
    infinitive: entry.infinitive,
    language: 'swahili',
    groupLabel: 'Kiswahili · Verbe agglutinant',
    translationFr: entry.fr,
    notes,
    moods,
    source: 'local',
  };
}

// ============================================================================
// 2. LINGALA
// ============================================================================

interface LingalaLexiconEntry {
  infinitive: string;
  fr: string;
  presImmediate?: string[]; // si différent de sp + stem + i
  impSg?: string;
}

const LINGALA_LEXICON: LingalaLexiconEntry[] = [
  { infinitive: 'kozala', fr: 'être' },
  { infinitive: 'kozala na', fr: 'avoir' },
  { infinitive: 'koloba', fr: 'parler / dire' },
  { infinitive: 'kosala', fr: 'faire / travailler' },
  {
    infinitive: 'kokende',
    fr: 'aller / partir',
    presImmediate: ['nakei', 'okei', 'akei', 'tokei', 'bokei', 'bakei'],
    impSg: 'kende',
  },
  {
    infinitive: 'koya',
    fr: 'venir',
    presImmediate: ['nayei', 'oyei', 'ayei', 'toyei', 'boyei', 'bayei'],
    impSg: 'yaka',
  },
  {
    infinitive: 'kolia',
    fr: 'manger',
    presImmediate: ['nalei', 'olei', 'alei', 'tolei', 'bolei', 'balei'],
    impSg: 'lia',
  },
  { infinitive: 'komela', fr: 'boire' },
  { infinitive: 'koyeba', fr: 'savoir / connaître' },
  { infinitive: 'kolinga', fr: 'aimer / vouloir' },
  { infinitive: 'kokoka', fr: 'pouvoir' },
  { infinitive: 'komona', fr: 'voir' },
  { infinitive: 'kosomba', fr: 'acheter' },
  { infinitive: 'koyekola', fr: 'étudier / apprendre' },
  { infinitive: 'kokoma', fr: 'écrire / arriver' },
  { infinitive: 'kotanga', fr: 'lire / compter' },
  { infinitive: 'kopesa', fr: 'donner' },
  { infinitive: 'kozwa', fr: 'prendre / obtenir' },
  { infinitive: 'kofanda', fr: 'habiter / s’asseoir' },
  { infinitive: 'kotambola', fr: 'marcher / voyager' },
  { infinitive: 'kolala', fr: 'dormir' },
  { infinitive: 'koyoka', fr: 'entendre / écouter' },
  { infinitive: 'kosunga', fr: 'aider / soutenir' },
];

export function conjugateLingalaVerb(raw: string): VerbConjugationResult | null {
  const clean = raw.trim().toLowerCase();
  const byFr = LINGALA_LEXICON.find(
    (v) =>
      v.infinitive === clean ||
      v.fr
        .split('/')
        .map((x) => x.trim().toLowerCase())
        .includes(clean)
  );

  const inf = byFr ? byFr.infinitive : clean;
  if (!inf.startsWith('ko') || inf.length < 4) return null;

  const entry: LingalaLexiconEntry = byFr ?? {
    infinitive: inf,
    fr: 'verbe en lingala',
  };

  const sp = ['na', 'o', 'a', 'to', 'bo', 'ba'];
  const isKozalaNa = entry.infinitive === 'kozala na';
  const bare = isKozalaNa ? 'zal' : entry.infinitive.slice(2); // e.g. lob, sal, zal
  const stemRoot = bare.endsWith('a') || bare.endsWith('e') ? bare.slice(0, -1) : bare;

  const presImm = entry.presImmediate
    ? entry.presImmediate
    : isKozalaNa
    ? sp.map((p) => `${p}zali na`)
    : sp.map((p) => `${p}${stemRoot}i`);

  const presProg = sp.map((p) => `${p}zali ${entry.infinitive}`);
  const presHab = isKozalaNa
    ? sp.map((p) => `${p}zalaka na`)
    : sp.map((p) => `${p}${stemRoot}aka`);
  const pastFar = isKozalaNa
    ? sp.map((p) => `${p}zalaki na`)
    : sp.map((p) => `${p}${stemRoot}aki`);
  const fut = sp.map((p) => `${p}${entry.infinitive}`);

  const negPres = presImm.map((f) => `${f} te`);
  const negPast = pastFar.map((f) => `${f} te`);
  const negFut = fut.map((f) => `${f} te`);

  const subjForms = isKozalaNa
    ? sp.map((p) => `${p}zala na`)
    : sp.map((p) => `${p}${bare}`);
  const subjNeg = subjForms.map((f) => `${f} te`);

  const condPres = fut.map((f) => `mbele ${f}`);
  const condPast = pastFar.map((f) => `mbele ${f}`);

  const impSg = entry.impSg ?? (isKozalaNa ? 'zala na' : bare);
  const impPl = isKozalaNa ? 'bozala na' : `bo${bare}`;

  const moods: ConjugatedMood[] = [
    {
      id: 'indicatif',
      name: 'Indicatif (Mode ya bosolo)',
      description: 'En lingala, le préfixe sujet (na-, o-, a-, to-, bo-, ba-) s’unit au radical et aux suffixes d’aspect (-i, -aka, -aki, ko-).',
      tenses: [
        {
          id: 'ln-pres-imm',
          name: 'Présent immédiat / Accompli (-i)',
          category: 'simple',
          usageRule: 'Action actuelle ou tout juste réalisée.',
          example: `Lelo, ${presImm[0]} malamu.`,
          forms: makeForms(LINGALA_PRONOUNS, presImm),
        },
        {
          id: 'ln-pres-prog',
          name: 'Présent en cours (-zali ko-)',
          category: 'compose',
          usageRule: 'Action en train de se dérouler en ce moment (équivalent de « être en train de »).',
          example: `Sikoyo, ${presProg[0]}.`,
          forms: makeForms(LINGALA_PRONOUNS, presProg),
        },
        {
          id: 'ln-pres-hab',
          name: 'Présent habituel (-aka)',
          category: 'simple',
          usageRule: 'Action répétée ou habitude régulière.',
          example: `Mikolo nyonso, ${presHab[3]}.`,
          forms: makeForms(LINGALA_PRONOUNS, presHab),
        },
        {
          id: 'ln-past',
          name: 'Passé (-aki)',
          category: 'simple',
          usageRule: 'Action passée achevée (hier ou autrefois).',
          example: `Lobi, ${pastFar[0]}.`,
          forms: makeForms(LINGALA_PRONOUNS, pastFar),
        },
        {
          id: 'ln-fut',
          name: 'Futur (ko-)',
          category: 'simple',
          usageRule: 'Action à venir : préfixe sujet + ko- + radical.',
          example: `Lobi oyo ekoya, ${fut[3]}.`,
          forms: makeForms(LINGALA_PRONOUNS, fut),
        },
        {
          id: 'ln-neg-pres',
          name: 'Présent négatif (… te)',
          category: 'simple',
          usageRule: 'Négation formée en ajoutant « te » en fin de proposition.',
          example: `Te, ${negPres[0]}.`,
          forms: makeForms(LINGALA_PRONOUNS, negPres),
        },
        {
          id: 'ln-neg-past',
          name: 'Passé négatif (… te)',
          category: 'simple',
          usageRule: 'Négation au passé avec -aki + te.',
          example: `Lobi, ${negPast[0]}.`,
          forms: makeForms(LINGALA_PRONOUNS, negPast),
        },
        {
          id: 'ln-neg-fut',
          name: 'Futur négatif (… te)',
          category: 'simple',
          usageRule: 'Négation au futur avec ko- + te.',
          example: `Lobi, ${negFut[0]}.`,
          forms: makeForms(LINGALA_PRONOUNS, negFut),
        },
      ],
    },
    {
      id: 'subjonctif',
      name: 'Subjonctif (Bosengi / Bolingi)',
      description: 'Exprime le souhait, la proposition ou la nécessité (« Il faut que… » = Esengeli…).',
      tenses: [
        {
          id: 'ln-subj-aff',
          name: 'Subjonctif présent',
          category: 'simple',
          usageRule: 'Préfixe sujet + radical terminé par la voyelle d’origine (-a/-e), sans marque -i ni -ko-.',
          example: `Esengeli ${subjForms[2]}.`,
          forms: makeForms(LINGALA_PRONOUNS, subjForms),
        },
        {
          id: 'ln-subj-neg',
          name: 'Subjonctif négatif',
          category: 'simple',
          usageRule: 'Exprime ce qu’il faut éviter de faire.',
          example: `Esengeli ${subjNeg[1]}.`,
          forms: makeForms(LINGALA_PRONOUNS, subjNeg),
        },
      ],
    },
    {
      id: 'conditionnel',
      name: 'Conditionnel (Soki / Mbele)',
      description: 'Exprime l’hypothèse ou l’éventualité avec « soki » (si) et « mbele ».',
      tenses: [
        {
          id: 'ln-cond-pres',
          name: 'Conditionnel présent',
          category: 'compose',
          usageRule: 'Hypothèse présente ou future introduite par « mbele ».',
          example: `Soki nazalaki na ntango, ${condPres[0]}.`,
          forms: makeForms(LINGALA_PRONOUNS, condPres),
        },
        {
          id: 'ln-cond-past',
          name: 'Conditionnel passé',
          category: 'compose',
          usageRule: 'Hypothèse non réalisée dans le passé.',
          example: `Soki nayebaki, ${condPast[0]}.`,
          forms: makeForms(LINGALA_PRONOUNS, condPast),
        },
      ],
    },
    {
      id: 'imperatif',
      name: 'Impératif (Etinda)',
      description: 'Formuler un conseil, une invitation ou une interdiction.',
      tenses: [
        {
          id: 'ln-imp-aff',
          name: 'Impératif affirmatif',
          category: 'simple',
          usageRule: 'Singulier sans préfixe (yo), pluriel avec préfixe bo-.',
          example: `${impSg} malamu ! / ${impPl} malamu !`,
          forms: [
            { pronoun: 'yo (tu)', form: impSg, fullText: impSg },
            { pronoun: 'bino (vous)', form: impPl, fullText: impPl },
          ],
        },
        {
          id: 'ln-imp-neg',
          name: 'Impératif négatif',
          category: 'simple',
          usageRule: 'Infinitif ou forme plurielle suivie de « te ».',
          example: `${entry.infinitive} te ! / ${impPl} te !`,
          forms: [
            { pronoun: 'yo (tu)', form: `${entry.infinitive} te`, fullText: `${entry.infinitive} te` },
            { pronoun: 'bino (vous)', form: `${impPl} te`, fullText: `${impPl} te` },
          ],
        },
      ],
    },
    {
      id: 'infinitif',
      name: 'Infinitif & Participe',
      description: 'Forme nominale en ko- et expression de la manière (« na + infinitif »).',
      tenses: [
        {
          id: 'ln-inf-aff',
          name: 'Infinitif affirmatif',
          category: 'simple',
          usageRule: 'Toujours introduit par le préfixe « ko- ».',
          example: `Nalingi ${entry.infinitive}.`,
          forms: [{ pronoun: 'Forme', form: entry.infinitive, fullText: entry.infinitive }],
        },
        {
          id: 'ln-ger',
          name: 'Gérondif / Manière (na + ko-)',
          category: 'compose',
          usageRule: 'Exprime la manière ou l’action simultanée (« en faisant… »).',
          example: `Okomona litomba na ${entry.infinitive}.`,
          forms: [
            {
              pronoun: 'Forme',
              form: `na ${entry.infinitive}`,
              fullText: `na ${entry.infinitive}`,
            },
          ],
        },
      ],
    },
  ];

  return {
    infinitive: entry.infinitive,
    language: 'lingala',
    groupLabel: 'Lingala · Verbe en ko-',
    translationFr: entry.fr,
    notes: [
      'En lingala, la négation se place en fin de phrase avec « te ».',
      'Le présent progressif (« être en train de ») utilise « kozala » + l’infinitif (ex. nazali kosala).',
    ],
    moods,
    source: 'local',
  };
}

// ============================================================================
// 3. KINYARWANDA (Tables morphophonologiques vérifiées + loi de Dahl)
// ============================================================================

interface KinyarwandaVerbSpec {
  infinitive: string;
  fr: string;
  presActuel: string[]; // nda-, ura-...
  presHab: string[]; // Ø
  passeRecent: string[]; // -a-...-ye (today/recent)
  passeAccompli: string[]; // -ra-...-ye (already/just)
  passeLointain: string[]; // -ara-...-ye
  futurSimple: string[]; // -za-
  negPres: string[]; // si-, ntu-, nta-...
  negPasse: string[];
  negFutur: string[];
  subjPres: string[];
  condPres: string[];
  impSg: string;
  impPl: string;
  negInf: string;
}

const KINYARWANDA_VERBS: KinyarwandaVerbSpec[] = [
  {
    infinitive: 'kuba',
    fr: 'être',
    presActuel: ['ndi', 'uri', 'ni', 'turi', 'muri', 'ni'],
    presHab: ['mba', 'uba', 'aba', 'tuba', 'muba', 'baba'],
    passeRecent: ['nabaye', 'wabaye', 'yabaye', 'twabaye', 'mwabaye', 'babaye'],
    passeAccompli: ['ndabaye', 'urabaye', 'arabaye', 'turabaye', 'murabaye', 'barabaye'],
    passeLointain: ['narabaye', 'warabaye', 'yarabaye', 'twarabaye', 'mwarabaye', 'barabaye'],
    futurSimple: ['nzaba', 'uzaba', 'azaba', 'tuzaba', 'muzaba', 'bazaba'],
    negPres: ['sindi', 'nturi', 'si', 'ntituri', 'ntimuri', 'si'],
    negPasse: ['sinabaye', 'ntiwabaye', 'ntiyabaye', 'ntitwabaye', 'ntimwabaye', 'ntibabaye'],
    negFutur: ['sinzaba', 'ntuzaba', 'ntazaba', 'ntituzaba', 'ntimuzaba', 'ntibazaba'],
    subjPres: ['mbe', 'ube', 'abe', 'tube', 'mube', 'babe'],
    condPres: ['naba', 'waba', 'yaba', 'twaba', 'mwaba', 'baba'],
    impSg: 'ba',
    impPl: 'mube',
    negInf: 'kutaba',
  },
  {
    infinitive: 'kugira',
    fr: 'avoir / faire',
    presActuel: ['mfite', 'ufite', 'afite', 'dufite', 'mufite', 'bafite'],
    presHab: ['ngira', 'ugira', 'agira', 'tugira', 'mugira', 'bagira'],
    passeRecent: ['nagize', 'wagize', 'yagize', 'twagize', 'mwagize', 'bagize'],
    passeAccompli: ['ndagize', 'uragize', 'aragize', 'turagize', 'muragize', 'baragize'],
    passeLointain: ['naragize', 'waragize', 'yaragize', 'twaragize', 'mwaragize', 'baragize'],
    futurSimple: ['nzagira', 'uzagira', 'azagira', 'tuzagira', 'muzagira', 'bazagira'],
    negPres: ['simfite', 'ntufite', 'ntafite', 'ntidufite', 'ntimufite', 'ntibafite'],
    negPasse: ['sinagize', 'ntiwagize', 'ntiyagize', 'ntitwagize', 'ntimwagize', 'ntibagize'],
    negFutur: ['sinzagira', 'ntuzagira', 'ntazagira', 'ntituzagira', 'ntimuzagira', 'ntibazagira'],
    subjPres: ['ngire', 'ugire', 'agire', 'tugire', 'mugire', 'bagire'],
    condPres: ['nagira', 'wagira', 'yagira', 'twagira', 'mwagira', 'bagira'],
    impSg: 'gira',
    impPl: 'mugire',
    negInf: 'kutagira',
  },
  {
    infinitive: 'kuvuga',
    fr: 'parler / dire',
    presActuel: ['ndavuga', 'uravuga', 'aravuga', 'turavuga', 'muravuga', 'baravuga'],
    presHab: ['mvuga', 'uvuga', 'avuga', 'tuvuga', 'muvuga', 'bavuga'],
    passeRecent: ['navuze', 'wavuze', 'yavuze', 'twavuze', 'mwavuze', 'bavuze'],
    passeAccompli: ['ndavuze', 'uravuze', 'aravuze', 'turavuze', 'muravuze', 'baravuze'],
    passeLointain: ['naravuze', 'waravuze', 'yaravuze', 'twaravuze', 'mwaravuze', 'baravuze'],
    futurSimple: ['nzavuga', 'uzavuga', 'azavuga', 'tuzavuga', 'muzavuga', 'bazavuga'],
    negPres: ['simvuga', 'ntuvuga', 'ntavuga', 'ntituvuga', 'ntimuvuga', 'ntibavuga'],
    negPasse: ['sinavuze', 'ntiwavuze', 'ntiyavuze', 'ntitwavuze', 'ntimwavuze', 'ntibavuze'],
    negFutur: ['sinzavuga', 'ntuzavuga', 'ntazavuga', 'ntituzavuga', 'ntimuzavuga', 'ntibazavuga'],
    subjPres: ['mvuge', 'uvuge', 'avuge', 'tuvuge', 'muvuge', 'bavuge'],
    condPres: ['navuga', 'wavuga', 'yavuga', 'twavuga', 'mwavuga', 'bavuga'],
    impSg: 'vuga',
    impPl: 'muvuge',
    negInf: 'kutavuga',
  },
  {
    infinitive: 'gukora',
    fr: 'travailler / faire',
    presActuel: ['ndakora', 'urakora', 'arakora', 'turakora', 'murakora', 'barakora'],
    presHab: ['nkora', 'ukora', 'akora', 'dukora', 'mukora', 'bakora'],
    passeRecent: ['nakoze', 'wakoze', 'yakoze', 'twakoze', 'mwakoze', 'bakoze'],
    passeAccompli: ['ndakoze', 'urakoze', 'arakoze', 'turakoze', 'murakoze', 'barakoze'],
    passeLointain: ['narakoze', 'warakoze', 'yarakoze', 'twarakoze', 'mwarakoze', 'barakoze'],
    futurSimple: ['nzakora', 'uzakora', 'azakora', 'tuzakora', 'muzakora', 'bazakora'],
    negPres: ['sinkora', 'ntukora', 'ntakora', 'ntidukora', 'ntimukora', 'ntibakora'],
    negPasse: ['sinakoze', 'ntiwakoze', 'ntiyakoze', 'ntitwakoze', 'ntimwakoze', 'ntibakoze'],
    negFutur: ['sinzakora', 'ntuzakora', 'ntazakora', 'ntituzakora', 'ntimuzakora', 'ntibazakora'],
    subjPres: ['nkore', 'ukore', 'akore', 'dukore', 'mukore', 'bakore'],
    condPres: ['nakora', 'wakora', 'yakora', 'twakora', 'mwakora', 'bakora'],
    impSg: 'kora',
    impPl: 'mukore',
    negInf: 'kudakora',
  },
  {
    infinitive: 'kugenda',
    fr: 'aller / partir',
    presActuel: ['ndagenda', 'uragenda', 'aragenda', 'turagenda', 'muragenda', 'baragenda'],
    presHab: ['ngenda', 'ugenda', 'agenda', 'tugenda', 'mugenda', 'bagenda'],
    passeRecent: ['nagiye', 'wagiye', 'yagiye', 'twagiye', 'mwagiye', 'bagiye'],
    passeAccompli: ['ndagiye', 'uragiye', 'aragiye', 'turagiye', 'muragiye', 'baragiye'],
    passeLointain: ['naragiye', 'waragiye', 'yaragiye', 'twaragiye', 'mwaragiye', 'baragiye'],
    futurSimple: ['nzagenda', 'uzagenda', 'azagenda', 'tuzagenda', 'muzagenda', 'bazagenda'],
    negPres: ['singenda', 'ntugenda', 'ntagenda', 'ntitugenda', 'ntimugenda', 'ntibagenda'],
    negPasse: ['sinagiye', 'ntiwagiye', 'ntiyagiye', 'ntitwagiye', 'ntimwagiye', 'ntibagiye'],
    negFutur: ['sinzagenda', 'ntuzagenda', 'ntazagenda', 'ntituzagenda', 'ntimuzagenda', 'ntibagenda'],
    subjPres: ['ngende', 'ugende', 'agende', 'tugende', 'mugende', 'bagende'],
    condPres: ['nagenda', 'wagenda', 'yagenda', 'twagenda', 'mwagenda', 'bagenda'],
    impSg: 'genda',
    impPl: 'mugende',
    negInf: 'kutagenda',
  },
  {
    infinitive: 'kuza',
    fr: 'venir',
    presActuel: ['ndaza', 'uraza', 'araza', 'turaza', 'muraza', 'baraza'],
    presHab: ['nza', 'uza', 'aza', 'tuza', 'muza', 'baza'],
    passeRecent: ['naje', 'waje', 'yaje', 'twaje', 'mwaje', 'baje'],
    passeAccompli: ['ndaje', 'uraje', 'araje', 'turaje', 'muraje', 'baraje'],
    passeLointain: ['naraje', 'waraje', 'yaraje', 'twaraje', 'mwaraje', 'baraje'],
    futurSimple: ['nzaza', 'uzaza', 'azaza', 'tuzaza', 'muzaza', 'bazaza'],
    negPres: ['sinza', 'ntuza', 'ntaza', 'ntituza', 'ntimuza', 'ntibaza'],
    negPasse: ['sinaje', 'ntiwaje', 'ntiyaje', 'ntitwaje', 'ntimwaje', 'ntibaje'],
    negFutur: ['sinzaza', 'ntuzaza', 'ntazaza', 'ntituzaza', 'ntimuzaza', 'ntibazaza'],
    subjPres: ['nze', 'uze', 'aze', 'tuze', 'muze', 'baze'],
    condPres: ['naza', 'waza', 'yaza', 'twaza', 'mwaza', 'baza'],
    impSg: 'ngwino',
    impPl: 'nimuze',
    negInf: 'kutaza',
  },
  {
    infinitive: 'kurya',
    fr: 'manger',
    presActuel: ['ndarya', 'urarya', 'ararya', 'turarya', 'murarya', 'bararya'],
    presHab: ['ndya', 'urya', 'arya', 'turya', 'murya', 'barya'],
    passeRecent: ['nariye', 'wariye', 'yariye', 'twariye', 'mwariye', 'bariye'],
    passeAccompli: ['ndariye', 'urariye', 'arariye', 'turariye', 'murariye', 'barariye'],
    passeLointain: ['narariye', 'warariye', 'yarariye', 'twarariye', 'mwarariye', 'barariye'],
    futurSimple: ['nzarya', 'uzarya', 'azarya', 'tuzarya', 'muzarya', 'bazarya'],
    negPres: ['sindya', 'nturya', 'ntarya', 'ntiturya', 'ntimurya', 'ntibarya'],
    negPasse: ['sinariye', 'ntiwariye', 'ntiyariye', 'ntitwariye', 'ntimwariye', 'ntibariye'],
    negFutur: ['sinzarya', 'ntuzarya', 'ntazarya', 'ntituzarya', 'ntimuzarya', 'ntibazarya'],
    subjPres: ['ndye', 'urye', 'arye', 'turye', 'murye', 'barye'],
    condPres: ['narya', 'warya', 'yarya', 'twarya', 'mwarya', 'barya'],
    impSg: 'rya',
    impPl: 'murye',
    negInf: 'kutarya',
  },
  {
    infinitive: 'kunywa',
    fr: 'boire',
    presActuel: ['ndanywa', 'uranywa', 'aranywa', 'turanywa', 'muranywa', 'baranywa'],
    presHab: ['nywa', 'unywa', 'anywa', 'tunywa', 'munywa', 'banywa'],
    passeRecent: ['nanyoye', 'wanyoye', 'yanyoye', 'twanyoye', 'mwanyoye', 'banyoye'],
    passeAccompli: ['ndanyoye', 'uranyoye', 'aranyoye', 'turanyoye', 'muranyoye', 'baranyoye'],
    passeLointain: ['naranyoye', 'waranyoye', 'yaranyoye', 'twaranyoye', 'mwaranyoye', 'baranyoye'],
    futurSimple: ['nzanywa', 'uzanywa', 'azanywa', 'tuzanywa', 'muzanywa', 'bazanywa'],
    negPres: ['sinywa', 'ntunywa', 'ntanywa', 'ntitunywa', 'ntimunywa', 'ntibanywa'],
    negPasse: ['sinanyoye', 'ntiwanyoye', 'ntiyanyoye', 'ntitwanyoye', 'ntimwanyoye', 'ntibanyoye'],
    negFutur: ['sinzanywa', 'ntuzanywa', 'ntazanywa', 'ntituzanywa', 'ntimuzanywa', 'ntibazanywa'],
    subjPres: ['nywe', 'unywe', 'anywe', 'tunywe', 'munywe', 'banywe'],
    condPres: ['nanywa', 'wanywa', 'yanywa', 'twanywa', 'mwanywa', 'banywa'],
    impSg: 'nywa',
    impPl: 'munywe',
    negInf: 'kutanywa',
  },
  {
    infinitive: 'gukunda',
    fr: 'aimer',
    presActuel: ['ndakunda', 'urakunda', 'arakunda', 'turakunda', 'murakunda', 'barakunda'],
    presHab: ['nkunda', 'ukunda', 'akunda', 'dukunda', 'mukunda', 'bakunda'],
    passeRecent: ['nakunze', 'wakunze', 'yakunze', 'twakunze', 'mwakunze', 'bakunze'],
    passeAccompli: ['ndakunze', 'urakunze', 'arakunze', 'turakunze', 'murakunze', 'barakunze'],
    passeLointain: ['narakunze', 'warakunze', 'yarakunze', 'twarakunze', 'mwarakunze', 'barakunze'],
    futurSimple: ['nzakunda', 'uzakunda', 'azakunda', 'tuzakunda', 'muzakunda', 'bazakunda'],
    negPres: ['sinkunda', 'ntukunda', 'ntakunda', 'ntidukunda', 'ntimukunda', 'ntibakunda'],
    negPasse: ['sinakunze', 'ntiwakunze', 'ntiyakunze', 'ntitwakunze', 'ntimwakunze', 'ntibakunze'],
    negFutur: ['sinzakunda', 'ntuzakunda', 'ntazakunda', 'ntituzakunda', 'ntimuzakunda', 'ntibazakunda'],
    subjPres: ['nkunde', 'ukunde', 'akunde', 'dukunde', 'mukunde', 'bakunde'],
    condPres: ['nakunda', 'wakunda', 'yakunda', 'twakunda', 'mwakunda', 'bakunda'],
    impSg: 'kunda',
    impPl: 'mukunde',
    negInf: 'kudakunda',
  },
  {
    infinitive: 'kwiga',
    fr: 'étudier / apprendre',
    presActuel: ['ndiga', 'uriga', 'ariga', 'turiga', 'muriga', 'bariga'],
    presHab: ['niga', 'wiga', 'yiga', 'twiga', 'mwiga', 'biga'],
    passeRecent: ['nize', 'wize', 'yize', 'twize', 'mwize', 'bize'],
    passeAccompli: ['ndize', 'urize', 'arize', 'turize', 'murize', 'barize'],
    passeLointain: ['narize', 'warize', 'yarize', 'twarize', 'mwarize', 'barize'],
    futurSimple: ['nziga', 'uziga', 'aziga', 'tuziga', 'muziga', 'baziga'],
    negPres: ['siniga', 'ntiwiga', 'ntiyiga', 'ntitwiga', 'ntimwiga', 'ntibiga'],
    negPasse: ['sinize', 'ntiwize', 'ntiyize', 'ntitwize', 'ntimwize', 'ntibize'],
    negFutur: ['sinziga', 'ntuziga', 'ntaziga', 'ntituziga', 'ntimuziga', 'ntibaziga'],
    subjPres: ['nige', 'wige', 'yige', 'twige', 'mwige', 'bige'],
    condPres: ['nakwiga', 'wakwiga', 'yakwiga', 'twakwiga', 'mwakwiga', 'bakwiga'],
    impSg: 'iga',
    impPl: 'mwige',
    negInf: 'kutiga',
  },
  {
    infinitive: 'kumenya',
    fr: 'savoir / connaître',
    presActuel: ['ndamenya', 'uramenya', 'aramenya', 'turamenya', 'muramenya', 'baramenya'],
    presHab: ['mmenya', 'umenya', 'amenya', 'tumenya', 'mumenya', 'bamenya'],
    passeRecent: ['namenye', 'wamenye', 'yamenye', 'twamenye', 'mwamenye', 'bamenye'],
    passeAccompli: ['ndamenye', 'uramenye', 'aramenye', 'turamenye', 'muramenye', 'baramenye'],
    passeLointain: ['naramenye', 'waramenye', 'yaramenye', 'twaramenye', 'mwaramenye', 'baramenye'],
    futurSimple: ['nzamenya', 'uzamenya', 'azamenya', 'tuzamenya', 'muzamenya', 'bazamenya'],
    negPres: ['simmenya', 'ntumenya', 'ntamenya', 'ntitumenya', 'ntimumenya', 'ntibamenya'],
    negPasse: ['sinamenye', 'ntiwamenye', 'ntiyamenye', 'ntitwamenye', 'ntimwamenye', 'ntibamenye'],
    negFutur: ['sinzamenya', 'ntuzamenya', 'ntazamenya', 'ntituzamenya', 'ntimuzamenya', 'ntibazamenya'],
    subjPres: ['mmenye', 'umenye', 'amenye', 'tumenye', 'mumenye', 'bamenye'],
    condPres: ['namenya', 'wamenya', 'yamenya', 'twamenya', 'mwamenya', 'bamenye'],
    impSg: 'menya',
    impPl: 'mumenye',
    negInf: 'kutamenya',
  },
  {
    infinitive: 'kubona',
    fr: 'voir / trouver',
    presActuel: ['ndabona', 'urabona', 'arabona', 'turabona', 'murabona', 'barabona'],
    presHab: ['mbona', 'ubona', 'abona', 'tubona', 'mubona', 'babona'],
    passeRecent: ['nabonye', 'wabonye', 'yabonye', 'twabonye', 'mwabonye', 'babonye'],
    passeAccompli: ['ndabonye', 'urabonye', 'arabonye', 'turabonye', 'murabonye', 'barabonye'],
    passeLointain: ['narabonye', 'warabonye', 'yarabonye', 'twarabonye', 'mwarabonye', 'barabonye'],
    futurSimple: ['nzabona', 'uzabona', 'azabona', 'tuzabona', 'muzabona', 'bazabona'],
    negPres: ['simbona', 'ntubona', 'ntabona', 'ntitubona', 'ntimubona', 'ntibabona'],
    negPasse: ['sinabonye', 'ntiwabonye', 'ntiyabonye', 'ntitwabonye', 'ntimwabonye', 'ntibabonye'],
    negFutur: ['sinzabona', 'ntuzabona', 'ntazabona', 'ntituzabona', 'ntimuzabona', 'ntibazabona'],
    subjPres: ['mbone', 'ubone', 'abone', 'tubone', 'mubone', 'babone'],
    condPres: ['nabona', 'wabona', 'yabona', 'twabona', 'mwabona', 'babona'],
    impSg: 'bona',
    impPl: 'mubone',
    negInf: 'kutabona',
  },
  {
    infinitive: 'gusoma',
    fr: 'lire',
    presActuel: ['ndasoma', 'urasoma', 'arasoma', 'turasoma', 'murasoma', 'barasoma'],
    presHab: ['nsoma', 'usoma', 'asoma', 'dusoma', 'musoma', 'basoma'],
    passeRecent: ['nasomye', 'wasomye', 'yasomye', 'twasomye', 'mwasomye', 'basomye'],
    passeAccompli: ['ndasomye', 'urasomye', 'arasomye', 'turasomye', 'murasomye', 'barasomye'],
    passeLointain: ['narasomye', 'warasomye', 'yarasomye', 'twarasomye', 'mwarasomye', 'barasomye'],
    futurSimple: ['nzasoma', 'uzasoma', 'azasoma', 'tuzasoma', 'muzasoma', 'bazasoma'],
    negPres: ['sinsoma', 'ntusoma', 'ntasoma', 'ntidusoma', 'ntimusoma', 'ntibasoma'],
    negPasse: ['sinasomye', 'ntiwasomye', 'ntiyasomye', 'ntitwasomye', 'ntimwasomye', 'ntibasomye'],
    negFutur: ['sinzasoma', 'ntuzasoma', 'ntazasoma', 'ntituzasoma', 'ntimuzasoma', 'ntibazasoma'],
    subjPres: ['nsome', 'usome', 'asome', 'dusome', 'musome', 'basome'],
    condPres: ['nasoma', 'wasoma', 'yasoma', 'twasoma', 'mwasoma', 'basoma'],
    impSg: 'soma',
    impPl: 'musome',
    negInf: 'kudasoma',
  },
  {
    infinitive: 'kwandika',
    fr: 'écrire',
    presActuel: ['ndandika', 'urandika', 'arandika', 'turandika', 'murandika', 'barandika'],
    presHab: ['nandika', 'wandika', 'yandika', 'twandika', 'mwandika', 'bandika'],
    passeRecent: ['nanditse', 'wanditse', 'yanditse', 'twanditse', 'mwanditse', 'banditse'],
    passeAccompli: ['ndanditse', 'uranditse', 'aranditse', 'turanditse', 'muranditse', 'baranditse'],
    passeLointain: ['naranditse', 'waranditse', 'yaranditse', 'twaranditse', 'mwaranditse', 'baranditse'],
    futurSimple: ['nzandika', 'uzandika', 'azandika', 'tuzandika', 'muzandika', 'bazandika'],
    negPres: ['sinandika', 'ntiwandika', 'ntiyandika', 'ntitwandika', 'ntimwandika', 'ntibandika'],
    negPasse: ['sinanditse', 'ntiwanditse', 'ntiyanditse', 'ntitwanditse', 'ntimwanditse', 'ntibanditse'],
    negFutur: ['sinzandika', 'ntuzandika', 'ntazandika', 'ntituzandika', 'ntimuzandika', 'ntibazandika'],
    subjPres: ['nandike', 'wandike', 'yandike', 'twandike', 'mwandike', 'bandike'],
    condPres: ['nakwandika', 'wakwandika', 'yakwandika', 'twakwandika', 'mwakwandika', 'bakwandika'],
    impSg: 'andika',
    impPl: 'mwandike',
    negInf: 'kutandika',
  },
  {
    infinitive: 'gufasha',
    fr: 'aider',
    presActuel: ['ndafasha', 'urafasha', 'arafasha', 'turafasha', 'murafasha', 'barafasha'],
    presHab: ['mfasha', 'ufasha', 'afasha', 'dufasha', 'mufasha', 'bafasha'],
    passeRecent: ['nafashije', 'wafashije', 'yafashije', 'twafashije', 'mwafashije', 'bafashije'],
    passeAccompli: ['ndafashije', 'urafashije', 'arafashije', 'turafashije', 'murafashije', 'barafashije'],
    passeLointain: ['narafashije', 'warafashije', 'yarafashije', 'twarafashije', 'mwarafashije', 'barafashije'],
    futurSimple: ['nzafasha', 'uzafasha', 'azafasha', 'tuzafasha', 'muzafasha', 'bazafasha'],
    negPres: ['simfasha', 'ntufasha', 'ntafasha', 'ntidufasha', 'ntimufasha', 'ntibafasha'],
    negPasse: ['sinafashije', 'ntiwafashije', 'ntiyafashije', 'ntitwafashije', 'ntimwafashije', 'ntibafashije'],
    negFutur: ['sinzafasha', 'ntuzafasha', 'ntazafasha', 'ntituzafasha', 'ntimuzafasha', 'ntibazafasha'],
    subjPres: ['mfashe', 'ufashe', 'afashe', 'dufashe', 'mufashe', 'bafashe'],
    condPres: ['nafasha', 'wafasha', 'yafasha', 'twafasha', 'mwafasha', 'bafasha'],
    impSg: 'fasha',
    impPl: 'mufashe',
    negInf: 'kudafasha',
  },
];

export function conjugateKinyarwandaVerb(raw: string): VerbConjugationResult | null {
  const clean = raw.trim().toLowerCase();
  const spec = KINYARWANDA_VERBS.find(
    (v) =>
      v.infinitive === clean ||
      v.fr
        .split('/')
        .map((x) => x.trim().toLowerCase())
        .includes(clean)
  );
  if (!spec) return null;

  const futProche = [
    `ngiye ${spec.infinitive}`,
    `ugiye ${spec.infinitive}`,
    `agiye ${spec.infinitive}`,
    `tugiye ${spec.infinitive}`,
    `mugiye ${spec.infinitive}`,
    `bagiye ${spec.infinitive}`,
  ];

  const cleanSubjNeg =
    spec.infinitive === 'kuba'
      ? ['simbe', 'ntube', 'ntabe', 'ntitube', 'ntimube', 'ntibabe']
      : spec.infinitive === 'kugira'
      ? ['singire', 'ntugire', 'ntagire', 'ntitugire', 'ntimugire', 'ntibagire']
      : spec.negPres.map((f) => (f.endsWith('a') ? `${f.slice(0, -1)}e` : f));

  const moods: ConjugatedMood[] = [
    {
      id: 'indicatif',
      name: 'Indicatif',
      description: 'Temps réels du kinyarwanda (présent actuel -ra-, présent habituel, passés récent/lointain, futur -za- et négations).',
      tenses: [
        {
          id: 'rw-pres-act',
          name: 'Présent actuel (-ra-)',
          category: 'simple',
          usageRule: 'Action en train de se faire ou fait autonome (forme disjointe avec -ra-).',
          example: `Ubu, ${spec.presActuel[0]} neza.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.presActuel),
        },
        {
          id: 'rw-pres-hab',
          name: 'Présent habituel / conjoint',
          category: 'simple',
          usageRule: 'Habitude ou forme suivie directement d’un complément.',
          example: `Buri munsi, ${spec.presHab[3]} cyane.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.presHab),
        },
        {
          id: 'rw-passe-acc',
          name: 'Passé accompli récent (-ra-...-ye)',
          category: 'simple',
          usageRule: 'Action qui vient de s’achever à l’instant.',
          example: `Nonaha, ${spec.passeAccompli[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.passeAccompli),
        },
        {
          id: 'rw-passe-rec',
          name: 'Passé d’aujourd’hui (-a-...-ye)',
          category: 'simple',
          usageRule: 'Action passée survenue aujourd’hui (ou avec complément).',
          example: `Mu gitondo, ${spec.passeRecent[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.passeRecent),
        },
        {
          id: 'rw-passe-loin',
          name: 'Passé lointain (-ara-...-ye)',
          category: 'simple',
          usageRule: 'Action achevée hier ou dans un passé antérieur.',
          example: `Ejo hashize, ${spec.passeLointain[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.passeLointain),
        },
        {
          id: 'rw-fut-proche',
          name: 'Futur proche (giye + infinitif)',
          category: 'compose',
          usageRule: 'Action sur le point d’être réalisée tout de suite.',
          example: `Ubu ngubu, ${futProche[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, futProche),
        },
        {
          id: 'rw-fut',
          name: 'Futur simple / éloigné (-za-)',
          category: 'simple',
          usageRule: 'Action future (demain ou plus tard) marquée par l’infixe -za-.',
          example: `Ejo, ${spec.futurSimple[3]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.futurSimple),
        },
        {
          id: 'rw-neg-pres',
          name: 'Présent négatif (si- / nti-)',
          category: 'simple',
          usageRule: 'Négation au présent (si- à la 1re personne du singulier, nti- aux autres personnes).',
          example: `Oya, ${spec.negPres[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.negPres),
        },
        {
          id: 'rw-neg-passe',
          name: 'Passé négatif',
          category: 'simple',
          usageRule: 'Négation d’une action passée.',
          example: `Ejo, ${spec.negPasse[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.negPasse),
        },
        {
          id: 'rw-neg-fut',
          name: 'Futur négatif',
          category: 'simple',
          usageRule: 'Négation au futur avec -za-.',
          example: `Ejo, ${spec.negFutur[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.negFutur),
        },
      ],
    },
    {
      id: 'subjonctif',
      name: 'Subjonctif (-e)',
      description: 'Exprime la volonté, le souhait ou l’obligation (« Il faut que… »), avec terminaison en -e.',
      tenses: [
        {
          id: 'rw-subj-aff',
          name: 'Subjonctif présent',
          category: 'simple',
          usageRule: 'Préfixe sujet + radical terminé par -e (ex. kugira ngo…).',
          example: `Birakwiye ko ${spec.subjPres[3]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.subjPres),
        },
        {
          id: 'rw-subj-neg',
          name: 'Subjonctif négatif (injonctif négatif)',
          category: 'simple',
          usageRule: 'Exprime une recommandation négative (« afin que… ne… pas »).',
          example: `Ube maso ${cleanSubjNeg[1]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, cleanSubjNeg),
        },
      ],
    },
    {
      id: 'conditionnel',
      name: 'Conditionnel (-a- / iyo…)',
      description: 'Exprime l’hypothèse ou l’éventualité (souvent accompagné de « iyo » = si).',
      tenses: [
        {
          id: 'rw-cond-pres',
          name: 'Conditionnel / Hypothétique',
          category: 'simple',
          usageRule: 'Marqué par la voyelle -a- (ou l’auxiliaire kuba) dans une proposition conditionnelle.',
          example: `Iyo mbishobora, ${spec.condPres[0]}.`,
          forms: makeForms(KINYARWANDA_PRONOUNS, spec.condPres),
        },
      ],
    },
    {
      id: 'imperatif',
      name: 'Impératif',
      description: 'Ordre direct ou invitation au singulier et au pluriel.',
      tenses: [
        {
          id: 'rw-imp-aff',
          name: 'Impératif affirmatif',
          category: 'simple',
          usageRule: 'Singulier sans préfixe ; pluriel avec mu-/nimu- et finale en -e.',
          example: `${spec.impSg}! / ${spec.impPl}!`,
          forms: [
            { pronoun: 'wowe (tu)', form: spec.impSg, fullText: spec.impSg },
            { pronoun: 'mwebwe (vous)', form: spec.impPl, fullText: spec.impPl },
          ],
        },
        {
          id: 'rw-imp-neg',
          name: 'Impératif négatif',
          category: 'simple',
          usageRule: 'Défense directe avec ntu- (tu) et ntimu- (vous) + finale -e.',
          example: `${cleanSubjNeg[1]}! / ${cleanSubjNeg[4]}!`,
          forms: [
            { pronoun: 'wowe (tu)', form: cleanSubjNeg[1], fullText: cleanSubjNeg[1] },
            { pronoun: 'mwebwe (vous)', form: cleanSubjNeg[4], fullText: cleanSubjNeg[4] },
          ],
        },
      ],
    },
    {
      id: 'infinitif',
      name: 'Infinitif & Gérondif',
      description: 'Formes nominales respectant la loi de Dahl (ku- / gu- / kw-) et négatif en kuta- / kuda-.',
      tenses: [
        {
          id: 'rw-inf-aff',
          name: 'Infinitif affirmatif',
          category: 'simple',
          usageRule: 'Préfixe ku- (gu- devant consonne sourde par loi de Dahl, kw- devant voyelle).',
          example: `Nkunda ${spec.infinitive}.`,
          forms: [{ pronoun: 'Forme', form: spec.infinitive, fullText: spec.infinitive }],
        },
        {
          id: 'rw-inf-neg',
          name: 'Infinitif négatif',
          category: 'simple',
          usageRule: 'Formé avec le morphème -ta- / -da- après ku-.',
          example: `Ni byiza ${spec.negInf}.`,
          forms: [{ pronoun: 'Forme', form: spec.negInf, fullText: spec.negInf }],
        },
        {
          id: 'rw-ger',
          name: 'Gérondif / En cours de (mu + infinitif)',
          category: 'compose',
          usageRule: 'Locution « mu + infinitif » exprimant l’action pendant laquelle on agit.',
          example: `Mu ${spec.infinitive}, twiga byinshi.`,
          forms: [
            {
              pronoun: 'Forme',
              form: `mu ${spec.infinitive}`,
              fullText: `mu ${spec.infinitive}`,
            },
          ],
        },
      ],
    },
  ];

  return {
    infinitive: spec.infinitive,
    language: 'kinyarwanda',
    groupLabel: 'Kinyarwanda · Verbe bantou (ku- / gu- / kw-)',
    translationFr: spec.fr,
    notes: [
      'Loi de Dahl : le préfixe d’infinitif « ku- » devient « gu- » devant k, t, p, f, s, c, sh (ex. gukora, gusoma).',
      'Le présent autonome prend -ra- (ndavuga), tandis que la forme avec complément direct l’omet souvent (mvuga ikinyarwanda).',
    ],
    moods,
    source: 'local',
  };
}

// ============================================================================
// 4. MASHI, KIHAVU, KIKONGO, TSHILUBA (Tables vérifiées des verbes essentiels)
// ============================================================================

interface RegionalVerbSpec {
  infinitive: string;
  fr: string;
  present: string[];
  presentCont?: string[];
  past: string[];
  future: string[];
  negativePres: string[];
  subjunctive: string[];
  conditional: string[];
  impSg: string;
  impPl: string;
  gerund: string;
}

function buildRegionalResult(
  lang: 'mashi' | 'kihavu' | 'kikongo' | 'tshiluba',
  groupLabel: string,
  pronouns: string[],
  spec: RegionalVerbSpec,
  notes: string[]
): VerbConjugationResult {
  const moods: ConjugatedMood[] = [
    {
      id: 'indicatif',
      name: 'Indicatif',
      description: `Temps réels usuels en ${lang === 'mashi' ? 'mashi' : lang === 'kihavu' ? 'kihavu' : lang === 'kikongo' ? 'kikongo' : 'tshiluba'}.`,
      tenses: [
        {
          id: `${lang}-pres`,
          name: 'Présent',
          category: 'simple',
          usageRule: 'Action actuelle ou état présent.',
          example: `${spec.present[0]}.`,
          forms: makeForms(pronouns, spec.present),
        },
        ...(spec.presentCont
          ? [
              {
                id: `${lang}-pres-cont`,
                name: 'Présent continu / habituel',
                category: 'compose' as const,
                usageRule: 'Action en cours ou répétée régulièrement.',
                example: `${spec.presentCont[0]}.`,
                forms: makeForms(pronouns, spec.presentCont),
              },
            ]
          : []),
        {
          id: `${lang}-past`,
          name: 'Passé accompli',
          category: 'simple',
          usageRule: 'Action achevée dans le passé.',
          example: `${spec.past[0]}.`,
          forms: makeForms(pronouns, spec.past),
        },
        {
          id: `${lang}-fut`,
          name: 'Futur',
          category: 'simple',
          usageRule: 'Action à venir.',
          example: `${spec.future[0]}.`,
          forms: makeForms(pronouns, spec.future),
        },
        {
          id: `${lang}-neg`,
          name: 'Présent négatif',
          category: 'simple',
          usageRule: 'Forme négative usuelle.',
          example: `${spec.negativePres[0]}.`,
          forms: makeForms(pronouns, spec.negativePres),
        },
      ],
    },
    {
      id: 'subjonctif',
      name: 'Subjonctif',
      description: 'Mode du souhait, de l’intention ou de l’obligation (finale en -e dans la plupart des parlers bantous).',
      tenses: [
        {
          id: `${lang}-subj`,
          name: 'Subjonctif présent',
          category: 'simple',
          usageRule: 'Exprime la volonté ou le but (« afin que… / qu’il… »).',
          example: `${spec.subjunctive[2]}.`,
          forms: makeForms(pronouns, spec.subjunctive),
        },
      ],
    },
    {
      id: 'conditionnel',
      name: 'Conditionnel',
      description: 'Expression de la condition ou de l’hypothèse.',
      tenses: [
        {
          id: `${lang}-cond`,
          name: 'Conditionnel présent',
          category: 'compose',
          usageRule: 'Hypothèse ou éventualité soumise à une condition.',
          example: `${spec.conditional[0]}.`,
          forms: makeForms(pronouns, spec.conditional),
        },
      ],
    },
    {
      id: 'imperatif',
      name: 'Impératif',
      description: 'Conseil ou consigne directe au singulier et au pluriel.',
      tenses: [
        {
          id: `${lang}-imp`,
          name: 'Impératif affirmatif',
          category: 'simple',
          usageRule: 'Singulier (tu) et pluriel (vous).',
          example: `${spec.impSg}! / ${spec.impPl}!`,
          forms: [
            { pronoun: pronouns[1], form: spec.impSg, fullText: spec.impSg },
            { pronoun: pronouns[4], form: spec.impPl, fullText: spec.impPl },
          ],
        },
      ],
    },
    {
      id: 'infinitif',
      name: 'Infinitif & Gérondif',
      description: 'Forme infinitive de base et forme verbale circonstancielle.',
      tenses: [
        {
          id: `${lang}-inf`,
          name: 'Infinitif',
          category: 'simple',
          usageRule: 'Nomme l’action à l’état brut.',
          example: `${spec.infinitive}`,
          forms: [{ pronoun: 'Forme', form: spec.infinitive, fullText: spec.infinitive }],
        },
        {
          id: `${lang}-ger`,
          name: 'Gérondif / Manière',
          category: 'compose',
          usageRule: 'Exprime la manière ou la simultanéité (« en faisant… »).',
          example: `${spec.gerund}`,
          forms: [{ pronoun: 'Forme', form: spec.gerund, fullText: spec.gerund }],
        },
      ],
    },
  ];

  return {
    infinitive: spec.infinitive,
    language: lang,
    groupLabel,
    translationFr: spec.fr,
    notes,
    moods,
    source: 'local',
  };
}

function makeBantuRegionalVerb(
  infinitive: string,
  fr: string,
  sp: [string, string, string, string, string, string],
  pastSp: [string, string, string, string, string, string],
  stemPres: string,
  stemPast: string,
  futPrefix: string,
  negPrefix: string,
  subjEnd: string,
  condMarker: string,
  impSg: string,
  impPl: string,
  gerundPrefix: string,
  customPres?: string[],
  customNeg?: string[]
): RegionalVerbSpec {
  const firstSgPrefix = (stem: string) =>
    stem.startsWith('b') || stem.startsWith('p')
      ? 'm'
      : stem.startsWith('l')
      ? 'nd'
      : 'n';
  const applySp = (p: string, idx: number, stem: string) => {
    if (idx === 0 && p === 'n') {
      if (stem.startsWith('l')) return `nd${stem.slice(1)}`;
      return `${firstSgPrefix(stem)}${stem}`;
    }
    return `${p}${stem}`;
  };

  const present = customPres ?? sp.map((p, idx) => applySp(p, idx, stemPres));
  const past = pastSp.map((p) => {
    const cleanPastStem = stemPast.startsWith('a') ? stemPast.slice(1) : stemPast;
    return `${p}${cleanPastStem}`;
  });
  const future = sp.map((p) => `${p}${futPrefix}${stemPres}`);
  const negativePres =
    customNeg ??
    sp.map((p, idx) =>
      negPrefix === 'nt'
        ? idx === 0
          ? `nta${stemPres}`
          : `nt${p}${stemPres}`
        : `${negPrefix}${p}${stemPres}`
    );
  const subjStem = stemPres.endsWith('a') ? `${stemPres.slice(0, -1)}${subjEnd}` : stemPres;
  const subjunctive = sp.map((p, idx) => applySp(p, idx, subjStem));
  const conditional = present.map((form) => `${condMarker} ${form}`);

  return {
    infinitive,
    fr,
    present,
    past,
    future,
    negativePres,
    subjunctive,
    conditional,
    impSg,
    impPl,
    gerund: `${gerundPrefix} ${infinitive}`,
  };
}

const MASHI_VERBS: RegionalVerbSpec[] = [
  makeBantuRegionalVerb('okuba', 'être', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'ya', 'rhwa', 'mwa', 'ba'], 'li', 'aba', 'na', 'nt', 'e', 'kaba', 'ba', 'mube', 'omu', ['ndi', 'oli', 'ali', 'rhuli', 'muli', 'bali'], ['ntandi', 'ntoli', 'ntali', 'ntarhuli', 'ntamuli', 'ntabali']),
  makeBantuRegionalVerb('okugira', 'avoir', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'gira', 'agizire', 'na', 'nt', 'e', 'kaba', 'gira', 'mugire', 'omu', ['ngwethe', 'ogwethe', 'agwethe', 'rhugwethe', 'mugwethe', 'bagwethe']),
  makeBantuRegionalVerb('okudera', 'parler / dire', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'dera', 'adere', 'na', 'nt', 'e', 'kaba', 'dera', 'mudere', 'omu'),
  makeBantuRegionalVerb('okukola', 'travailler / faire', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'kola', 'akozire', 'na', 'nt', 'e', 'kaba', 'kola', 'mukole', 'omu'),
  makeBantuRegionalVerb('okugenda', 'aller', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'genda', 'agendire', 'na', 'nt', 'e', 'kaba', 'genda', 'mugende', 'omu'),
  makeBantuRegionalVerb('okuyisha', 'venir', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'yisha', 'ayishire', 'na', 'nt', 'e', 'kaba', 'yisha', 'muyishe', 'omu'),
  makeBantuRegionalVerb('okulya', 'manger', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'lya', 'alire', 'na', 'nt', 'e', 'kaba', 'lya', 'mulye', 'omu'),
  makeBantuRegionalVerb('okunywa', 'boire', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'nywa', 'anywire', 'na', 'nt', 'e', 'kaba', 'nywa', 'munywe', 'omu'),
  makeBantuRegionalVerb('okuyiga', 'étudier / apprendre', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'yiga', 'ayigire', 'na', 'nt', 'e', 'kaba', 'yiga', 'muyige', 'omu'),
  makeBantuRegionalVerb('okurhabala', 'aider', ['n', 'o', 'a', 'rhu', 'mu', 'ba'], ['na', 'wa', 'a', 'rhwa', 'mwa', 'ba'], 'rhabala', 'arhabazire', 'na', 'nt', 'e', 'kaba', 'rhabala', 'murhabale', 'omu'),
];

const KIHAVU_VERBS: RegionalVerbSpec[] = [
  makeBantuRegionalVerb('okuba', 'être', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'li', 'aba', 'na', 'nt', 'e', 'kaba', 'ba', 'mube', 'omu', ['ndi', 'oli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntoli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuRegionalVerb('okugira', 'avoir', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'gira', 'agizire', 'na', 'nt', 'e', 'kaba', 'gira', 'mugire', 'omu', ['ngwete', 'ogwete', 'agwete', 'tugwete', 'mugwete', 'bagwete']),
  makeBantuRegionalVerb('okudera', 'parler / dire', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'dera', 'adere', 'na', 'nt', 'e', 'kaba', 'dera', 'mudere', 'omu'),
  makeBantuRegionalVerb('okukola', 'travailler / faire', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kola', 'akozire', 'na', 'nt', 'e', 'kaba', 'kola', 'mukole', 'omu'),
  makeBantuRegionalVerb('okugenda', 'aller', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'agendire', 'na', 'nt', 'e', 'kaba', 'genda', 'mugende', 'omu'),
  makeBantuRegionalVerb('okuyisha', 'venir', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yisha', 'ayishire', 'na', 'nt', 'e', 'kaba', 'yisha', 'muyishe', 'omu'),
  makeBantuRegionalVerb('okulya', 'manger', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'alire', 'na', 'nt', 'e', 'kaba', 'lya', 'mulye', 'omu'),
  makeBantuRegionalVerb('okunywa', 'boire', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'anywire', 'na', 'nt', 'e', 'kaba', 'nywa', 'munywe', 'omu'),
  makeBantuRegionalVerb('okuyiga', 'étudier / apprendre', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yiga', 'ayigire', 'na', 'nt', 'e', 'kaba', 'yiga', 'muyige', 'omu'),
  makeBantuRegionalVerb('okubona', 'voir', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'bona', 'aboine', 'na', 'nt', 'e', 'kaba', 'bona', 'mubone', 'omu'),
];

const KIKONGO_VERBS: RegionalVerbSpec[] = [
  {
    infinitive: 'kuvanda',
    fr: 'être',
    present: ['mono kele', 'nge kele', 'yandi kele', 'beto kele', 'beno kele', 'bau kele'],
    past: ['mono vandaka', 'nge vandaka', 'yandi vandaka', 'beto vandaka', 'beno vandaka', 'bau vandaka'],
    future: ['mono ta vanda', 'nge ta vanda', 'yandi ta vanda', 'beto ta vanda', 'beno ta vanda', 'bau ta vanda'],
    negativePres: ['mono kele ve', 'nge kele ve', 'yandi kele ve', 'beto kele ve', 'beno kele ve', 'bau kele ve'],
    subjunctive: ['mono vanda', 'nge vanda', 'yandi vanda', 'beto vanda', 'beno vanda', 'bau vanda'],
    conditional: ['kana mono vandaka', 'kana nge vandaka', 'kana yandi vandaka', 'kana beto vandaka', 'kana beno vandaka', 'kana bau vandaka'],
    impSg: 'vanda',
    impPl: 'beno vanda',
    gerund: 'na kuvanda',
  },
  {
    infinitive: 'kuvanda na',
    fr: 'avoir',
    present: ['mono kele na', 'nge kele na', 'yandi kele na', 'beto kele na', 'beno kele na', 'bau kele na'],
    past: ['mono vandaka na', 'nge vandaka na', 'yandi vandaka na', 'beto vandaka na', 'beno vandaka na', 'bau vandaka na'],
    future: ['mono ta vanda na', 'nge ta vanda na', 'yandi ta vanda na', 'beto ta vanda na', 'beno ta vanda na', 'bau ta vanda na'],
    negativePres: ['mono kele na ve', 'nge kele na ve', 'yandi kele na ve', 'beto kele na ve', 'beno kele na ve', 'bau kele na ve'],
    subjunctive: ['mono vanda na', 'nge vanda na', 'yandi vanda na', 'beto vanda na', 'beno vanda na', 'bau vanda na'],
    conditional: ['kana mono vandaka na', 'kana nge vandaka na', 'kana yandi vandaka na', 'kana beto vandaka na', 'kana beno vandaka na', 'kana bau vandaka na'],
    impSg: 'vanda na',
    impPl: 'beno vanda na',
    gerund: 'na kuvanda na',
  },
  ...([
    ['kutuba', 'parler / dire', 'tuba'],
    ['kusala', 'travailler / faire', 'sala'],
    ['kukwenda', 'aller', 'kwenda'],
    ['kukwiza', 'venir', 'kwiza'],
    ['kudia', 'manger', 'dia'],
    ['kunwa', 'boire', 'nwa'],
    ['kuzola', 'aimer / vouloir', 'zola'],
    ['kulongoka', 'étudier / apprendre', 'longoka'],
    ['kumona', 'voir', 'mona'],
    ['kusadisa', 'aider', 'sadisa'],
  ] as const).map(([inf, fr, root]) => ({
    infinitive: inf,
    fr,
    present: ['mono ke ' + root, 'nge ke ' + root, 'yandi ke ' + root, 'beto ke ' + root, 'beno ke ' + root, 'bau ke ' + root],
    past: ['mono ' + root + 'ka', 'nge ' + root + 'ka', 'yandi ' + root + 'ka', 'beto ' + root + 'ka', 'beno ' + root + 'ka', 'bau ' + root + 'ka'],
    future: ['mono ta ' + root, 'nge ta ' + root, 'yandi ta ' + root, 'beto ta ' + root, 'beno ta ' + root, 'bau ta ' + root],
    negativePres: ['mono ke ' + root + ' ve', 'nge ke ' + root + ' ve', 'yandi ke ' + root + ' ve', 'beto ke ' + root + ' ve', 'beno ke ' + root + ' ve', 'bau ke ' + root + ' ve'],
    subjunctive: ['mono ' + root, 'nge ' + root, 'yandi ' + root, 'beto ' + root, 'beno ' + root, 'bau ' + root],
    conditional: ['kana mono ' + root + 'ka', 'kana nge ' + root + 'ka', 'kana yandi ' + root + 'ka', 'kana beto ' + root + 'ka', 'kana beno ' + root + 'ka', 'kana bau ' + root + 'ka'],
    impSg: root,
    impPl: 'beno ' + root,
    gerund: 'na ' + inf,
  })),
];

const TSHILUBA_VERBS: RegionalVerbSpec[] = [
  {
    infinitive: 'kuikala',
    fr: 'être',
    present: ['ndi', 'udi', 'udi', 'tudi', 'nudi', 'badi'],
    past: ['mvua', 'uvua', 'uvua', 'tuvua', 'nuvua', 'bavua'],
    future: ['nengikala', 'uikala', 'uikala', 'tuikala', 'nuikala', 'baikala'],
    negativePres: ['tshiena to', 'kuena to', 'kena to', 'katuena to', 'kanuena to', 'kabena to'],
    subjunctive: ['ngikale', 'uikale', 'uikale', 'tuikale', 'nuikale', 'baikale'],
    conditional: ['bu muvua', 'bu uvua', 'bu uvua', 'bu tuvua', 'bu nuvua', 'bu bavua'],
    impSg: 'ikala',
    impPl: 'ikalayi',
    gerund: 'mu kuikala',
  },
  {
    infinitive: 'kuikala ne',
    fr: 'avoir',
    present: ['ndi ne', 'udi ne', 'udi ne', 'tudi ne', 'nudi ne', 'badi ne'],
    past: ['mvua ne', 'uvua ne', 'uvua ne', 'tuvua ne', 'nuvua ne', 'bavua ne'],
    future: ['nengikala ne', 'uikala ne', 'uikala ne', 'tuikala ne', 'nuikala ne', 'baikala ne'],
    negativePres: ['tshiena ne to', 'kuena ne to', 'kena ne to', 'katuena ne to', 'kanuena ne to', 'kabena ne to'],
    subjunctive: ['ngikale ne', 'uikale ne', 'uikale ne', 'tuikale ne', 'nuikale ne', 'baikale ne'],
    conditional: ['bu ndi ne', 'bu udi ne', 'bu udi ne', 'bu tudi ne', 'bu nudi ne', 'bu badi ne'],
    impSg: 'ikala ne',
    impPl: 'ikalayi ne',
    gerund: 'mu kuikala ne',
  },
  ...([
    ['kuakula', 'parler / dire', 'akula', 'akule', 'akule'],
    ['kuenza', 'faire / travailler', 'enza', 'enze', 'enze'],
    ['kuya', 'aller', 'ya', 'ye', 'ye'],
    ['kulua', 'venir', 'lua', 'lue', 'lue'],
    ['kudia', 'manger', 'dia', 'die', 'die'],
    ['kunua', 'boire', 'nua', 'nue', 'nue'],
    ['kunanga', 'aimer', 'nanga', 'nange', 'nange'],
    ['kulonga', 'étudier / apprendre', 'longa', 'longe', 'longe'],
    ['kumona', 'voir', 'mona', 'mone', 'mone'],
    ['kuambuluisha', 'aider', 'ambuluisha', 'ambuluishe', 'ambuluishe'],
  ] as const).map(([inf, fr, root, pastEnd, subjEnd]) => {
    const isVowelStem = /^[aeiou]/.test(root);
    const firstSg = isVowelStem
      ? `ng${root}`
      : root.startsWith('l')
      ? `nd${root.slice(1)}`
      : root.startsWith('m') || root.startsWith('b') || root.startsWith('p')
      ? `m${root}`
      : `n${root}`;
    const firstSgSubj = isVowelStem
      ? `ng${subjEnd}`
      : subjEnd.startsWith('l')
      ? `nd${subjEnd.slice(1)}`
      : subjEnd.startsWith('m') || subjEnd.startsWith('b') || subjEnd.startsWith('p')
      ? `m${subjEnd}`
      : `n${subjEnd}`;
    const secondThirdSg = isVowelStem ? `w${root}` : `u${root}`;
    const firstPl = isVowelStem ? `tw${root}` : `tu${root}`;
    const secondPl = isVowelStem ? `nw${root}` : `nu${root}`;
    const thirdPl = isVowelStem ? `b${root}` : `ba${root}`;

    return {
      infinitive: inf,
      fr,
      present: [`ndi ${firstSg}`, `udi ${secondThirdSg}`, `udi ${secondThirdSg}`, `tudi ${firstPl}`, `nudi ${secondPl}`, `badi ${thirdPl}`],
      past: [`nak${pastEnd}`, `wak${pastEnd}`, `wak${pastEnd}`, `tuak${pastEnd}`, `nuak${pastEnd}`, `bak${pastEnd}`],
      future: [`ne${firstSg}`, `new${root}`, `new${root}`, `netu${root}`, `nenu${root}`, `neba${root}`],
      negativePres: [`tshiena ${firstSg} to`, `kuena ${secondThirdSg} to`, `kena ${secondThirdSg} to`, `katuena ${firstPl} to`, `kanuena ${secondPl} to`, `kabena ${thirdPl} to`],
      subjunctive: [firstSgSubj, isVowelStem ? `w${subjEnd}` : `u${subjEnd}`, isVowelStem ? `y${subjEnd}` : `a${subjEnd}`, isVowelStem ? `tw${subjEnd}` : `tu${subjEnd}`, isVowelStem ? `nw${subjEnd}` : `nu${subjEnd}`, isVowelStem ? `b${subjEnd}` : `ba${subjEnd}`],
      conditional: [`bu nak${pastEnd}`, `bu wak${pastEnd}`, `bu wak${pastEnd}`, `bu tuak${pastEnd}`, `bu nuak${pastEnd}`, `bu bak${pastEnd}`],
      impSg: root,
      impPl: `${root}yi`,
      gerund: `mu ${inf}`,
    };
  }),
];

function findRegionalSpec(
  list: RegionalVerbSpec[],
  raw: string
): RegionalVerbSpec | null {
  const clean = raw.trim().toLowerCase();
  return (
    list.find(
      (v) =>
        v.infinitive === clean ||
        v.fr
          .split('/')
          .map((x) => x.trim().toLowerCase())
          .includes(clean)
    ) ?? null
  );
}

export function getCuratedVerbsForLocalLanguage(
  lang: LocalVerbLanguage
): LocalVerbSummary[] {
  if (lang === 'swahili') {
    return SWAHILI_LEXICON.map((v) => ({
      infinitive: v.infinitive,
      translationFr: v.fr,
      hint: `${v.fr}${v.monosyllabic ? ' · monosyllabique' : ''}`,
    }));
  }
  if (lang === 'lingala') {
    return LINGALA_LEXICON.map((v) => ({
      infinitive: v.infinitive,
      translationFr: v.fr,
      hint: v.fr,
    }));
  }
  if (lang === 'kinyarwanda') {
    return KINYARWANDA_VERBS.map((v) => ({
      infinitive: v.infinitive,
      translationFr: v.fr,
      hint: v.fr,
    }));
  }
  if (isExtendedRegionalLanguage(lang)) {
    return getCuratedVerbsForExtendedLanguage(lang);
  }
  const map: Record<'mashi' | 'kihavu' | 'kikongo' | 'tshiluba', RegionalVerbSpec[]> = {
    mashi: MASHI_VERBS,
    kihavu: KIHAVU_VERBS,
    kikongo: KIKONGO_VERBS,
    tshiluba: TSHILUBA_VERBS,
  };
  return map[lang].map((v) => ({
    infinitive: v.infinitive,
    translationFr: v.fr,
    hint: v.fr,
  }));
}

export function conjugateLocalLanguageVerb(
  rawQuery: string,
  language: LocalVerbLanguage
): VerbConjugationResult | null {
  if (language === 'swahili') return conjugateSwahiliVerb(rawQuery);
  if (language === 'lingala') return conjugateLingalaVerb(rawQuery);
  if (language === 'kinyarwanda') return conjugateKinyarwandaVerb(rawQuery);
  if (isExtendedRegionalLanguage(language)) {
    return conjugateExtendedRegionalVerb(rawQuery, language);
  }

  if (language === 'mashi') {
    const spec = findRegionalSpec(MASHI_VERBS, rawQuery);
    if (!spec) return null;
    return buildRegionalResult(
      'mashi',
      'Mashi · Verbe en oku-',
      MASHI_PRONOUNS,
      spec,
      [
        'En mashi, la 1re personne du pluriel (nous) utilise le préfixe caractéristique « rhu- ».',
        'La négation se forme avec le préfixe « nta- / nt- ».',
      ]
    );
  }

  if (language === 'kihavu') {
    const spec = findRegionalSpec(KIHAVU_VERBS, rawQuery);
    if (!spec) return null;
    return buildRegionalResult(
      'kihavu',
      'Kihavu · Verbe en oku-',
      KIHAVU_PRONOUNS,
      spec,
      [
        'En kihavu (Idjwi / Kalehe), l’infinitif commence par « oku- » et la 1re personne du pluriel utilise « tu- ».',
      ]
    );
  }

  if (language === 'kikongo') {
    const spec = findRegionalSpec(KIKONGO_VERBS, rawQuery);
    if (!spec) return null;
    return buildRegionalResult(
      'kikongo',
      'Kikongo · Verbe en ku-',
      KIKONGO_PRONOUNS,
      spec,
      [
        'En kikongo (kituba / kikongo véhiculaire), le présent utilise « ke » et le futur « ta » avant le radical.',
        'La négation s’exprime avec « ve » ou « ko » en fin de proposition.',
      ]
    );
  }

  if (language === 'tshiluba') {
    const spec = findRegionalSpec(TSHILUBA_VERBS, rawQuery);
    if (!spec) return null;
    return buildRegionalResult(
      'tshiluba',
      'Tshiluba · Verbe en ku-',
      TSHILUBA_PRONOUNS,
      spec,
      [
        'En tshiluba, l’auxiliaire présent « ndi / udi / tudi / nudi / badi » s’associe au radical verbal.',
        'La négation utilise « tshiena / kuena / kena / katuena… to ».',
      ]
    );
  }

  return null;
}
