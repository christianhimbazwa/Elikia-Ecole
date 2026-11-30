import {
  ConjugatedForm,
  ConjugatedMood,
  ConjugatedTense,
  VerbConjugationResult,
} from '../types/education';

interface StemSpec {
  groupLabel: string;
  auxiliary?: 'avoir' | 'être';
  isImpersonal?: boolean;
  pres: [string, string, string, string, string, string];
  impfStem?: string; // default from pres[3] - 'ons'
  impf?: [string, string, string, string, string, string];
  ps: [string, string, string, string, string, string];
  futStem: string;
  subjStem1?: string; // for je, tu, il, ils (default pres[5] - 'ent')
  subjStem2?: string; // for nous, vous (default pres[3] - 'ons')
  subjPres?: [string, string, string, string, string, string];
  imp?: [string, string, string];
  ppart: string;
  presPart: string;
  notes?: string[];
  translationEn?: string;
}

const H_ASPIRE_VERBS = new Set([
  'haïr',
  'haleter',
  'hanter',
  'happer',
  'harceler',
  'hâter',
  'hausser',
  'heurter',
  'hisser',
  'hocher',
  'huer',
  'hurler',
]);

const ETRE_AUXILIARY_VERBS = new Set([
  'aller',
  'arriver',
  'décéder',
  'descendre',
  'devenir',
  'entrer',
  'intervenir',
  'monter',
  'mourir',
  'naître',
  'partir',
  'parvenir',
  'passer',
  'redescendre',
  'remonter',
  'rentrer',
  'repartir',
  'rester',
  'retomber',
  'retourner',
  'revenir',
  'sortir',
  'survenir',
  'tomber',
  'venir',
]);

const DOUBLE_CONSONANT_ER = new Set([
  'appeler',
  'rappeler',
  'interpeller',
  'épeler',
  'jeter',
  'rejeter',
  'projeter',
  'feuilleter',
  'cacheter',
  'étiqueter',
  'renouveler',
  'chanceler',
  'étinceler',
  'niveler',
]);

const SECOND_GROUP_IR = new Set([
  'finir',
  'choisir',
  'réussir',
  'agir',
  'réagir',
  'bâtir',
  'grandir',
  'guérir',
  'obéir',
  'désobéir',
  'réfléchir',
  'remplir',
  'accomplir',
  'réunir',
  'unir',
  'saisir',
  'nourrir',
  'punir',
  'applaudir',
  'fleurir',
  'rougir',
  'vieillir',
  'rajeunir',
  'avertir',
  'divertir',
  'convertir',
  'définir',
  'établir',
  'rétablir',
  'fournir',
  'garantir',
  'investir',
  'jouir',
  'maigrir',
  'grossir',
  'mincir',
  'ralentir',
  'élargir',
  'enrichir',
  'trahir',
  'périr',
  'gémir',
  'frémir',
  'rugir',
  'bénir',
  'adoucir',
  'affaiblir',
  'alourdir',
  'aplanir',
  'approfondir',
  'assainir',
  'assombrir',
  'attendrir',
  'atterrir',
  'brandir',
  'chérir',
  'compatir',
  'démolir',
  'durcir',
  'éblouir',
  'éclaircir',
  'embellir',
  'enfouir',
  'engloutir',
  'envahir',
  'épanouir',
  'faiblir',
  'franchir',
  'gravir',
  'jaillir',
  'languir',
  'moisir',
  'munir',
  'noircir',
  'pâlir',
  'polir',
  'pourrir',
  'ramollir',
  'ravir',
  'refroidir',
  'réjouir',
  'resplendir',
  'retentir',
  'rétrécir',
  'rôtir',
  'salir',
  'subir',
  'surgir',
  'ternir',
  'tiédir',
  'verdir',
  'vernir',
  'vomir',
  'haïr',
]);

