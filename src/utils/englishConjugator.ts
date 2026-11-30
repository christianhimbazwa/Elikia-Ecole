import {
  ConjugatedForm,
  ConjugatedMood,
  ConjugatedTense,
  VerbConjugationResult,
} from '../types/education';

interface EnVerbForms {
  past: string;
  pp: string;
  fr?: string;
}

const IRREGULAR_EN_VERBS: Record<string, EnVerbForms> = {
  be: { past: 'was / were', pp: 'been', fr: 'être' },
  have: { past: 'had', pp: 'had', fr: 'avoir' },
  do: { past: 'did', pp: 'done', fr: 'faire' },
  go: { past: 'went', pp: 'gone', fr: 'aller' },
  say: { past: 'said', pp: 'said', fr: 'dire' },
  make: { past: 'made', pp: 'made', fr: 'fabriquer / faire' },
  know: { past: 'knew', pp: 'known', fr: 'savoir / connaître' },
  think: { past: 'thought', pp: 'thought', fr: 'penser' },
  take: { past: 'took', pp: 'taken', fr: 'prendre' },
  see: { past: 'saw', pp: 'seen', fr: 'voir' },
  come: { past: 'came', pp: 'come', fr: 'venir' },
  find: { past: 'found', pp: 'found', fr: 'trouver' },
  give: { past: 'gave', pp: 'given', fr: 'donner' },
  tell: { past: 'told', pp: 'told', fr: 'raconter / dire' },
  feel: { past: 'felt', pp: 'felt', fr: 'sentir / ressentir' },
  become: { past: 'became', pp: 'become', fr: 'devenir' },
  leave: { past: 'left', pp: 'left', fr: 'partir / laisser' },
  put: { past: 'put', pp: 'put', fr: 'mettre / poser' },
  mean: { past: 'meant', pp: 'meant', fr: 'signifier' },
  keep: { past: 'kept', pp: 'kept', fr: 'garder' },
  let: { past: 'let', pp: 'let', fr: 'laisser / permettre' },
  begin: { past: 'began', pp: 'begun', fr: 'commencer' },
  show: { past: 'showed', pp: 'shown', fr: 'montrer' },
  hear: { past: 'heard', pp: 'heard', fr: 'entendre' },
  run: { past: 'ran', pp: 'run', fr: 'courir' },
  bring: { past: 'brought', pp: 'brought', fr: 'apporter' },
  write: { past: 'wrote', pp: 'written', fr: 'écrire' },
  sit: { past: 'sat', pp: 'sat', fr: 's’asseoir' },
  stand: { past: 'stood', pp: 'stood', fr: 'se tenir debout' },
  lose: { past: 'lost', pp: 'lost', fr: 'perdre' },
  pay: { past: 'paid', pp: 'paid', fr: 'payer' },
  meet: { past: 'met', pp: 'met', fr: 'rencontrer' },
  set: { past: 'set', pp: 'set', fr: 'régler / fixer' },
  learn: { past: 'learnt / learned', pp: 'learnt / learned', fr: 'apprendre' },
  lead: { past: 'led', pp: 'led', fr: 'mener / diriger' },
  understand: { past: 'understood', pp: 'understood', fr: 'comprendre' },
  speak: { past: 'spoke', pp: 'spoken', fr: 'parler' },
  read: { past: 'read', pp: 'read', fr: 'lire' },
  spend: { past: 'spent', pp: 'spent', fr: 'dépenser / passer (du temps)' },
  grow: { past: 'grew', pp: 'grown', fr: 'grandir / cultiver' },
  win: { past: 'won', pp: 'won', fr: 'gagner' },
  buy: { past: 'bought', pp: 'bought', fr: 'acheter' },
  send: { past: 'sent', pp: 'sent', fr: 'envoyer' },
  build: { past: 'built', pp: 'built', fr: 'construire' },
  fall: { past: 'fell', pp: 'fallen', fr: 'tomber' },
  cut: { past: 'cut', pp: 'cut', fr: 'couper' },
  eat: { past: 'ate', pp: 'eaten', fr: 'manger' },
  drink: { past: 'drank', pp: 'drunk', fr: 'boire' },
  sleep: { past: 'slept', pp: 'slept', fr: 'dormir' },
  drive: { past: 'drove', pp: 'driven', fr: 'conduire' },
  fly: { past: 'flew', pp: 'flown', fr: 'voler (dans les airs)' },
  swim: { past: 'swam', pp: 'swum', fr: 'nager' },
  sing: { past: 'sang', pp: 'sung', fr: 'chanter' },
  teach: { past: 'taught', pp: 'taught', fr: 'enseigner' },
  catch: { past: 'caught', pp: 'caught', fr: 'attraper' },
  wear: { past: 'wore', pp: 'worn', fr: 'porter (un vêtement)' },
  break: { past: 'broke', pp: 'broken', fr: 'casser' },
  choose: { past: 'chose', pp: 'chosen', fr: 'choisir' },
  forget: { past: 'forgot', pp: 'forgotten', fr: 'oublier' },
  forgive: { past: 'forgave', pp: 'forgiven', fr: 'pardonner' },
  hide: { past: 'hid', pp: 'hidden', fr: 'cacher' },
  ride: { past: 'rode', pp: 'ridden', fr: 'monter (vélo/cheval)' },
  rise: { past: 'rose', pp: 'risen', fr: 'se lever / monter' },
  sell: { past: 'sold', pp: 'sold', fr: 'vendre' },
  wake: { past: 'woke', pp: 'woken', fr: 'réveiller / se réveiller' },
  throw: { past: 'threw', pp: 'thrown', fr: 'jeter / lancer' },
  draw: { past: 'drew', pp: 'drawn', fr: 'dessiner' },
  get: { past: 'got', pp: 'got / gotten', fr: 'obtenir / recevoir' },
  hold: { past: 'held', pp: 'held', fr: 'tenir' },
  hurt: { past: 'hurt', pp: 'hurt', fr: 'blesser / faire mal' },
  cost: { past: 'cost', pp: 'cost', fr: 'coûter' },
  hit: { past: 'hit', pp: 'hit', fr: 'frapper' },
  shut: { past: 'shut', pp: 'shut', fr: 'fermer' },
  steal: { past: 'stole', pp: 'stolen', fr: 'voler (dérober)' },
  fight: { past: 'fought', pp: 'fought', fr: 'combattre' },
  seek: { past: 'sought', pp: 'sought', fr: 'chercher' },
  spread: { past: 'spread', pp: 'spread', fr: 'répandre / étaler' },
};