const EXACT_IRREGULAR_SPECS: Record<string, StemSpec> = {
  être: {
    groupLabel: 'Auxiliaire (3e groupe)',
    auxiliary: 'avoir',
    pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    impfStem: 'ét',
    ps: ['fus', 'fus', 'fut', 'fûmes', 'fûtes', 'furent'],
    futStem: 'ser',
    subjPres: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
    imp: ['sois', 'soyons', 'soyez'],
    ppart: 'été',
    presPart: 'étant',
    translationEn: 'to be',
    notes: [
      'Auxiliaire fondamental : ses temps composés se conjuguent avec « avoir » (j’ai été).',
      'Le participe passé « été » est toujours invariable.',
    ],
  },
  avoir: {
    groupLabel: 'Auxiliaire (3e groupe)',
    auxiliary: 'avoir',
    pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    impfStem: 'av',
    ps: ['eus', 'eus', 'eut', 'eûmes', 'eûtes', 'eurent'],
    futStem: 'aur',
    subjPres: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
    imp: ['aie', 'ayons', 'ayez'],
    ppart: 'eu',
    presPart: 'ayant',
    translationEn: 'to have',
    notes: [
      'Auxiliaire principal de la langue française (j’ai eu, j’avais eu).',
      'Au subjonctif présent : « que j’aie, que nous ayons, qu’ils aient ».',
    ],
  },
  aller: {
    groupLabel: '3e groupe (verbe irrégulier)',
    auxiliary: 'être',
    pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    impfStem: 'all',
    ps: ['allai', 'allas', 'alla', 'allâmes', 'allâtes', 'allèrent'],
    futStem: 'ir',
    subjPres: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
    imp: ['va', 'allons', 'allez'],
    ppart: 'allé',
    presPart: 'allant',
    translationEn: 'to go',
    notes: [
      'Bien qu’il se termine en -er, « aller » appartient au 3e groupe.',
      'Il utilise l’auxiliaire « être » aux temps composés (je suis allé).',
      'À l’impératif : « va » sans -s (sauf « vas-y »).',
    ],
  },
  faire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    impfStem: 'fais',
    ps: ['fis', 'fis', 'fit', 'fîmes', 'fîtes', 'firent'],
    futStem: 'fer',
    subjPres: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
    imp: ['fais', 'faisons', 'faites'],
    ppart: 'fait',
    presPart: 'faisant',
    translationEn: 'to do / to make',
    notes: [
      '2e personne du pluriel au présent et à l’impératif : « vous faites » (et non *faisez).',
      'Futur et conditionnel sur le radical « fer- » (je ferai, je ferais).',
    ],
  },
  dire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
    impfStem: 'dis',
    ps: ['dis', 'dis', 'dit', 'dîmes', 'dîtes', 'dirent'],
    futStem: 'dir',
    subjStem1: 'dis',
    subjStem2: 'dis',
    imp: ['dis', 'disons', 'dites'],
    ppart: 'dit',
    presPart: 'disant',
    translationEn: 'to say / to tell',
    notes: [
      '2e personne du pluriel au présent et à l’impératif : « vous dites » (comme « redire »).',
      'Attention : « interdire », « prédire » et « contredire » font « -disez ».',
    ],
  },
  pouvoir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
    impfStem: 'pouv',
    ps: ['pus', 'pus', 'put', 'pûmes', 'pûtes', 'purent'],
    futStem: 'pourr',
    subjPres: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
    imp: ['—', '—', '—'],
    ppart: 'pu',
    presPart: 'pouvant',
    translationEn: 'can / to be able to',
    notes: [
      'Forme soutenue interrogative : « puis-je ? » (et non *peux-je).',
      'Double r au futur et au conditionnel : « je pourrai », « je pourrais ».',
      'Le verbe « pouvoir » ne s’emploie pas à l’impératif.',
    ],
  },
  vouloir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
    impfStem: 'voul',
    ps: ['voulus', 'voulus', 'voulut', 'voulûmes', 'voulûtes', 'voulurent'],
    futStem: 'voudr',
    subjPres: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'],
    imp: ['veuille', 'voulons', 'veuillez'],
    ppart: 'voulu',
    presPart: 'voulant',
    translationEn: 'to want',
    notes: [
      'L’impératif courant de politesse est « veuillez » (ex. Veuillez patienter).',
      'Participe passé « voulu » invariable lorsqu’il précède un infinitif sous-entendu.',
    ],
  },
  devoir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
    impfStem: 'dev',
    ps: ['dus', 'dus', 'dut', 'dûmes', 'dûtes', 'durent'],
    futStem: 'devr',
    subjPres: ['doive', 'doives', 'doive', 'devions', 'deviez', 'doivent'],
    imp: ['dois', 'devons', 'devez'],
    ppart: 'dû',
    presPart: 'devant',
    translationEn: 'must / to have to / to owe',
    notes: [
      'Le participe passé masculin singulier prend un accent circonflexe : « dû » (mais « due, dus, dues » sans accent).',
    ],
  },
  savoir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
    impfStem: 'sav',
    ps: ['sus', 'sus', 'sut', 'sûmes', 'sûtes', 'surent'],
    futStem: 'saur',
    subjPres: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
    imp: ['sache', 'sachons', 'sachez'],
    ppart: 'su',
    presPart: 'sachant',
    translationEn: 'to know',
    notes: [
      'Impératif et participe présent irréguliers sur le radical « sach- » : « sache, sachons, sachez », « sachant ».',
    ],
  },
  voir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
    impfStem: 'voy',
    ps: ['vis', 'vis', 'vit', 'vîmes', 'vîtes', 'virent'],
    futStem: 'verr',
    subjPres: ['voie', 'voies', 'voie', 'voyions', 'voyiez', 'voient'],
    imp: ['vois', 'voyons', 'voyez'],
    ppart: 'vu',
    presPart: 'voyant',
    translationEn: 'to see',
    notes: [
      'Double r au futur et au conditionnel : « je verrai », « je verrais » (sauf « prévoir » : je prévoirai).',
    ],
  },
  prévoir: {
    groupLabel: '3e groupe (modèle voir, futur régulier)',
    auxiliary: 'avoir',
    pres: ['prévois', 'prévois', 'prévoit', 'prévoyons', 'prévoyez', 'prévoient'],
    impfStem: 'prévoy',
    ps: ['prévis', 'prévis', 'prévit', 'prévîmes', 'prévîtes', 'prévirent'],
    futStem: 'prévoir',
    subjPres: ['prévoie', 'prévoies', 'prévoie', 'prévoyions', 'prévoyiez', 'prévoient'],
    imp: ['prévois', 'prévoyons', 'prévoyez'],
    ppart: 'prévu',
    presPart: 'prévoyant',
    translationEn: 'to foresee / to plan',
    notes: ['À la différence de « voir », son futur est régulier : « je prévoirai ».'],
  },
  pourvoir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['pourvois', 'pourvois', 'pourvoit', 'pourvoyons', 'pourvoyez', 'pourvoient'],
    impfStem: 'pourvoy',
    ps: ['pourvus', 'pourvus', 'pourvut', 'pourvûmes', 'pourvûtes', 'pourvurent'],
    futStem: 'pourvoir',
    subjPres: ['pourvoie', 'pourvoies', 'pourvoie', 'pourvoyions', 'pourvoyiez', 'pourvoient'],
    imp: ['pourvois', 'pourvoyons', 'pourvoyez'],
    ppart: 'pourvu',
    presPart: 'pourvoyant',
    translationEn: 'to provide',
  },
  valoir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['vaux', 'vaux', 'vaut', 'valons', 'valez', 'valent'],
    impfStem: 'val',
    ps: ['valus', 'valus', 'valut', 'valûmes', 'valûtes', 'valurent'],
    futStem: 'vaudr',
    subjPres: ['vaille', 'vailles', 'vaille', 'valions', 'valiez', 'vaillent'],
    imp: ['vaux', 'valons', 'valez'],
    ppart: 'valu',
    presPart: 'valant',
    translationEn: 'to be worth',
  },
  falloir: {
    groupLabel: '3e groupe (verbe impersonnel)',
    auxiliary: 'avoir',
    isImpersonal: true,
    pres: ['—', '—', 'faut', '—', '—', '—'],
    impf: ['—', '—', 'fallait', '—', '—', '—'],
    ps: ['—', '—', 'fallut', '—', '—', '—'],
    futStem: 'faudr',
    subjPres: ['—', '—', 'faille', '—', '—', '—'],
    imp: ['—', '—', '—'],
    ppart: 'fallu',
    presPart: 'fallant',
    translationEn: 'to be necessary (must)',
    notes: ['Verbe strictement impersonnel : se conjugue uniquement à la 3e personne du singulier (« il »).'],
  },
  pleuvoir: {
    groupLabel: '3e groupe (verbe impersonnel)',
    auxiliary: 'avoir',
    isImpersonal: true,
    pres: ['—', '—', 'pleut', '—', '—', 'pleuvent'],
    impf: ['—', '—', 'pleuvait', '—', '—', 'pleuvaient'],
    ps: ['—', '—', 'plut', '—', '—', 'plurent'],
    futStem: 'pleuvr',
    subjPres: ['—', '—', 'pleuve', '—', '—', 'pleuvent'],
    imp: ['—', '—', '—'],
    ppart: 'plu',
    presPart: 'pleuvant',
    translationEn: 'to rain',
    notes: ['Employé surtout à la 3e personne du singulier (« il pleut »), parfois au pluriel au sens figuré.'],
  },
  mourir: {
    groupLabel: '3e groupe',
    auxiliary: 'être',
    pres: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'],
    impfStem: 'mour',
    ps: ['mourus', 'mourus', 'mourut', 'mourûmes', 'mourûtes', 'moururent'],
    futStem: 'mourr',
    subjPres: ['meure', 'meures', 'meure', 'mourions', 'mouriez', 'meurent'],
    imp: ['meurs', 'mourons', 'mourez'],
    ppart: 'mort',
    presPart: 'mourant',
    translationEn: 'to die',
    notes: [
      'Prend deux r au futur et au conditionnel : « je mourrai » (ne pas confondre avec l’imparfait « je mourais »).',
      'Se conjugue avec l’auxiliaire « être » aux temps composés.',
    ],
  },
  courir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'],
    impfStem: 'cour',
    ps: ['courus', 'courus', 'courut', 'courûmes', 'courûtes', 'coururent'],
    futStem: 'courr',
    subjPres: ['coure', 'coures', 'coure', 'courions', 'couriez', 'courent'],
    imp: ['cours', 'courons', 'courez'],
    ppart: 'couru',
    presPart: 'courant',
    translationEn: 'to run',
    notes: ['Double r au futur et au conditionnel : « je courrai », « je courrais ».'],
  },
  naître: {
    groupLabel: '3e groupe',
    auxiliary: 'être',
    pres: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'],
    impfStem: 'naiss',
    ps: ['naquis', 'naquis', 'naquit', 'naquîmes', 'naquîtes', 'naquirent'],
    futStem: 'naîtr',
    subjPres: ['naisse', 'naisses', 'naisse', 'naissions', 'naissiez', 'naissent'],
    imp: ['nais', 'naissons', 'naissez'],
    ppart: 'né',
    presPart: 'naissant',
    translationEn: 'to be born',
    notes: ['Accent circonflexe à « il naît » (et devant t : « je naîtrai »). Auxiliaire « être ».'],
  },
  croire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'],
    impfStem: 'croy',
    ps: ['crus', 'crus', 'crut', 'crûmes', 'crûtes', 'crurent'],
    futStem: 'croir',
    subjPres: ['croie', 'croies', 'croie', 'croyions', 'croyiez', 'croient'],
    imp: ['crois', 'croyons', 'croyez'],
    ppart: 'cru',
    presPart: 'croyant',
    translationEn: 'to believe',
  },
  boire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'],
    impfStem: 'buv',
    ps: ['bus', 'bus', 'but', 'bûmes', 'bûtes', 'burent'],
    futStem: 'boir',
    subjPres: ['boive', 'boives', 'boive', 'buvions', 'buviez', 'boivent'],
    imp: ['bois', 'buvons', 'buvez'],
    ppart: 'bu',
    presPart: 'buvant',
    translationEn: 'to drink',
  },
  lire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
    impfStem: 'lis',
    ps: ['lus', 'lus', 'lut', 'lûmes', 'lûtes', 'lurent'],
    futStem: 'lir',
    subjPres: ['lise', 'lises', 'lise', 'lisions', 'lisiez', 'lisent'],
    imp: ['lis', 'lisons', 'lisez'],
    ppart: 'lu',
    presPart: 'lisant',
    translationEn: 'to read',
  },
  écrire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
    impfStem: 'écriv',
    ps: ['écrivis', 'écrivis', 'écrivit', 'écrivîmes', 'écrivîtes', 'écrivirent'],
    futStem: 'écrir',
    subjPres: ['écrive', 'écrives', 'écrive', 'écrivions', 'écriviez', 'écrivent'],
    imp: ['écris', 'écrivons', 'écrivez'],
    ppart: 'écrit',
    presPart: 'écrivant',
    translationEn: 'to write',
  },
  vivre: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'],
    impfStem: 'viv',
    ps: ['vécus', 'vécus', 'vécut', 'vécûmes', 'vécûtes', 'vécurent'],
    futStem: 'vivr',
    subjPres: ['vive', 'vives', 'vive', 'vivions', 'viviez', 'vivent'],
    imp: ['vis', 'vivons', 'vivez'],
    ppart: 'vécu',
    presPart: 'vivant',
    translationEn: 'to live',
  },
  suivre: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'],
    impfStem: 'suiv',
    ps: ['suivis', 'suivis', 'suivit', 'suivîmes', 'suivîtes', 'suivirent'],
    futStem: 'suivr',
    subjPres: ['suive', 'suives', 'suive', 'suivions', 'suiviez', 'suivent'],
    imp: ['suis', 'suivons', 'suivez'],
    ppart: 'suivi',
    presPart: 'suivant',
    translationEn: 'to follow',
  },
  rire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['ris', 'ris', 'rit', 'rions', 'riez', 'rient'],
    impfStem: 'ri',
    ps: ['ris', 'ris', 'rit', 'rîmes', 'rîtes', 'rirent'],
    futStem: 'rir',
    subjPres: ['rie', 'ries', 'rie', 'riions', 'riiez', 'rient'],
    imp: ['ris', 'rions', 'riez'],
    ppart: 'ri',
    presPart: 'riant',
    translationEn: 'to laugh',
    notes: ['Le participe passé « ri » est toujours invariable. Double i à « nous riions ».'],
  },
  plaire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['plais', 'plais', 'plaît', 'plaisons', 'plaisez', 'plaisent'],
    impfStem: 'plais',
    ps: ['plus', 'plus', 'plut', 'plûmes', 'plûtes', 'plurent'],
    futStem: 'plair',
    subjPres: ['plaise', 'plaises', 'plaise', 'plaisions', 'plaisiez', 'plaisent'],
    imp: ['plais', 'plaisons', 'plaisez'],
    ppart: 'plu',
    presPart: 'plaisant',
    translationEn: 'to please',
  },
  taire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['tais', 'tais', 'tait', 'taisons', 'taisez', 'taisent'],
    impfStem: 'tais',
    ps: ['tus', 'tus', 'tut', 'tûmes', 'tûtes', 'turent'],
    futStem: 'tair',
    subjPres: ['taise', 'taises', 'taise', 'taisions', 'taisiez', 'taisent'],
    imp: ['tais', 'taisons', 'taisez'],
    ppart: 'tu',
    presPart: 'taisant',
    translationEn: 'to keep quiet',
  },
  fuir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['fuis', 'fuis', 'fuit', 'fuyons', 'fuyez', 'fuient'],
    impfStem: 'fuy',
    ps: ['fuis', 'fuis', 'fuit', 'fuîmes', 'fuîtes', 'fuirent'],
    futStem: 'fuir',
    subjPres: ['fuie', 'fuies', 'fuie', 'fuyions', 'fuyiez', 'fuient'],
    imp: ['fuis', 'fuyons', 'fuyez'],
    ppart: 'fui',
    presPart: 'fuyant',
    translationEn: 'to flee',
  },
  vaincre: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['vaincs', 'vaincs', 'vainc', 'vainquons', 'vainquez', 'vainquent'],
    impfStem: 'vainqu',
    ps: ['vainquis', 'vainquis', 'vainquit', 'vainquîmes', 'vainquîtes', 'vainquirent'],
    futStem: 'vaincr',
    subjPres: ['vainque', 'vainques', 'vainque', 'vainquions', 'vainquiez', 'vainquent'],
    imp: ['vaincs', 'vainquons', 'vainquez'],
    ppart: 'vaincu',
    presPart: 'vainquant',
    translationEn: 'to defeat / to overcome',
    notes: ['Le c devient qu devant toutes les voyelles sauf u (« il vainc », mais « nous vainquons »).'],
  },
  résoudre: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['résous', 'résous', 'résout', 'résolvons', 'résolvez', 'résolvent'],
    impfStem: 'résolv',
    ps: ['résolus', 'résolus', 'résolut', 'résolûmes', 'résolûtes', 'résolurent'],
    futStem: 'résoudr',
    subjPres: ['résolve', 'résolves', 'résolve', 'résolvions', 'résolviez', 'résolvent'],
    imp: ['résous', 'résolvons', 'résolvez'],
    ppart: 'résolu',
    presPart: 'résolvant',
    translationEn: 'to solve / to resolve',
  },
  coudre: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['couds', 'couds', 'coud', 'cousons', 'cousez', 'cousent'],
    impfStem: 'cous',
    ps: ['cousis', 'cousis', 'cousit', 'cousîmes', 'cousîtes', 'cousirent'],
    futStem: 'coudr',
    subjPres: ['couse', 'couses', 'couse', 'cousions', 'cousiez', 'cousent'],
    imp: ['couds', 'cousons', 'cousez'],
    ppart: 'cousu',
    presPart: 'cousant',
    translationEn: 'to sew',
  },
  moudre: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['mouds', 'mouds', 'moud', 'moulons', 'moulez', 'moulent'],
    impfStem: 'moul',
    ps: ['moulus', 'moulus', 'moulut', 'moulûmes', 'moulûtes', 'moulurent'],
    futStem: 'moudr',
    subjPres: ['moule', 'moules', 'moule', 'moulions', 'mouliez', 'moulent'],
    imp: ['mouds', 'moulons', 'moulez'],
    ppart: 'moulu',
    presPart: 'moulant',
    translationEn: 'to grind',
  },
  asseoir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'],
    impfStem: 'assey',
    ps: ['assis', 'assis', 'assit', 'assîmes', 'assîtes', 'assirent'],
    futStem: 'assiér',
    subjPres: ['asseye', 'asseyes', 'asseye', 'asseyions', 'asseyiez', 'asseyent'],
    imp: ['assieds', 'asseyons', 'asseyez'],
    ppart: 'assis',
    presPart: 'asseyant',
    translationEn: 'to sit',
    notes: ['Il existe aussi une 2e forme régulière en « assois / assoyons / assoirai ».'],
  },
  bouillir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['bous', 'bous', 'bout', 'bouillons', 'bouillez', 'bouillent'],
    impfStem: 'bouill',
    ps: ['bouillis', 'bouillis', 'bouillit', 'bouillîmes', 'bouillîtes', 'bouillirent'],
    futStem: 'bouillir',
    subjPres: ['bouille', 'bouilles', 'bouille', 'bouillions', 'bouilliez', 'bouillent'],
    imp: ['bous', 'bouillons', 'bouillez'],
    ppart: 'bouilli',
    presPart: 'bouillant',
    translationEn: 'to boil',
  },
  suffire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['suffis', 'suffis', 'suffit', 'suffisons', 'suffisez', 'suffisent'],
    impfStem: 'suffis',
    ps: ['suffis', 'suffis', 'suffit', 'suffîmes', 'suffîtes', 'suffirent'],
    futStem: 'suffir',
    subjPres: ['suffise', 'suffises', 'suffise', 'suffisions', 'suffisiez', 'suffisent'],
    imp: ['suffis', 'suffisons', 'suffisez'],
    ppart: 'suffi',
    presPart: 'suffisant',
    translationEn: 'to suffice / to be enough',
  },
  nuire: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['nuis', 'nuis', 'nuit', 'nuisons', 'nuisez', 'nuisent'],
    impfStem: 'nuis',
    ps: ['nuisis', 'nuisis', 'nuisit', 'nuisîmes', 'nuisîtes', 'nuisirent'],
    futStem: 'nuir',
    subjPres: ['nuise', 'nuises', 'nuise', 'nuisions', 'nuisiez', 'nuisent'],
    imp: ['nuis', 'nuisons', 'nuisez'],
    ppart: 'nui',
    presPart: 'nuisant',
    translationEn: 'to harm',
  },
  haïr: {
    groupLabel: '2e groupe (particularité du tréma)',
    auxiliary: 'avoir',
    pres: ['hais', 'hais', 'hait', 'haïssons', 'haïssez', 'haïssent'],
    impfStem: 'haïss',
    ps: ['haïs', 'haïs', 'haït', 'haïmes', 'haïtes', 'haïrent'],
    futStem: 'haïr',
    subjPres: ['haïsse', 'haïsses', 'haïsse', 'haïssions', 'haïssiez', 'haïssent'],
    imp: ['hais', 'haïssons', 'haïssez'],
    ppart: 'haï',
    presPart: 'haïssant',
    translationEn: 'to hate',
    notes: ['Le tréma disparaît aux trois personnes du singulier du présent (« je hais, tu hais, il hait »).'],
  },
  maudire: {
    groupLabel: '3e groupe (modèle mixte)',
    auxiliary: 'avoir',
    pres: ['maudis', 'maudis', 'maudit', 'maudissons', 'maudissez', 'maudissent'],
    impfStem: 'maudiss',
    ps: ['maudis', 'maudis', 'maudit', 'maudîmes', 'maudîtes', 'maudirent'],
    futStem: 'maudir',
    subjPres: ['maudisse', 'maudisses', 'maudisse', 'maudissions', 'maudissiez', 'maudissent'],
    imp: ['maudis', 'maudissons', 'maudissez'],
    ppart: 'maudit',
    presPart: 'maudissant',
    translationEn: 'to curse',
  },
  vêtir: {
    groupLabel: '3e groupe',
    auxiliary: 'avoir',
    pres: ['vêts', 'vêts', 'vêt', 'vêtons', 'vêtez', 'vêtent'],
    impfStem: 'vêt',
    ps: ['vêtis', 'vêtis', 'vêtit', 'vêtîmes', 'vêtîtes', 'vêtirent'],
    futStem: 'vêtir',
    subjPres: ['vête', 'vêtes', 'vête', 'vêtions', 'vêtiez', 'vêtent'],
    imp: ['vêts', 'vêtons', 'vêtez'],
    ppart: 'vêtu',
    presPart: 'vêtant',
    translationEn: 'to dress / to clothe',
  },
};

function conjugateSuffixModel(verb: string): StemSpec | null {
  if (EXACT_IRREGULAR_SPECS[verb]) {
    return EXACT_IRREGULAR_SPECS[verb];
  }

  // Modèles avec préfixes pour le 3e groupe
  if (verb.endsWith('venir')) {
    const p = verb.slice(0, -5);
    const aux: 'avoir' | 'être' =
      verb === 'venir' ||
      verb === 'revenir' ||
      verb === 'devenir' ||
      verb === 'parvenir' ||
      verb === 'intervenir' ||
      verb === 'survenir' ||
      verb === 'advenir'
        ? 'être'
        : 'avoir';
    return {
      groupLabel: '3e groupe (modèle venir)',
      auxiliary: aux,
      pres: [`${p}viens`, `${p}viens`, `${p}vient`, `${p}venons`, `${p}venez`, `${p}viennent`],
      impfStem: `${p}ven`,
      ps: [`${p}vins`, `${p}vins`, `${p}vint`, `${p}vînmes`, `${p}vîntes`, `${p}vinrent`],
      futStem: `${p}viendr`,
      subjPres: [`${p}vienne`, `${p}viennes`, `${p}vienne`, `${p}venions`, `${p}veniez`, `${p}viennent`],
      imp: [`${p}viens`, `${p}venons`, `${p}venez`],
      ppart: `${p}venu`,
      presPart: `${p}venant`,
    };
  }

  if (verb.endsWith('tenir')) {
    const p = verb.slice(0, -5);
    return {
      groupLabel: '3e groupe (modèle tenir)',
      auxiliary: 'avoir',
      pres: [`${p}tiens`, `${p}tiens`, `${p}tient`, `${p}tenons`, `${p}tenez`, `${p}tiennent`],
      impfStem: `${p}ten`,
      ps: [`${p}tins`, `${p}tins`, `${p}tint`, `${p}tînmes`, `${p}tîntes`, `${p}tinrent`],
      futStem: `${p}tiendr`,
      subjPres: [`${p}tienne`, `${p}tiennes`, `${p}tienne`, `${p}tenions`, `${p}teniez`, `${p}tiennent`],
      imp: [`${p}tiens`, `${p}tenons`, `${p}tenez`],
      ppart: `${p}tenu`,
      presPart: `${p}tenant`,
    };
  }

  if (verb.endsWith('prendre')) {
    const p = verb.slice(0, -7);
    return {
      groupLabel: '3e groupe (modèle prendre)',
      auxiliary: 'avoir',
      pres: [`${p}prends`, `${p}prends`, `${p}prend`, `${p}prenons`, `${p}prenez`, `${p}prennent`],
      impfStem: `${p}pren`,
      ps: [`${p}pris`, `${p}pris`, `${p}prit`, `${p}prîmes`, `${p}prîtes`, `${p}prirent`],
      futStem: `${p}prendr`,
      subjPres: [`${p}prenne`, `${p}prennes`, `${p}prenne`, `${p}prenions`, `${p}preniez`, `${p}prennent`],
      imp: [`${p}prends`, `${p}prenons`, `${p}prenez`],
      ppart: `${p}pris`,
      presPart: `${p}prenant`,
    };
  }

  if (verb.endsWith('mettre')) {
    const p = verb.slice(0, -6);
    return {
      groupLabel: '3e groupe (modèle mettre)',
      auxiliary: 'avoir',
      pres: [`${p}mets`, `${p}mets`, `${p}met`, `${p}mettons`, `${p}mettez`, `${p}mettent`],
      impfStem: `${p}mett`,
      ps: [`${p}mis`, `${p}mis`, `${p}mit`, `${p}mîmes`, `${p}mîtes`, `${p}mirent`],
      futStem: `${p}mettr`,
      subjPres: [`${p}mette`, `${p}mettes`, `${p}mette`, `${p}mettions`, `${p}mettiez`, `${p}mettent`],
      imp: [`${p}mets`, `${p}mettons`, `${p}mettez`],
      ppart: `${p}mis`,
      presPart: `${p}mettant`,
    };
  }

  if (verb.endsWith('battre')) {
    const p = verb.slice(0, -6);
    return {
      groupLabel: '3e groupe (modèle battre)',
      auxiliary: 'avoir',
      pres: [`${p}bats`, `${p}bats`, `${p}bat`, `${p}battons`, `${p}battez`, `${p}battent`],
      impfStem: `${p}batt`,
      ps: [`${p}battis`, `${p}battis`, `${p}battit`, `${p}battîmes`, `${p}battîtes`, `${p}battirent`],
      futStem: `${p}battr`,
      subjPres: [`${p}batte`, `${p}battes`, `${p}batte`, `${p}battions`, `${p}battiez`, `${p}battent`],
      imp: [`${p}bats`, `${p}battons`, `${p}battez`],
      ppart: `${p}battu`,
      presPart: `${p}battant`,
    };
  }

  if (verb.endsWith('uire') && verb !== 'luire' && verb !== 'reluire') {
    const p = verb.slice(0, -4);
    return {
      groupLabel: '3e groupe (modèle conduire)',
      auxiliary: 'avoir',
      pres: [`${p}uis`, `${p}uis`, `${p}uit`, `${p}uisons`, `${p}uisez`, `${p}uisent`],
      impfStem: `${p}uis`,
      ps: [`${p}uisis`, `${p}uisis`, `${p}uisit`, `${p}uisîmes`, `${p}uisîtes`, `${p}uisirent`],
      futStem: `${p}uir`,
      subjPres: [`${p}uise`, `${p}uises`, `${p}uise`, `${p}uisions`, `${p}uisiez`, `${p}uisent`],
      imp: [`${p}uis`, `${p}uisons`, `${p}uisez`],
      ppart: `${p}uit`,
      presPart: `${p}uisant`,
    };
  }

  if (verb.endsWith('cevoir')) {
    const p = verb.slice(0, -6);
    return {
      groupLabel: '3e groupe (modèle recevoir)',
      auxiliary: 'avoir',
      pres: [`${p}çois`, `${p}çois`, `${p}çoit`, `${p}cevons`, `${p}cevez`, `${p}çoivent`],
      impfStem: `${p}cev`,
      ps: [`${p}çus`, `${p}çus`, `${p}çut`, `${p}çûmes`, `${p}çûtes`, `${p}çurent`],
      futStem: `${p}cevr`,
      subjPres: [`${p}çoive`, `${p}çoives`, `${p}çoive`, `${p}cevions`, `${p}ceviez`, `${p}çoivent`],
      imp: [`${p}çois`, `${p}cevons`, `${p}cevez`],
      ppart: `${p}çu`,
      presPart: `${p}cevant`,
      notes: ['Prend une cédille (ç) devant o et u pour conserver le son /s/.'],
    };
  }

  if (verb.endsWith('crire')) {
    const p = verb.slice(0, -5);
    return {
      groupLabel: '3e groupe (modèle écrire)',
      auxiliary: 'avoir',
      pres: [`${p}cris`, `${p}cris`, `${p}crit`, `${p}crivons`, `${p}crivez`, `${p}crivent`],
      impfStem: `${p}criv`,
      ps: [`${p}crivis`, `${p}crivis`, `${p}crivit`, `${p}crivîmes`, `${p}crivîtes`, `${p}crivirent`],
      futStem: `${p}crir`,
      subjPres: [`${p}crive`, `${p}crives`, `${p}crive`, `${p}crivions`, `${p}criviez`, `${p}crivent`],
      imp: [`${p}cris`, `${p}crivons`, `${p}crivez`],
      ppart: `${p}crit`,
      presPart: `${p}crivant`,
    };
  }

  if (
    verb.endsWith('ouvrir') ||
    verb.endsWith('offrir') ||
    verb.endsWith('souffrir')
  ) {
    const p = verb.slice(0, -2); // ex: ouvr, couvr, offr, souffr
    return {
      groupLabel: '3e groupe (modèle ouvrir / offrir)',
      auxiliary: 'avoir',
      pres: [`${p}e`, `${p}es`, `${p}e`, `${p}ons`, `${p}ez`, `${p}ent`],
      impfStem: p,
      ps: [`${p}is`, `${p}is`, `${p}it`, `${p}îmes`, `${p}îtes`, `${p}irent`],
      futStem: `${p}ir`,
      subjPres: [`${p}e`, `${p}es`, `${p}e`, `${p}ions`, `${p}iez`, `${p}ent`],
      imp: [`${p}e`, `${p}ons`, `${p}ez`],
      ppart: `${p.slice(0, -1)}ert`,
      presPart: `${p}ant`,
      notes: ['Bien que terminé en -ir, il se conjugue au présent comme un verbe du 1er groupe (-e, -es, -e).'],
    };
  }

  if (verb.endsWith('cueillir')) {
    const p = verb.slice(0, -2); // cueill, accueill, recueill
    return {
      groupLabel: '3e groupe (modèle cueillir)',
      auxiliary: 'avoir',
      pres: [`${p}e`, `${p}es`, `${p}e`, `${p}ons`, `${p}ez`, `${p}ent`],
      impfStem: p,
      ps: [`${p}is`, `${p}is`, `${p}it`, `${p}îmes`, `${p}îtes`, `${p}irent`],
      futStem: `${p}er`,
      subjPres: [`${p}e`, `${p}es`, `${p}e`, `${p}ions`, `${p}iez`, `${p}ent`],
      imp: [`${p}e`, `${p}ons`, `${p}ez`],
      ppart: `${p}i`,
      presPart: `${p}ant`,
    };
  }

  if (verb.endsWith('quérir')) {
    const p = verb.slice(0, -6);
    return {
      groupLabel: '3e groupe (modèle acquérir)',
      auxiliary: 'avoir',
      pres: [`${p}quiers`, `${p}quiers`, `${p}quiert`, `${p}quérons`, `${p}quérez`, `${p}quièrent`],
      impfStem: `${p}quér`,
      ps: [`${p}quis`, `${p}quis`, `${p}quit`, `${p}quîmes`, `${p}quîtes`, `${p}quirent`],
      futStem: `${p}querr`,
      subjPres: [`${p}quière`, `${p}quières`, `${p}quière`, `${p}quérions`, `${p}quériez`, `${p}quièrent`],
      imp: [`${p}quiers`, `${p}quérons`, `${p}quérez`],
      ppart: `${p}quis`,
      presPart: `${p}quérant`,
    };
  }

  if (
    verb.endsWith('aindre') ||
    verb.endsWith('eindre') ||
    verb.endsWith('oindre')
  ) {
    const p = verb.slice(0, -3); // crain, pein, join
    return {
      groupLabel: '3e groupe (verbe en -indre)',
      auxiliary: 'avoir',
      pres: [`${p}s`, `${p}s`, `${p}t`, `${p.slice(0, -1)}gnons`, `${p.slice(0, -1)}gnez`, `${p.slice(0, -1)}gnent`],
      impfStem: `${p.slice(0, -1)}gn`,
      ps: [`${p.slice(0, -1)}gnis`, `${p.slice(0, -1)}gnis`, `${p.slice(0, -1)}gnit`, `${p.slice(0, -1)}gnîmes`, `${p.slice(0, -1)}gnîtes`, `${p.slice(0, -1)}gnirent`],
      futStem: `${p}dr`,
      subjPres: [`${p.slice(0, -1)}gne`, `${p.slice(0, -1)}gnes`, `${p.slice(0, -1)}gne`, `${p.slice(0, -1)}gnions`, `${p.slice(0, -1)}gniez`, `${p.slice(0, -1)}gnent`],
      imp: [`${p}s`, `${p.slice(0, -1)}gnons`, `${p.slice(0, -1)}gnez`],
      ppart: `${p}t`,
      presPart: `${p.slice(0, -1)}gnant`,
      notes: ['Le d disparaît aux trois personnes du singulier du présent (-s, -s, -t) et laisse place à gn au pluriel.'],
    };
  }

  if (verb.endsWith('aître')) {
    const p = verb.slice(0, -5); // conn, par, appar, reconnaîtr
    return {
      groupLabel: '3e groupe (modèle connaître)',
      auxiliary: verb === 'paraître' || verb === 'apparaître' || verb === 'disparaître' ? 'avoir' : 'avoir',
      pres: [`${p}ais`, `${p}ais`, `${p}aît`, `${p}aissons`, `${p}aissez`, `${p}aissent`],
      impfStem: `${p}aiss`,
      ps: [`${p}us`, `${p}us`, `${p}ut`, `${p}ûmes`, `${p}ûtes`, `${p}urent`],
      futStem: `${p}aîtr`,
      subjPres: [`${p}aisse`, `${p}aisses`, `${p}aisse`, `${p}aissions`, `${p}aissiez`, `${p}aissent`],
      imp: [`${p}ais`, `${p}aissons`, `${p}aissez`],
      ppart: `${p}u`,
      presPart: `${p}aissant`,
    };
  }

  if (
    verb === 'partir' ||
    verb === 'repartir' ||
    verb === 'sortir' ||
    verb === 'ressortir' ||
    verb === 'dormir' ||
    verb === 'endormir' ||
    verb === 'mentir' ||
    verb === 'sentir' ||
    verb === 'ressentir' ||
    verb === 'consentir' ||
    verb === 'servir' ||
    verb === 'desservir'
  ) {
    const base = verb.slice(0, -2); // part, sort, dorm, ment, sent, serv
    const singStem = base.slice(0, -1); // par, sor, dor, men, sen, ser
    const aux: 'avoir' | 'être' =
      verb === 'partir' || verb === 'repartir' || verb === 'sortir' || verb === 'ressortir'
        ? 'être'
        : 'avoir';
    return {
      groupLabel: '3e groupe (modèle partir / servir)',
      auxiliary: aux,
      pres: [`${singStem}s`, `${singStem}s`, `${singStem}t`, `${base}ons`, `${base}ez`, `${base}ent`],
      impfStem: base,
      ps: [`${base}is`, `${base}is`, `${base}it`, `${base}îmes`, `${base}îtes`, `${base}irent`],
      futStem: `${base}ir`,
      subjPres: [`${base}e`, `${base}es`, `${base}e`, `${base}ions`, `${base}iez`, `${base}ent`],
      imp: [`${singStem}s`, `${base}ons`, `${base}ez`],
      ppart: `${base}i`,
      presPart: `${base}ant`,
    };
  }

  if (verb.endsWith('clure')) {
    const p = verb.slice(0, -3); // concl, excl, incl
    return {
      groupLabel: '3e groupe (modèle conclure)',
      auxiliary: 'avoir',
      pres: [`${p}us`, `${p}us`, `${p}ut`, `${p}uons`, `${p}uez`, `${p}uent`],
      impfStem: `${p}u`,
      ps: [`${p}us`, `${p}us`, `${p}ut`, `${p}ûmes`, `${p}ûtes`, `${p}urent`],
      futStem: `${p}ur`,
      subjPres: [`${p}ue`, `${p}ues`, `${p}ue`, `${p}uions`, `${p}uiez`, `${p}uent`],
      imp: [`${p}us`, `${p}uons`, `${p}uez`],
      ppart: verb === 'inclure' ? 'inclus' : `${p}u`,
      presPart: `${p}uant`,
    };
  }

  if (verb.endsWith('rompre')) {
    const p = verb.slice(0, -2); // romp, interromp, corromp
    return {
      groupLabel: '3e groupe (modèle rompre)',
      auxiliary: 'avoir',
      pres: [`${p}s`, `${p}s`, `${p}t`, `${p}ons`, `${p}ez`, `${p}ent`],
      impfStem: p,
      ps: [`${p}is`, `${p}is`, `${p}it`, `${p}îmes`, `${p}îtes`, `${p}irent`],
      futStem: `${p}r`,
      subjPres: [`${p}e`, `${p}es`, `${p}e`, `${p}ions`, `${p}iez`, `${p}ent`],
      imp: [`${p}s`, `${p}ons`, `${p}ez`],
      ppart: `${p}u`,
      presPart: `${p}ant`,
      notes: ['Prend un t à la 3e personne du singulier : « il rompt ».'],
    };
  }

  if (verb.endsWith('dire') && verb !== 'maudire') {
    const p = verb.slice(0, -4);
    const secondPl = verb === 'redire' ? `${p}dites` : `${p}disez`;
    return {
      groupLabel: '3e groupe (dérivé de dire)',
      auxiliary: 'avoir',
      pres: [`${p}dis`, `${p}dis`, `${p}dit`, `${p}disons`, secondPl, `${p}disent`],
      impfStem: `${p}dis`,
      ps: [`${p}dis`, `${p}dis`, `${p}dit`, `${p}dîmes`, `${p}dîtes`, `${p}dirent`],
      futStem: `${p}dir`,
      subjPres: [`${p}dise`, `${p}dises`, `${p}dise`, `${p}disions`, `${p}disiez`, `${p}disent`],
      imp: [`${p}dis`, `${p}disons`, secondPl],
      ppart: `${p}dit`,
      presPart: `${p}disant`,
    };
  }

  if (verb.endsWith('faire')) {
    const p = verb.slice(0, -5);
    return {
      groupLabel: '3e groupe (dérivé de faire)',
      auxiliary: 'avoir',
      pres: [`${p}fais`, `${p}fais`, `${p}fait`, `${p}faisons`, `${p}faites`, `${p}font`],
      impfStem: `${p}fais`,
      ps: [`${p}fis`, `${p}fis`, `${p}fit`, `${p}fîmes`, `${p}fîtes`, `${p}firent`],
      futStem: `${p}fer`,
      subjPres: [`${p}fasse`, `${p}fasses`, `${p}fasse`, `${p}fassions`, `${p}fassiez`, `${p}fassent`],
      imp: [`${p}fais`, `${p}faisons`, `${p}faites`],
      ppart: `${p}fait`,
      presPart: `${p}faisant`,
    };
  }

  if (verb.endsWith('mouvoir')) {
    const p = verb.slice(0, -7);
    const pp = verb === 'mouvoir' ? 'mû' : `${p}mu`;
    return {
      groupLabel: '3e groupe (modèle mouvoir)',
      auxiliary: 'avoir',
      pres: [`${p}meus`, `${p}meus`, `${p}meut`, `${p}mouvons`, `${p}mouvez`, `${p}meuvent`],
      impfStem: `${p}mouv`,
      ps: [`${p}mus`, `${p}mus`, `${p}mut`, `${p}mûmes`, `${p}mûtes`, `${p}murent`],
      futStem: `${p}mouvr`,
      subjPres: [`${p}meuve`, `${p}meuves`, `${p}meuve`, `${p}mouvions`, `${p}mouviez`, `${p}meuvent`],
      imp: [`${p}meus`, `${p}mouvons`, `${p}mouvez`],
      ppart: pp,
      presPart: `${p}mouvant`,
    };
  }

  if (verb.endsWith('voir') && verb !== 'pourvoir') {
    const p = verb.slice(0, -4);
    return {
      groupLabel: '3e groupe (modèle voir)',
      auxiliary: 'avoir',
      pres: [`${p}vois`, `${p}vois`, `${p}voit`, `${p}voyons`, `${p}voyez`, `${p}voient`],
      impfStem: `${p}voy`,
      ps: [`${p}vis`, `${p}vis`, `${p}vit`, `${p}vîmes`, `${p}vîtes`, `${p}virent`],
      futStem: `${p}verr`,
      subjPres: [`${p}voie`, `${p}voies`, `${p}voie`, `${p}voyions`, `${p}voyiez`, `${p}voient`],
      imp: [`${p}vois`, `${p}voyons`, `${p}voyez`],
      ppart: `${p}vu`,
      presPart: `${p}voyant`,
    };
  }

  if (
    verb.endsWith('endre') ||
    verb.endsWith('andre') ||
    verb.endsWith('ondre') ||
    verb.endsWith('erdre') ||
    verb.endsWith('ordre')
  ) {
    const p = verb.slice(0, -2); // rend, vend, attend, perd, répond, mord
    return {
      groupLabel: '3e groupe (modèle rendre)',
      auxiliary: verb === 'descendre' || verb === 'redescendre' ? 'être' : 'avoir',
      pres: [`${p}s`, `${p}s`, p, `${p}ons`, `${p}ez`, `${p}ent`],
      impfStem: p,
      ps: [`${p}is`, `${p}is`, `${p}it`, `${p}îmes`, `${p}îtes`, `${p}irent`],
      futStem: `${p}r`,
      subjPres: [`${p}e`, `${p}es`, `${p}e`, `${p}ions`, `${p}iez`, `${p}ent`],
      imp: [`${p}s`, `${p}ons`, `${p}ez`],
      ppart: `${p}u`,
      presPart: `${p}ant`,
    };
  }

  if (verb.endsWith('soudre') && verb !== 'résoudre') {
    const p = verb.slice(0, -6);
    return {
      groupLabel: '3e groupe (modèle absoudre)',
      auxiliary: 'avoir',
      pres: [`${p}sous`, `${p}sous`, `${p}sout`, `${p}solvons`, `${p}solvez`, `${p}solvent`],
      impfStem: `${p}solv`,
      ps: ['—', '—', '—', '—', '—', '—'],
      futStem: `${p}soudr`,
      subjPres: [`${p}solve`, `${p}solves`, `${p}solve`, `${p}solvions`, `${p}solviez`, `${p}solvent`],
      imp: [`${p}sous`, `${p}solvons`, `${p}solvez`],
      ppart: `${p}sous`,
      presPart: `${p}solvant`,
      notes: ['Le passé simple et l’imparfait du subjonctif sont inusités. Participe passé féminin : -soute.'],
    };
  }

  if (verb.endsWith('traire')) {
    const p = verb.slice(0, -6);
    return {
      groupLabel: '3e groupe (modèle traire)',
      auxiliary: 'avoir',
      pres: [`${p}trais`, `${p}trais`, `${p}trait`, `${p}trayons`, `${p}trayez`, `${p}traient`],
      impfStem: `${p}tray`,
      ps: ['—', '—', '—', '—', '—', '—'],
      futStem: `${p}trair`,
      subjPres: [`${p}traie`, `${p}traies`, `${p}traie`, `${p}trayions`, `${p}trayiez`, `${p}traient`],
      imp: [`${p}trais`, `${p}trayons`, `${p}trayez`],
      ppart: `${p}trait`,
      presPart: `${p}trayant`,
      notes: ['Verbe défectif : le passé simple et l’imparfait du subjonctif ne sont pas employés.'],
    };
  }

  if (verb === 'luire' || verb === 'reluire') {
    const p = verb.slice(0, -4);
    return {
      groupLabel: '3e groupe (modèle luire)',
      auxiliary: 'avoir',
      pres: [`${p}uis`, `${p}uis`, `${p}uit`, `${p}uisons`, `${p}uisez`, `${p}uisent`],
      impfStem: `${p}uis`,
      ps: [`${p}uisis`, `${p}uisis`, `${p}uisit`, `${p}uisîmes`, `${p}uisîtes`, `${p}uisirent`],
      futStem: `${p}uir`,
      subjPres: [`${p}uise`, `${p}uises`, `${p}uise`, `${p}uisions`, `${p}uisiez`, `${p}uisent`],
      imp: [`${p}uis`, `${p}uisons`, `${p}uisez`],
      ppart: `${p}ui`,
      presPart: `${p}uisant`,
      notes: ['Le participe passé « lui » est invariable.'],
    };
  }

  // 2e groupe (-ir -> -issons)
  if (SECOND_GROUP_IR.has(verb)) {
    const p = verb.slice(0, -2);
    return {
      groupLabel: '2e groupe (verbe régulier en -ir)',
      auxiliary: 'avoir',
      pres: [`${p}is`, `${p}is`, `${p}it`, `${p}issons`, `${p}issez`, `${p}issent`],
      impfStem: `${p}iss`,
      ps: [`${p}is`, `${p}is`, `${p}it`, `${p}îmes`, `${p}îtes`, `${p}irent`],
      futStem: `${p}ir`,
      subjPres: [`${p}isse`, `${p}isses`, `${p}isse`, `${p}issions`, `${p}issiez`, `${p}issent`],
      imp: [`${p}is`, `${p}issons`, `${p}issez`],
      ppart: `${p}i`,
      presPart: `${p}issant`,
      notes: [
        'Les verbes du 2e groupe forment leur pluriel et imparfait avec le suffixe -iss- (nous finissons, je finissais).',
      ],
    };
  }

  // 1er groupe (-er)
  if (verb.endsWith('er') && verb !== 'aller') {
    return conjugateFirstGroup(verb);
  }

  return null;
}