const CVC_DOUBLE_EXCEPTIONS = new Set([
  'visit',
  'open',
  'listen',
  'happen',
  'enter',
  'offer',
  'suffer',
  'answer',
  'remember',
  'develop',
  'focus',
  'travel',
]);

function shouldDoubleFinalConsonant(base: string): boolean {
  if (CVC_DOUBLE_EXCEPTIONS.has(base)) return false;
  if (base.length < 3 || base.length > 5) return false;
  return /^[^aeiou]*[aeiou][bdgmnprt]$/.test(base);
}

function makeThirdPersonSg(base: string): string {
  if (base === 'be') return 'is';
  if (base === 'have') return 'has';
  if (base === 'do') return 'does';
  if (base === 'go') return 'goes';
  if (/(?:s|sh|ch|x|z|o)$/.test(base)) return `${base}es`;
  if (/[^aeiou]y$/.test(base)) return `${base.slice(0, -1)}ies`;
  return `${base}s`;
}

function makeIng(base: string): string {
  if (base === 'be') return 'being';
  if (base.endsWith('ie')) return `${base.slice(0, -2)}ying`;
  if (base.endsWith('ee') || base.endsWith('ye') || base.endsWith('oe')) {
    return `${base}ing`;
  }
  if (base.endsWith('e')) return `${base.slice(0, -1)}ing`;
  if (shouldDoubleFinalConsonant(base)) return `${base}${base.slice(-1)}ing`;
  return `${base}ing`;
}