function conjugateFirstGroup(verb: string): StemSpec {
  const stem = verb.slice(0, -2);
  const notes: string[] = [];
  const aux: 'avoir' | 'être' = ETRE_AUXILIARY_VERBS.has(verb) ? 'être' : 'avoir';

  const isCer = verb.endsWith('cer');
  const isGer = verb.endsWith('ger');
  const isOyerUyer = verb.endsWith('oyer') || verb.endsWith('uyer');
  const isAyer = verb.endsWith('ayer');
  const isEnvoyer = verb === 'envoyer' || verb === 'renvoyer';

  const beforeAOrO = (s: string): string => {
    if (isCer) return `${s.slice(0, -1)}ç`;
    if (isGer) return `${s}e`;
    return s;
  };

  let strongStem = stem;
  let futStem = `${stem}er`;

  if (isEnvoyer) {
    const prefix = verb.slice(0, -7);
    strongStem = `${prefix}envoi`;
    futStem = `${prefix}enverr`;
    notes.push('Le radical devient « enverr- » au futur et au conditionnel, et « y » devient « i » devant un e muet.');
  } else if (isOyerUyer) {
    strongStem = `${stem.slice(0, -1)}i`;
    futStem = `${strongStem}er`;
    notes.push('Le « y » se change en « i » devant un « e » muet (y compris au futur et au conditionnel).');
  } else if (isAyer) {
    strongStem = `${stem.slice(0, -1)}i`;
    futStem = `${strongStem}er`;
    notes.push('Pour les verbes en -ayer, le « y » peut se changer en « i » (je paie) ou être conservé (je paye).');
  } else if (DOUBLE_CONSONANT_ER.has(verb)) {
    const lastChar = stem.slice(-1); // l or t
    strongStem = `${stem}${lastChar}`;
    futStem = `${strongStem}er`;
    notes.push(`Double la consonne « ${lastChar} » devant un e muet (ex. j’${strongStem}e, j’${strongStem}erai).`);
  } else {
    // Alternance e -> è ou é -> è devant consonne simple (ou digramme/groupe liquide) + er
    const eMatch = stem.match(
      /^(.*)(e|é)(ch|gn|ph|th|[bcdfgptv][lr]|[^aeiouyéèêàâîïôûùç])$/i
    );
    if (eMatch) {
      const [, head, vowel, tail] = eMatch;
      strongStem = `${head}è${tail}`;
      if (vowel === 'e') {
        futStem = `${strongStem}er`;
        notes.push('Le « e » muet du radical prend un accent grave « è » devant une syllabe muette.');
      } else {
        futStem = `${stem}er`;
        notes.push('Le « é » du radical devient « è » devant une syllabe muette au présent/subjonctif, mais reste « é » au futur et au conditionnel.');
      }
    }
  }

  if (isCer) {
    notes.push('Prend une cédille (ç) devant a et o pour garder le son /s/ (nous commençons, je commençais).');
  }
  if (isGer) {
    notes.push('Prend un « e » muet après le « g » devant a et o pour garder le son /ʒ/ (nous mangeons, je mangeais).');
  }
  if (verb.endsWith('ier')) {
    notes.push('Attention aux deux « i » à l’imparfait et au subjonctif présent : « nous étudiions, vous étudiiez ».');
  }

  const pres: [string, string, string, string, string, string] = [
    `${strongStem}e`,
    `${strongStem}es`,
    `${strongStem}e`,
    `${beforeAOrO(stem)}ons`,
    `${stem}ez`,
    `${strongStem}ent`,
  ];

  const impf: [string, string, string, string, string, string] = [
    `${beforeAOrO(stem)}ais`,
    `${beforeAOrO(stem)}ais`,
    `${beforeAOrO(stem)}ait`,
    `${stem}ions`,
    `${stem}iez`,
    `${beforeAOrO(stem)}aient`,
  ];

  const ps: [string, string, string, string, string, string] = [
    `${beforeAOrO(stem)}ai`,
    `${beforeAOrO(stem)}as`,
    `${beforeAOrO(stem)}a`,
    `${beforeAOrO(stem)}âmes`,
    `${beforeAOrO(stem)}âtes`,
    `${stem}èrent`,
  ];

  const subjPres: [string, string, string, string, string, string] = [
    `${strongStem}e`,
    `${strongStem}es`,
    `${strongStem}e`,
    `${stem}ions`,
    `${stem}iez`,
    `${strongStem}ent`,
  ];

  return {
    groupLabel: '1er groupe (verbe régulier en -er)',
    auxiliary: aux,
    pres,
    impf,
    ps,
    futStem,
    subjPres,
    imp: [`${strongStem}e`, `${beforeAOrO(stem)}ons`, `${stem}ez`],
    ppart: `${stem}é`,
    presPart: `${beforeAOrO(stem)}ant`,
    notes,
  };
}

function startsWithVowelOrMuteH(word: string, infinitiveBase: string): boolean {
  const clean = word.toLowerCase().trim();
  if (!clean || clean === '—') return false;
  if (/^[aeiouyàâäéèêëîïôöùûüœæ]/.test(clean)) return true;
  if (clean.startsWith('h') && !H_ASPIRE_VERBS.has(infinitiveBase)) return true;
  return false;
}

function formatPronoun(pronoun: string, form: string, infinitiveBase: string): string {
  if (form === '—') return `${pronoun} —`;
  if (pronoun === 'je' && startsWithVowelOrMuteH(form, infinitiveBase)) {
    return `j’${form}`;
  }
  if (pronoun === 'que je' && startsWithVowelOrMuteH(form, infinitiveBase)) {
    return `que j’${form}`;
  }
  return `${pronoun} ${form}`;
}

function deriveImparfaitSubj(ps2sg: string): [string, string, string, string, string, string] {
  if (ps2sg === '—') {
    return ['—', '—', '—', '—', '—', '—'];
  }
  const stem = ps2sg.slice(0, -1);
  const lastVowel = stem.slice(-1);
  const circumflexMap: Record<string, string> = {
    a: 'â',
    i: 'î',
    u: 'û',
    ï: 'î',
  };
  const thirdStem =
    stem.slice(0, -1) + (circumflexMap[lastVowel] ?? lastVowel);

  return [
    `${stem}sse`,
    `${stem}sses`,
    `${thirdStem}t`,
    `${stem}ssions`,
    `${stem}ssiez`,
    `${stem}ssent`,
  ];
}