function makeRegularPast(base: string): string {
  if (base.endsWith('e')) return `${base}d`;
  if (/[^aeiou]y$/.test(base)) return `${base.slice(0, -1)}ied`;
  if (shouldDoubleFinalConsonant(base)) return `${base}${base.slice(-1)}ed`;
  return `${base}ed`;
}

export function conjugateEnglishVerb(rawInput: string): VerbConjugationResult | null {
  const clean = rawInput
    .trim()
    .toLowerCase()
    .replace(/^to\s+/, '');

  if (!clean || !/^[a-z]{2,24}$/.test(clean)) return null;

  const irreg = IRREGULAR_EN_VERBS[clean];
  const past = irreg ? irreg.past : makeRegularPast(clean);
  const pp = irreg ? irreg.pp : makeRegularPast(clean);
  const ing = makeIng(clean);
  const s3 = makeThirdPersonSg(clean);

  const pronouns = ['I', 'you', 'he / she / it', 'we', 'you (pl.)', 'they'];
  const bePres = ['am', 'are', 'is', 'are', 'are', 'are'];
  const bePast = ['was', 'were', 'was', 'were', 'were', 'were'];
  const havePres = ['have', 'have', 'has', 'have', 'have', 'have'];

  const makeRows = (forms: string[]): ConjugatedForm[] =>
    pronouns.map((p, idx) => ({
      pronoun: p,
      form: forms[idx],
      fullText: `${p.replace(' (pl.)', '')} ${forms[idx]}`,
    }));

  const simplePresentForms =
    clean === 'be'
      ? bePres
      : [clean, clean, s3, clean, clean, clean];

  const simplePastForms =
    clean === 'be'
      ? bePast
      : pronouns.map(() => past);

  const indicativeTenses: ConjugatedTense[] = [
    {
      id: 'en-pres-simple',
      name: 'Simple Present',
      category: 'simple',
      usageRule: 'Habitudes, vérités générales et faits permanents (ajout de -s à he/she/it).',
      example: `Every day, they ${clean}.`,
      forms: makeRows(simplePresentForms),
    },
    {
      id: 'en-pres-cont',
      name: 'Present Continuous',
      category: 'compose',
      usageRule: 'Action en train de se dérouler en ce moment même (am/is/are + -ing).',
      example: `Right now, I am ${ing}.`,
      forms: makeRows(bePres.map((b) => `${b} ${ing}`)),
    },
    {
      id: 'en-pres-perf',
      name: 'Present Perfect',
      category: 'compose',
      usageRule: 'Action passée ayant un résultat ou un lien direct avec le présent (have/has + PP).',
      example: `She has already ${pp}.`,
      forms: makeRows(havePres.map((h) => `${h} ${pp}`)),
    },
    {
      id: 'en-pres-perf-cont',
      name: 'Present Perfect Continuous',
      category: 'compose',
      usageRule: 'Action commencée dans le passé qui dure encore jusqu’au présent.',
      example: `We have been ${ing} for an hour.`,
      forms: makeRows(havePres.map((h) => `${h} been ${ing}`)),
    },
    {
      id: 'en-past-simple',
      name: 'Simple Past (Preterite)',
      category: 'simple',
      usageRule: 'Action achevée à un moment précis du passé (yesterday, last week).',
      example: `Yesterday, I ${simplePastForms[0]}.`,
      forms: makeRows(simplePastForms),
    },
    {
      id: 'en-past-cont',
      name: 'Past Continuous',
      category: 'compose',
      usageRule: 'Action qui était en cours à un moment précis du passé (was/were + -ing).',
      example: `At 8 a.m., they were ${ing}.`,
      forms: makeRows(bePast.map((b) => `${b} ${ing}`)),
    },
    {
      id: 'en-past-perf',
      name: 'Past Perfect',
      category: 'compose',
      usageRule: 'Action antérieure à une autre action déjà passée (had + PP).',
      example: `Before you arrived, I had ${pp}.`,
      forms: makeRows(pronouns.map(() => `had ${pp}`)),
    },
    {
      id: 'en-past-perf-cont',
      name: 'Past Perfect Continuous',
      category: 'compose',
      usageRule: 'Action continue dans le passé avant un autre événement passé.',
      example: `He had been ${ing} all morning.`,
      forms: makeRows(pronouns.map(() => `had been ${ing}`)),
    },
    {
      id: 'en-fut-simple',
      name: 'Simple Future (will)',
      category: 'compose',
      usageRule: 'Décision spontanée, promesse ou prévision future (will + base).',
      example: `Tomorrow, we will ${clean}.`,
      forms: makeRows(pronouns.map(() => `will ${clean}`)),
    },
    {
      id: 'en-fut-cont',
      name: 'Future Continuous',
      category: 'compose',
      usageRule: 'Action qui sera en cours à un moment donné dans le futur.',
      example: `This time next week, I will be ${ing}.`,
      forms: makeRows(pronouns.map(() => `will be ${ing}`)),
    },
    {
      id: 'en-fut-perf',
      name: 'Future Perfect',
      category: 'compose',
      usageRule: 'Action qui sera déjà terminée avant un point précis du futur.',
      example: `By Friday, they will have ${pp}.`,
      forms: makeRows(pronouns.map(() => `will have ${pp}`)),
    },
    {
      id: 'en-fut-perf-cont',
      name: 'Future Perfect Continuous',
      category: 'compose',
      usageRule: 'Durée d’une action continue jusqu’à un repère futur.',
      example: `By noon, she will have been ${ing} for three hours.`,
      forms: makeRows(pronouns.map(() => `will have been ${ing}`)),
    },
  ];

  const conditionalTenses: ConjugatedTense[] = [
    {
      id: 'en-cond-pres',
      name: 'Present Conditional',
      category: 'compose',
      usageRule: 'Hypothèse ou demande polie (would + base verbale).',
      example: `If I had time, I would ${clean}.`,
      forms: makeRows(pronouns.map(() => `would ${clean}`)),
    },
    {
      id: 'en-cond-cont',
      name: 'Conditional Continuous',
      category: 'compose',
      usageRule: 'Action hypothétique en cours (would be + -ing).',
      example: `They would be ${ing} right now.`,
      forms: makeRows(pronouns.map(() => `would be ${ing}`)),
    },
    {
      id: 'en-cond-past',
      name: 'Past Conditional',
      category: 'compose',
      usageRule: 'Regret ou hypothèse irréalisée dans le passé (would have + PP).',
      example: `If she had known, she would have ${pp}.`,
      forms: makeRows(pronouns.map(() => `would have ${pp}`)),
    },
    {
      id: 'en-cond-past-cont',
      name: 'Past Conditional Continuous',
      category: 'compose',
      usageRule: 'Action continue hypothétique dans le passé.',
      example: `I would have been ${ing} all day.`,
      forms: makeRows(pronouns.map(() => `would have been ${ing}`)),
    },
  ];

  const subjunctiveTenses: ConjugatedTense[] = [
    {
      id: 'en-subj-pres',
      name: 'Present Subjunctive',
      category: 'simple',
      usageRule: 'Utilisé après des expressions d’exigence ou de recommandation (base invariable).',
      example: `It is essential that he ${clean} carefully.`,
      forms: makeRows(pronouns.map(() => clean)),
    },
    {
      id: 'en-subj-past',
      name: 'Past Subjunctive (Hypothetical)',
      category: 'simple',
      usageRule: 'Exprime une condition irréelle (« If I were… » ou prétérit modal).',
      example: `If I ${clean === 'be' ? 'were' : past} ready, I would start.`,
      forms: makeRows(
        pronouns.map(() => (clean === 'be' ? 'were' : past))
      ),
    },
  ];

  const imperativeTenses: ConjugatedTense[] = [
    {
      id: 'en-imp-aff',
      name: 'Imperative (Affirmative)',
      category: 'simple',
      usageRule: 'Donner une consigne ou un conseil direct.',
      example: `${clean[0].toUpperCase()}${clean.slice(1)} carefully!`,
      forms: [
        { pronoun: '(you)', form: clean, fullText: clean },
        { pronoun: '(we / let us)', form: `let’s ${clean}`, fullText: `let’s ${clean}` },
      ],
    },
    {
      id: 'en-imp-neg',
      name: 'Imperative (Negative)',
      category: 'compose',
      usageRule: 'Formuler une interdiction ou mise en garde.',
      example: `Do not ${clean} too fast.`,
      forms: [
        { pronoun: '(you)', form: `do not ${clean}`, fullText: `do not ${clean}` },
        { pronoun: '(we)', form: `let’s not ${clean}`, fullText: `let’s not ${clean}` },
      ],
    },
  ];

  const nonFiniteTenses: ConjugatedTense[] = [
    {
      id: 'en-inf-pres',
      name: 'Full Infinitive',
      category: 'simple',
      usageRule: 'Forme de base précédée de « to ».',
      example: `I want to ${clean}.`,
      forms: [{ pronoun: 'Form', form: `to ${clean}`, fullText: `to ${clean}` }],
    },
    {
      id: 'en-inf-perf',
      name: 'Perfect Infinitive',
      category: 'compose',
      usageRule: 'Marque une action antérieure (« to have + PP »).',
      example: `She is glad to have ${pp}.`,
      forms: [{ pronoun: 'Form', form: `to have ${pp}`, fullText: `to have ${pp}` }],
    },
    {
      id: 'en-gerund',
      name: 'Present Participle / Gerund (-ing)',
      category: 'simple',
      usageRule: 'Sert aux temps continus et comme nom verbal.',
      example: `${ing[0].toUpperCase()}${ing.slice(1)} every day helps a lot.`,
      forms: [{ pronoun: 'Form', form: ing, fullText: ing }],
    },
    {
      id: 'en-pp',
      name: 'Past Participle',
      category: 'simple',
      usageRule: 'Utilisé pour les temps Perfect et la voix passive.',
      example: `Past participle: ${pp}.`,
      forms: [{ pronoun: 'Form', form: pp, fullText: pp }],
    },
  ];

  const moods: ConjugatedMood[] = [
    {
      id: 'indicative',
      name: 'Indicative',
      description: 'Les 12 temps principaux de l’anglais (Simple, Continuous, Perfect, Perfect Continuous).',
      tenses: indicativeTenses,
    },
    {
      id: 'conditional',
      name: 'Conditional',
      description: 'Les 4 formes du conditionnel avec « would ».',
      tenses: conditionalTenses,
    },
    {
      id: 'subjunctive',
      name: 'Subjunctive',
      description: 'Le subjonctif de recommandation et d’hypothèse en anglais.',
      tenses: subjunctiveTenses,
    },
    {
      id: 'imperative',
      name: 'Imperative',
      description: 'Consignes directes affirmatives et négatives.',
      tenses: imperativeTenses,
    },
    {
      id: 'non_finite',
      name: 'Infinitive & Participles',
      description: 'Infinitif, gérondif (-ing) et participe passé.',
      tenses: nonFiniteTenses,
    },
  ];

  const notes: string[] = irreg
    ? [`Verbe irrégulier en anglais : base « ${clean} », prétérit « ${past} », participe passé « ${pp} ».`]
    : [`Verbe régulier en anglais : prétérit et participe passé en -ed (« ${past} »).`];

  return {
    infinitive: `to ${clean}`,
    language: 'en',
    groupLabel: irreg ? 'English irregular verb' : 'English regular verb',
    translationFr: irreg?.fr,
    notes,
    moods,
    source: 'local',
  };
}