function agreePastParticiple(
  ppart: string,
  auxiliary: 'avoir' | 'être',
  isPronominal: boolean,
  personIdx: number,
  impersonal = false
): string {
  if (impersonal || ppart === 'été') return ppart;
  if (auxiliary !== 'être' && !isPronominal) return ppart;
  // Indices: 0 je, 1 tu, 2 il/elle, 3 nous, 4 vous, 5 ils/elles
  if (personIdx === 0 || personIdx === 1) return `${ppart}(e)`;
  if (personIdx === 2) return `${ppart}(e)`;
  if (personIdx === 3 || personIdx === 5) return `${ppart}(e)s`;
  if (personIdx === 4) return `${ppart}(e)(s)`;
  return ppart;
}

function formatReflPronoun(idx: number, nextWord: string, infinitiveBase: string): string {
  const vowel = startsWithVowelOrMuteH(nextWord, infinitiveBase);
  const table = [
    vowel ? 'm’' : 'me ',
    vowel ? 't’' : 'te ',
    vowel ? 's’' : 'se ',
    'nous ',
    'vous ',
    vowel ? 's’' : 'se ',
  ];
  return table[idx] ?? '';
}

export function normalizeFrenchVerbInput(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/^s['’]/, "s'")
    .replace(/^se\s+/, 'se ');
}

export function conjugateFrenchVerb(rawInput: string): VerbConjugationResult | null {
  const normalized = normalizeFrenchVerbInput(rawInput);
  if (!normalized || normalized.length < 3) return null;

  let isPronominal = false;
  let baseVerb = normalized;

  if (normalized.startsWith('se ')) {
    isPronominal = true;
    baseVerb = normalized.slice(3).trim();
  } else if (normalized.startsWith("s'")) {
    isPronominal = true;
    baseVerb = normalized.slice(2).trim();
  }

  const spec = conjugateSuffixModel(baseVerb);
  if (!spec) return null;

  const isImpersonal = Boolean(spec.isImpersonal);
  const effectiveAux: 'avoir' | 'être' = isPronominal
    ? 'être'
    : spec.auxiliary ?? 'avoir';

  const basePronouns = isImpersonal
    ? ['je', 'tu', 'il', 'nous', 'vous', 'ils']
    : ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
  const subjPronouns = isImpersonal
    ? ['que je', 'que tu', 'qu’il', 'que nous', 'que vous', 'qu’ils']
    : ['que je', 'que tu', 'qu’il / elle', 'que nous', 'que vous', 'qu’ils / elles'];

  const pres = spec.pres;
  const impfStem = spec.impfStem ?? pres[3].slice(0, -3);
  const impf: [string, string, string, string, string, string] = spec.impf ?? [
    `${impfStem}ais`,
    `${impfStem}ais`,
    `${impfStem}ait`,
    `${impfStem}ions`,
    `${impfStem}iez`,
    `${impfStem}aient`,
  ];
  const ps = spec.ps;
  const fut: [string, string, string, string, string, string] = isImpersonal
    ? [
        '—',
        '—',
        `${spec.futStem}a`,
        '—',
        '—',
        baseVerb === 'pleuvoir' ? `${spec.futStem}ont` : '—',
      ]
    : [
        `${spec.futStem}ai`,
        `${spec.futStem}as`,
        `${spec.futStem}a`,
        `${spec.futStem}ons`,
        `${spec.futStem}ez`,
        `${spec.futStem}ont`,
      ];

  const condPres: [string, string, string, string, string, string] = isImpersonal
    ? [
        '—',
        '—',
        `${spec.futStem}ait`,
        '—',
        '—',
        baseVerb === 'pleuvoir' ? `${spec.futStem}aient` : '—',
      ]
    : [
        `${spec.futStem}ais`,
        `${spec.futStem}ais`,
        `${spec.futStem}ait`,
        `${spec.futStem}ions`,
        `${spec.futStem}iez`,
        `${spec.futStem}aient`,
      ];

  const subjPres: [string, string, string, string, string, string] = spec.subjPres ?? [
    `${spec.subjStem1 ?? pres[5].slice(0, -3)}e`,
    `${spec.subjStem1 ?? pres[5].slice(0, -3)}es`,
    `${spec.subjStem1 ?? pres[5].slice(0, -3)}e`,
    `${spec.subjStem2 ?? pres[3].slice(0, -3)}ions`,
    `${spec.subjStem2 ?? pres[3].slice(0, -3)}iez`,
    `${spec.subjStem1 ?? pres[5].slice(0, -3)}ent`,
  ];

  const subjImp: [string, string, string, string, string, string] = isImpersonal
    ? ['—', '—', deriveImparfaitSubj(ps[2] === '—' ? '—' : `${ps[2].slice(0, -1)}s`)[2], '—', '—', '—']
    : deriveImparfaitSubj(ps[1]);

  const impPres: [string, string, string] = spec.imp ?? [pres[1], pres[3], pres[4]];

  // Auxiliaires pour les temps composés
  const auxAvoir = EXACT_IRREGULAR_SPECS.avoir;
  const auxEtre = EXACT_IRREGULAR_SPECS.être;
  const auxSpec = effectiveAux === 'être' ? auxEtre : auxAvoir;

  const auxImpf = ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'];
  const auxEtreImpf = ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'];
  const auxFut = ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'];
  const auxEtreFut = ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'];
  const auxCond = ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'];
  const auxEtreCond = ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'];
  const auxSubjImp = deriveImparfaitSubj(auxSpec.ps[1]);

  const buildSimpleForms = (
    formsArr: string[],
    pronounsArr: string[],
    allowSubj = false
  ): ConjugatedForm[] =>
    pronounsArr
      .map((p, idx) => {
        const rawForm = formsArr[idx];
        if (!rawForm || rawForm === '—') return null;
        if (isImpersonal && idx !== 2 && !(baseVerb === 'pleuvoir' && idx === 5)) {
          return null;
        }
        const refl = isPronominal ? formatReflPronoun(idx, rawForm, baseVerb) : '';
        const combinedForm = `${refl}${rawForm}`;
        const displayPronoun = allowSubj ? p : p;
        return {
          pronoun: displayPronoun,
          form: combinedForm,
          fullText: formatPronoun(displayPronoun, combinedForm, baseVerb),
        };
      })
      .filter((x): x is ConjugatedForm => x !== null);

  const buildCompoundForms = (
    auxArr: string[],
    pronounsArr: string[]
  ): ConjugatedForm[] =>
    pronounsArr
      .map((p, idx) => {
        if (isImpersonal && idx !== 2) return null;
        const auxWord = auxArr[idx];
        const refl = isPronominal ? formatReflPronoun(idx, auxWord, effectiveAux) : '';
        const pp = agreePastParticiple(
          spec.ppart,
          effectiveAux,
          isPronominal,
          idx,
          isImpersonal
        );
        const combined = `${refl}${auxWord} ${pp}`;
        return {
          pronoun: p,
          form: combined,
          fullText: formatPronoun(p, combined, effectiveAux),
        };
      })
      .filter((x): x is ConjugatedForm => x !== null);

  const buildImperativeSimple = (): ConjugatedForm[] => {
    if (isImpersonal || baseVerb === 'pouvoir') {
      return [
        {
          pronoun: 'Note',
          form: 'Non employé à l’impératif',
          fullText: 'Ce verbe ne possède pas d’impératif.',
        },
      ];
    }
    const labels = ['(tu)', '(nous)', '(vous)'];
    const suffixRefl = ['-toi', '-nous', '-vous'];
    return impPres.map((f, idx) => {
      const form = isPronominal ? `${f}${suffixRefl[idx]}` : f;
      return { pronoun: labels[idx], form, fullText: form };
    });
  };

  const buildImperativePast = (): ConjugatedForm[] => {
    if (isImpersonal || baseVerb === 'pouvoir' || isPronominal) {
      return [
        {
          pronoun: 'Note',
          form: isPronominal
            ? 'Forme rare pour les verbes pronominaux'
            : 'Non employé à l’impératif',
          fullText: isPronominal
            ? 'L’impératif passé des verbes pronominaux est inusité.'
            : 'Ce verbe ne possède pas d’impératif.',
        },
      ];
    }
    const labels = ['(tu)', '(nous)', '(vous)'];
    const auxImp = auxSpec.imp ?? ['aie', 'ayons', 'ayez'];
    return auxImp.map((a, idx) => {
      const pp =
        effectiveAux === 'être'
          ? idx === 0
            ? `${spec.ppart}(e)`
            : `${spec.ppart}(e)s`
          : spec.ppart;
      const form = `${a} ${pp}`;
      return { pronoun: labels[idx], form, fullText: form };
    });
  };

  const infinitiveDisplay = isPronominal
    ? startsWithVowelOrMuteH(baseVerb, baseVerb)
      ? `s’${baseVerb}`
      : `se ${baseVerb}`
    : baseVerb;

  const auxInf = effectiveAux === 'être' ? 'être' : 'avoir';
  const reflInf = isPronominal ? 's’' : '';
  const infPastForm = `${reflInf}${auxInf} ${spec.ppart}${effectiveAux === 'être' ? '(e)(s)' : ''}`;
  const gerRefl = isPronominal
    ? startsWithVowelOrMuteH(spec.presPart, baseVerb)
      ? 's’'
      : 'se '
    : '';
  const gerPastAux = effectiveAux === 'être' ? 'étant' : 'ayant';
  const gerPastRefl = isPronominal ? 's’' : '';

  const indicatifTenses: ConjugatedTense[] = [
    {
      id: 'ind-present',
      name: 'Présent',
      category: 'simple',
      usageRule: 'Action actuelle, habitude ou vérité générale.',
      example: `Aujourd’hui, ${buildSimpleForms(pres, basePronouns)[0]?.fullText ?? infinitiveDisplay}.`,
      forms: buildSimpleForms(pres, basePronouns),
    },
    {
      id: 'ind-passe-compose',
      name: 'Passé composé',
      category: 'compose',
      usageRule: 'Action passée achevée ayant un lien avec le présent.',
      example: `Hier, ${buildCompoundForms(auxSpec.pres, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildCompoundForms(auxSpec.pres, basePronouns),
    },
    {
      id: 'ind-imparfait',
      name: 'Imparfait',
      category: 'simple',
      usageRule: 'Description dans le passé, habitude passée ou action en cours.',
      example: `Autrefois, ${buildSimpleForms(impf, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildSimpleForms(impf, basePronouns),
    },
    {
      id: 'ind-plus-que-parfait',
      name: 'Plus-que-parfait',
      category: 'compose',
      usageRule: 'Action passée antérieure à une autre action déjà passée.',
      example: `Avant son arrivée, ${buildCompoundForms(effectiveAux === 'être' ? auxEtreImpf : auxImpf, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildCompoundForms(
        effectiveAux === 'être' ? auxEtreImpf : auxImpf,
        basePronouns
      ),
    },
    {
      id: 'ind-passe-simple',
      name: 'Passé simple',
      category: 'simple',
      usageRule: 'Action ponctuelle et achevée dans un récit littéraire ou historique.',
      example: `Ce jour-là, ${buildSimpleForms(ps, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildSimpleForms(ps, basePronouns),
    },
    {
      id: 'ind-passe-anterieur',
      name: 'Passé antérieur',
      category: 'compose',
      usageRule: 'Action immédiatement antérieure à un verbe au passé simple.',
      example: `Dès que ${buildCompoundForms(auxSpec.ps, basePronouns)[0]?.fullText ?? ''}, il partit.`,
      forms: buildCompoundForms(auxSpec.ps, basePronouns),
    },
    {
      id: 'ind-futur-simple',
      name: 'Futur simple',
      category: 'simple',
      usageRule: 'Action à venir, projet ou prévision.',
      example: `Demain, ${buildSimpleForms(fut, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildSimpleForms(fut, basePronouns),
    },
    {
      id: 'ind-futur-anterieur',
      name: 'Futur antérieur',
      category: 'compose',
      usageRule: 'Action future achevée avant une autre action future.',
      example: `Quand ${buildCompoundForms(effectiveAux === 'être' ? auxEtreFut : auxFut, basePronouns)[0]?.fullText ?? ''}, nous continuerons.`,
      forms: buildCompoundForms(
        effectiveAux === 'être' ? auxEtreFut : auxFut,
        basePronouns
      ),
    },
  ];

  const subjonctifTenses: ConjugatedTense[] = [
    {
      id: 'subj-present',
      name: 'Subjonctif présent',
      category: 'simple',
      usageRule: 'Souhait, doute, nécessité ou sentiment (« Il faut que… »).',
      example: `Il faut ${buildSimpleForms(subjPres, subjPronouns, true)[0]?.fullText ?? ''}.`,
      forms: buildSimpleForms(subjPres, subjPronouns, true),
    },
    {
      id: 'subj-passe',
      name: 'Subjonctif passé',
      category: 'compose',
      usageRule: 'Action supposée déjà accomplie avant le verbe principal.',
      example: `Je suis content ${buildCompoundForms(auxSpec.subjPres ?? ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], subjPronouns)[0]?.fullText ?? ''}.`,
      forms: buildCompoundForms(
        auxSpec.subjPres ?? ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
        subjPronouns
      ),
    },
    {
      id: 'subj-imparfait',
      name: 'Subjonctif imparfait',
      category: 'simple',
      usageRule: 'Emploi littéraire pour la concordance des temps avec un verbe au passé.',
      example: `Il fallait ${buildSimpleForms(subjImp, subjPronouns, true)[0]?.fullText ?? ''}.`,
      forms: buildSimpleForms(subjImp, subjPronouns, true),
    },
    {
      id: 'subj-plus-que-parfait',
      name: 'Subjonctif plus-que-parfait',
      category: 'compose',
      usageRule: 'Action antérieure dans une subordonnée soutenue au passé.',
      example: `Je craignais ${buildCompoundForms(auxSubjImp, subjPronouns)[0]?.fullText ?? ''}.`,
      forms: buildCompoundForms(auxSubjImp, subjPronouns),
    },
  ];

  const conditionnelTenses: ConjugatedTense[] = [
    {
      id: 'cond-present',
      name: 'Conditionnel présent',
      category: 'simple',
      usageRule: 'Hypothèse, souhait poli ou futur dans le passé.',
      example: `Avec plaisir, ${buildSimpleForms(condPres, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildSimpleForms(condPres, basePronouns),
    },
    {
      id: 'cond-passe-1',
      name: 'Conditionnel passé (1re forme)',
      category: 'compose',
      usageRule: 'Regret, hypothèse non réalisée dans le passé.',
      example: `Sans la pluie, ${buildCompoundForms(effectiveAux === 'être' ? auxEtreCond : auxCond, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildCompoundForms(
        effectiveAux === 'être' ? auxEtreCond : auxCond,
        basePronouns
      ),
    },
    {
      id: 'cond-passe-2',
      name: 'Conditionnel passé (2e forme)',
      category: 'compose',
      usageRule: 'Variante littéraire du conditionnel passé (identique au subjonctif plus-que-parfait sans « que »).',
      example: `Dans un récit soutenu : ${buildCompoundForms(auxSubjImp, basePronouns)[0]?.fullText ?? ''}.`,
      forms: buildCompoundForms(auxSubjImp, basePronouns),
    },
  ];

  const imperatifTenses: ConjugatedTense[] = [
    {
      id: 'imp-present',
      name: 'Impératif présent',
      category: 'simple',
      usageRule: 'Donner un ordre, un conseil ou formuler une invitation directe.',
      example: `${buildImperativeSimple()[0]?.form ?? infinitiveDisplay} avec confiance !`,
      forms: buildImperativeSimple(),
    },
    {
      id: 'imp-passe',
      name: 'Impératif passé',
      category: 'compose',
      usageRule: 'Exprimer une action qui doit être terminée à un moment précis.',
      example: `${buildImperativePast()[0]?.form ?? ''} avant midi.`,
      forms: buildImperativePast(),
    },
  ];

  const infinitifTenses: ConjugatedTense[] = [
    {
      id: 'inf-present',
      name: 'Infinitif présent',
      category: 'simple',
      usageRule: 'Forme de base du verbe, après une préposition ou un verbe conjugué.',
      example: `Il est important de ${infinitiveDisplay}.`,
      forms: [
        {
          pronoun: 'Forme',
          form: infinitiveDisplay,
          fullText: infinitiveDisplay,
        },
      ],
    },
    {
      id: 'inf-passe',
      name: 'Infinitif passé',
      category: 'compose',
      usageRule: 'Marque l’antériorité par rapport au verbe principal (« après avoir… »).',
      example: `Merci d’${infPastForm}.`,
      forms: [
        {
          pronoun: 'Forme',
          form: infPastForm,
          fullText: infPastForm,
        },
      ],
    },
  ];

  const presPartDisplay = isPronominal
    ? startsWithVowelOrMuteH(spec.presPart, baseVerb)
      ? `s’${spec.presPart}`
      : `se ${spec.presPart}`
    : spec.presPart;

  const partPastFull =
    effectiveAux === 'être'
      ? `${spec.ppart} / ${spec.ppart}e / ${spec.ppart}s / ${spec.ppart}es`
      : spec.ppart;

  const participeTenses: ConjugatedTense[] = [
    {
      id: 'part-present',
      name: 'Participe présent',
      category: 'simple',
      usageRule: 'Forme invariable en -ant exprimant la simultanéité ou une cause.',
      example: `En classe, ${presPartDisplay} attentivement, il progresse.`,
      forms: [
        {
          pronoun: 'Forme',
          form: presPartDisplay,
          fullText: presPartDisplay,
        },
      ],
    },
    {
      id: 'part-passe',
      name: 'Participe passé',
      category: 'compose',
      usageRule: 'Sert à former les temps composés et s’emploie comme adjectif.',
      example: `Participe passé : ${partPastFull}.`,
      forms: [
        {
          pronoun: 'Forme',
          form: partPastFull,
          fullText: partPastFull,
        },
      ],
    },
  ];

  const gerondifTenses: ConjugatedTense[] = [
    {
      id: 'ger-present',
      name: 'Gérondif présent',
      category: 'simple',
      usageRule: 'Exprime la manière, le moyen ou une action simultanée (« en + participe présent »).',
      example: `C’est en ${gerRefl}${spec.presPart} qu’on progresse.`,
      forms: [
        {
          pronoun: 'Forme',
          form: `en ${gerRefl}${spec.presPart}`,
          fullText: `en ${gerRefl}${spec.presPart}`,
        },
      ],
    },
    {
      id: 'ger-passe',
      name: 'Gérondif passé',
      category: 'compose',
      usageRule: 'Exprime une action antérieure ayant servi de moyen (« en ayant / étant + participe passé »).',
      example: `En ${gerPastRefl}${gerPastAux} ${spec.ppart}, elle a réussi.`,
      forms: [
        {
          pronoun: 'Forme',
          form: `en ${gerPastRefl}${gerPastAux} ${spec.ppart}`,
          fullText: `en ${gerPastRefl}${gerPastAux} ${spec.ppart}`,
        },
      ],
    },
  ];

  const moods: ConjugatedMood[] = [
    {
      id: 'indicatif',
      name: 'Indicatif',
      description: 'Mode de la réalité et de la certitude (4 temps simples et 4 temps composés).',
      tenses: indicatifTenses,
    },
    {
      id: 'subjonctif',
      name: 'Subjonctif',
      description: 'Mode du souhait, du doute, de l’émotion et de la nécessité (4 temps).',
      tenses: subjonctifTenses,
    },
    {
      id: 'conditionnel',
      name: 'Conditionnel',
      description: 'Mode de l’hypothèse, du souhait poli et du fait soumis à une condition (3 temps).',
      tenses: conditionnelTenses,
    },
    {
      id: 'imperatif',
      name: 'Impératif',
      description: 'Mode de l’ordre, du conseil, de l’interdiction ou de l’encouragement (2 temps).',
      tenses: imperatifTenses,
    },
    {
      id: 'infinitif',
      name: 'Infinitif',
      description: 'Mode impersonnel nominal présentant l’action sans marque de personne (2 temps).',
      tenses: infinitifTenses,
    },
    {
      id: 'participe',
      name: 'Participe',
      description: 'Mode impersonnel pouvant jouer le rôle de verbe ou d’adjectif (2 temps).',
      tenses: participeTenses,
    },
    {
      id: 'gerondif',
      name: 'Gérondif',
      description: 'Mode exprimant la simultanéité, la manière ou la condition avec « en » (2 temps).',
      tenses: gerondifTenses,
    },
  ];

  const notes = [...(spec.notes ?? [])];
  if (isPronominal) {
    notes.unshift(
      'Verbe pronominal : se conjugue toujours avec un pronom réfléchi (me, te, se, nous, vous) et l’auxiliaire « être » aux temps composés.'
    );
  }

  return {
    infinitive: infinitiveDisplay,
    language: 'fr',
    groupLabel: isPronominal ? `${spec.groupLabel} · pronominal` : spec.groupLabel,
    auxiliary: effectiveAux,
    isPronominal,
    isImpersonal,
    translationEn: spec.translationEn,
    notes,
    moods,
    source: 'local',
  };
}
