import { ConjugatedMood, ConjugationLanguage, VerbConjugationResult } from '../types/education';

export type ExtendedRegionalLanguage =
  | 'kibembe'
  | 'kivira'
  | 'kifuliiru'
  | 'kinande'
  | 'kitembo'
  | 'kirega'
  | 'kibemba'
  | 'kiluba'
  | 'kitetela'
  | 'lomongo'
  | 'kiyaka'
  | 'pazande'
  | 'alur'
  | 'ngbandi'
  | 'kihunde'
  | 'kinyanga'
  | 'kinyindu'
  | 'kisongye'
  | 'tshokwe'
  | 'kilunda'
  | 'kitabwa'
  | 'kipende'
  | 'kiteke'
  | 'lokele'
  | 'mangbetu'
  | 'lugbara'
  | 'lendu'
  | 'ngbaka';

export interface ExtendedRegionalVerbSpec {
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

function makeBantuVerb(
  infinitive: string,
  fr: string,
  sp: [string, string, string, string, string, string],
  pastSp: [string, string, string, string, string, string],
  stemPres: string,
  stemPast: string,
  futMarker: string,
  negMode: 'nta' | 'ta_te' | 'te_end' | 've_end' | 'shi',
  condMarker: string,
  impSg: string,
  impPl: string,
  gerund: string,
  customPres?: string[],
  customNeg?: string[]
): ExtendedRegionalVerbSpec {
  const firstSgPrefix = (stem: string) =>
    stem.startsWith('b') || stem.startsWith('p')
      ? 'm'
      : stem.startsWith('l')
      ? 'nd'
      : 'n';

  const applySp = (p: string, idx: number, stem: string) => {
    if (idx === 0 && (p === 'n' || p === 'ni' || p === 'nga' || p === 'ndi' || p === 'ne')) {
      if (p === 'n') {
        if (stem.startsWith('l')) return `nd${stem.slice(1)}`;
        return `${firstSgPrefix(stem)}${stem}`;
      }
      return `${p}${stem}`;
    }
    return `${p}${stem}`;
  };

  const present = customPres ?? sp.map((p, idx) => applySp(p, idx, stemPres));
  const past = pastSp.map((p) => `${p}${stemPast}`);
  const future = sp.map((p) =>
    futMarker.includes(' ')
      ? `${p}${futMarker}${stemPres}`
      : `${p}${futMarker}${stemPres}`
  );

  const negativePres =
    customNeg ??
    sp.map((p, idx) => {
      if (negMode === 'nta') {
        return idx === 0 ? `nta${stemPres}` : `nt${p}${stemPres}`;
      }
      if (negMode === 'shi') {
        return idx === 0 ? `nshi${stemPres}` : `ta${p}${stemPres}`;
      }
      if (negMode === 'te_end') {
        return `${applySp(p, idx, stemPres)} te`;
      }
      if (negMode === 've_end') {
        return `${applySp(p, idx, stemPres)} ve`;
      }
      return `ta${p}${stemPres}`;
    });

  const subjStem = stemPres.endsWith('a') ? `${stemPres.slice(0, -1)}e` : stemPres;
  const subjunctive = sp.map((p, idx) => applySp(p, idx, subjStem));
  const conditional = present.map((f) => `${condMarker} ${f}`);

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
    gerund,
  };
}

function makeAnalyticVerb(
  infinitive: string,
  fr: string,
  pronouns: [string, string, string, string, string, string],
  presMarker: string,
  contMarker: string,
  pastMarker: string,
  futMarker: string,
  negPre: string,
  negPost: string,
  subjMarker: string,
  condMarker: string,
  impSg: string,
  impPl: string,
  gerund: string,
  stem: string
): ExtendedRegionalVerbSpec {
  const join = (m: string, p: string) =>
    !m ? `${p} ${stem}` : m.endsWith('-') ? `${p} ${m}${stem}` : `${p} ${m} ${stem}`;

  return {
    infinitive,
    fr,
    present: pronouns.map((p) => join(presMarker, p)),
    presentCont: pronouns.map((p) => join(contMarker, p)),
    past: pronouns.map((p) => join(pastMarker, p)),
    future: pronouns.map((p) => join(futMarker, p)),
    negativePres: pronouns.map((p) =>
      negPost ? `${join(negPre, p)} ${negPost}`.trim() : join(negPre, p)
    ),
    subjunctive: pronouns.map((p) => join(subjMarker, p)),
    conditional: pronouns.map((p) => join(condMarker, p)),
    impSg,
    impPl,
    gerund,
  };
}

const KIBEMBE_PRONOUNS = ['Nne (je)', 'Uwe (tu)', 'Yeye (il/elle)', 'Bise (nous)', 'Binyu (vous)', 'Bibo (ils/elles)'];
const KIBEMBE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('uba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'ka', 'nta', 'nka', 'ba', 'mube', 'mu uba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntuli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('ubila', 'parler / dire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'bila', 'bile', 'ka', 'nta', 'nka', 'bila', 'mubile', 'mu ubila'),
  makeBantuVerb('uhola', 'travailler / faire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'hola', 'holile', 'ka', 'nta', 'nka', 'hola', 'muhole', 'mu uhola'),
  makeBantuVerb('ugenda', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendile', 'ka', 'nta', 'nka', 'genda', 'mugende', 'mu ugenda'),
  makeBantuVerb('ucha', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'cha', 'chile', 'ka', 'nta', 'nka', 'cha', 'muche', 'mu ucha'),
  makeBantuVerb('ulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lile', 'ka', 'nta', 'nka', 'lya', 'mulye', 'mu ulya'),
  makeBantuVerb('unywa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywile', 'ka', 'nta', 'nka', 'nywa', 'munywe', 'mu unywa'),
  makeBantuVerb('ulanga', 'aimer / vouloir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'langa', 'langile', 'ka', 'nta', 'nka', 'langa', 'mulange', 'mu ulanga'),
  makeBantuVerb('usoma', 'apprendre / lire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'soma', 'somile', 'ka', 'nta', 'nka', 'soma', 'musome', 'mu usoma'),
];

const KIVIRA_PRONOUNS = ['Nyewe (je)', 'Wewe (tu)', 'Yeye (il/elle)', 'Twese (nous)', 'Mwewe (vous)', 'Babo (ils/elles)'];
const KIVIRA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'li', 'aba', 'na', 'nta', 'kaba', 'ba', 'mube', 'mu kuba', ['ndi', 'oli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntoli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('kudeta', 'parler / dire', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'deta', 'desire', 'na', 'nta', 'kaba', 'deta', 'mudete', 'mu kudeta'),
  makeBantuVerb('kukola', 'travailler / faire', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'kola', 'kozire', 'na', 'nta', 'kaba', 'kola', 'mukole', 'mu kukola'),
  makeBantuVerb('kugenda', 'aller', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'genda', 'gendire', 'na', 'nta', 'kaba', 'genda', 'mugende', 'mu kugenda'),
  makeBantuVerb('kuza', 'venir', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'za', 'zire', 'na', 'nta', 'kaba', 'za', 'muze', 'mu kuza'),
  makeBantuVerb('kulya', 'manger', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'lya', 'lire', 'na', 'nta', 'kaba', 'lya', 'mulye', 'mu kulya'),
  makeBantuVerb('kunywa', 'boire', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'nywa', 'nywere', 'na', 'nta', 'kaba', 'nywa', 'munywe', 'mu kunywa'),
  makeBantuVerb('kukunda', 'aimer', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'kunda', 'kunzire', 'na', 'nta', 'kaba', 'kunda', 'mukunde', 'mu kukunda'),
  makeBantuVerb('kuyiga', 'apprendre', ['n', 'o', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'ya', 'twa', 'mwa', 'ba'], 'yiga', 'yizire', 'na', 'nta', 'kaba', 'yiga', 'muyige', 'mu kuyiga'),
];

const KIFULIIRU_PRONOUNS = ['Nye (je)', 'We (tu)', 'Ye (il/elle)', 'Twe (nous)', 'Mwe (vous)', 'Bo (ils/elles)'];
const KIFULIIRU_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'na', 'nta', 'kaba', 'ba', 'mube', 'mu kuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntuli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('kudeta', 'parler / dire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'deta', 'desiri', 'na', 'nta', 'kaba', 'deta', 'mudete', 'mu kudeta'),
  makeBantuVerb('kukola', 'travailler / faire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kola', 'koziri', 'na', 'nta', 'kaba', 'kola', 'mukole', 'mu kukola'),
  makeBantuVerb('kugenda', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendiri', 'na', 'nta', 'kaba', 'genda', 'mugende', 'mu kugenda'),
  makeBantuVerb('kuyija', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yija', 'yijiri', 'na', 'nta', 'kaba', 'yija', 'muyije', 'mu kuyija'),
  makeBantuVerb('kulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'liri', 'na', 'nta', 'kaba', 'lya', 'mulye', 'mu kulya'),
  makeBantuVerb('kunywa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywiri', 'na', 'nta', 'kaba', 'nywa', 'munywe', 'mu kunywa'),
  makeBantuVerb('kukunda', 'aimer', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kunda', 'kunziri', 'na', 'nta', 'kaba', 'kunda', 'mukunde', 'mu kukunda'),
  makeBantuVerb('kuyiga', 'apprendre', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yiga', 'yiziri', 'na', 'nta', 'kaba', 'yiga', 'muyige', 'mu kuyiga'),
];

const KINANDE_PRONOUNS = ['Ingye (je)', 'Iwe (tu)', 'Iyo (il/elle)', 'Itwe (nous)', 'Inywe (vous)', 'Ibo (ils/elles)'];
const KINANDE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('eribya', 'être', ['ndi', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'bya', 'abire', 'kasya', 'ta_te', 'kamabya', 'bya', 'mubye', 'omu eribya', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['sindiri', 'siuli', 'siali', 'situli', 'simuli', 'sibali']),
  makeBantuVerb('eribuga', 'parler / dire', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'buga', 'bugire', 'kasya', 'ta_te', 'kamabya', 'buga', 'mubuge', 'omu eribuga'),
  makeBantuVerb('erikola', 'travailler / faire', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kola', 'kolire', 'kasya', 'ta_te', 'kamabya', 'kola', 'mukole', 'omu erikola'),
  makeBantuVerb('erigenda', 'aller', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendire', 'kasya', 'ta_te', 'kamabya', 'genda', 'mugende', 'omu erigenda'),
  makeBantuVerb('eriyasa', 'venir', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yasa', 'asire', 'kasya', 'ta_te', 'kamabya', 'asa', 'muyase', 'omu eriyasa'),
  makeBantuVerb('erilya', 'manger', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lire', 'kasya', 'ta_te', 'kamabya', 'lya', 'mulye', 'omu erilya'),
  makeBantuVerb('erinywa', 'boire', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywire', 'kasya', 'ta_te', 'kamabya', 'nywa', 'munywe', 'omu erinywa'),
  makeBantuVerb('erianza', 'aimer', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'anza', 'anzire', 'kasya', 'ta_te', 'kamabya', 'anza', 'mwanze', 'omu erianza'),
  makeBantuVerb('eriyiga', 'apprendre', ['nga', 'uka', 'aka', 'tuka', 'muka', 'baka'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yiga', 'yigire', 'kasya', 'ta_te', 'kamabya', 'yiga', 'muyige', 'omu eriyiga'),
];

const KITEMBO_PRONOUNS = ['Nye (je)', 'We (tu)', 'Ye (il/elle)', 'Twe (nous)', 'Mwe (vous)', 'Bo (ils/elles)'];
const KITEMBO_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'ka', 'nta', 'kaba', 'ba', 'mube', 'mu kuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntuli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('kubuga', 'parler', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'buga', 'bugire', 'ka', 'nta', 'kaba', 'buga', 'mubuge', 'mu kubuga'),
  makeBantuVerb('kukola', 'travailler', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kola', 'kozire', 'ka', 'nta', 'kaba', 'kola', 'mukole', 'mu kukola'),
  makeBantuVerb('kugenda', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendire', 'ka', 'nta', 'kaba', 'genda', 'mugende', 'mu kugenda'),
  makeBantuVerb('kuja', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'ja', 'jire', 'ka', 'nta', 'kaba', 'ja', 'muje', 'mu kuja'),
  makeBantuVerb('kulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lire', 'ka', 'nta', 'kaba', 'lya', 'mulye', 'mu kulya'),
  makeBantuVerb('kunywa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywire', 'ka', 'nta', 'kaba', 'nywa', 'munywe', 'mu kunywa'),
  makeBantuVerb('kukunda', 'aimer', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kunda', 'kundire', 'ka', 'nta', 'kaba', 'kunda', 'mukunde', 'mu kukunda'),
  makeBantuVerb('kusoma', 'apprendre / étudier', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'soma', 'somire', 'ka', 'nta', 'kaba', 'soma', 'musome', 'mu kusoma'),
];

const KIREGA_PRONOUNS = ['Nne (je)', 'Uwe (tu)', 'Yeye (il/elle)', 'Bise (nous)', 'Binyu (vous)', 'Babo (ils/elles)'];
const KIREGA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'ka', 'nta', 'kaba', 'ba', 'mube', 'mu kuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntuli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('kutenda', 'parler / dire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'tenda', 'tendile', 'ka', 'nta', 'kaba', 'tenda', 'mutende', 'mu kutenda'),
  makeBantuVerb('kukita', 'travailler / faire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kita', 'kitile', 'ka', 'nta', 'kaba', 'kita', 'mukite', 'mu kukita'),
  makeBantuVerb('kugenda', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendile', 'ka', 'nta', 'kaba', 'genda', 'mugende', 'mu kugenda'),
  makeBantuVerb('kuza', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'za', 'zile', 'ka', 'nta', 'kaba', 'za', 'muze', 'mu kuza'),
  makeBantuVerb('kulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lile', 'ka', 'nta', 'kaba', 'lya', 'mulye', 'mu kulya'),
  makeBantuVerb('kunywa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywile', 'ka', 'nta', 'kaba', 'nywa', 'munywe', 'mu kunywa'),
  makeBantuVerb('kukunda', 'aimer', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kunda', 'kundile', 'ka', 'nta', 'kaba', 'kunda', 'mukunde', 'mu kukunda'),
  makeBantuVerb('kuyiga', 'apprendre', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yiga', 'yigile', 'ka', 'nta', 'kaba', 'yiga', 'muyige', 'mu kuyiga'),
];

const KIBEMBA_PRONOUNS = ['Ine (je)', 'Iwe (tu)', 'Wena (il/elle)', 'Ifwe (nous)', 'Imwe (vous)', 'Bena (ils/elles)'];
const KIBEMBA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('ukuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'ka', 'shi', 'nga', 'ba', 'beni', 'mu ukuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['nshili', 'tauli', 'tali', 'tatuli', 'tamuli', 'tabali']),
  makeBantuVerb('ukulanda', 'parler', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'landa', 'landile', 'ka', 'shi', 'nga', 'landa', 'landeni', 'mu ukulanda'),
  makeBantuVerb('ukubomba', 'travailler', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'bomba', 'bombele', 'ka', 'shi', 'nga', 'bomba', 'bombeni', 'mu ukubomba'),
  makeBantuVerb('ukuya', 'aller', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'ya', 'ile', 'ka', 'shi', 'nga', 'kabiye', 'yeni', 'mu ukuya'),
  makeBantuVerb('ukwisa', 'venir', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'isa', 'ishile', 'ka', 'shi', 'nga', 'isa', 'iseni', 'mu ukwisa'),
  makeBantuVerb('ukulya', 'manger', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lile', 'ka', 'shi', 'nga', 'lya', 'lyeni', 'mu ukulya'),
  makeBantuVerb('ukunwa', 'boire', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nwa', 'nwene', 'ka', 'shi', 'nga', 'nwa', 'nweni', 'mu ukunwa'),
  makeBantuVerb('ukutemwa', 'aimer', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'temwa', 'temenwe', 'ka', 'shi', 'nga', 'temwa', 'temweni', 'mu ukutemwa'),
  makeBantuVerb('ukusambilila', 'apprendre', ['nde', 'ule', 'ale', 'tule', 'mule', 'bale'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'sambilila', 'sambilile', 'ka', 'shi', 'nga', 'sambilila', 'sambilileni', 'mu ukusambilila'),
];

const KILUBA_PRONOUNS = ['Ami (je)', 'Abe (tu)', 'Aye (il/elle)', 'Batwe (nous)', 'Banwe (vous)', 'Abo (ils/elles)'];
const KILUBA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kwikala', 'être', ['n', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'di', 'ikele', 'ka', 'nta', 'shi', 'ikala', 'ikalai', 'mu kwikala', ['ndi', 'udi', 'udi', 'tudi', 'mudi', 'badi'], ['nkidipo', 'kudipo', 'kadipo', 'ketudipo', 'kemudipo', 'kabadipo']),
  makeBantuVerb('kunena', 'parler', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'nena', 'nene', 'ka', 'nta', 'shi', 'nena', 'nenai', 'mu kunena'),
  makeBantuVerb('kwingila', 'travailler', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'ingila', 'ingile', 'ka', 'nta', 'shi', 'ingila', 'ingilai', 'mu kwingila'),
  makeBantuVerb('kwenda', 'aller', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'enda', 'endele', 'ka', 'nta', 'shi', 'enda', 'endai', 'mu kwenda'),
  makeBantuVerb('kwiya', 'venir', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'iya', 'iyile', 'ka', 'nta', 'shi', 'iya', 'iyai', 'mu kwiya'),
  makeBantuVerb('kudya', 'manger', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'dya', 'dile', 'ka', 'nta', 'shi', 'dya', 'dyai', 'mu kudya'),
  makeBantuVerb('kutoma', 'boire', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'toma', 'tomene', 'ka', 'nta', 'shi', 'toma', 'tomai', 'mu kutoma'),
  makeBantuVerb('kuswa', 'aimer', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'swa', 'swele', 'ka', 'nta', 'shi', 'swa', 'swai', 'mu kuswa'),
  makeBantuVerb('kufunda', 'apprendre', ['ne', 'u', 'u', 'tu', 'mu', 'ba'], ['na', 'wa', 'wa', 'twa', 'mwa', 'ba'], 'funda', 'fundile', 'ka', 'nta', 'shi', 'funda', 'fundai', 'mu kufunda'),
];

const KITETELA_PRONOUNS = ['Dimi (je)', 'We (tu)', 'Nde (il/elle)', 'Sho (nous)', 'Nyonyi (vous)', 'Vo (ils/elles)'];
const KITETELA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('ikala', 'être', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'ikala', 'ikadi', 'ayo', 'ta_te', 'ngaka', 'ikala', 'loikale', 'l’ikala', ['di', 'odi', 'adi', 'todi', 'lodi', 'wadi'], ['hadi', 'hodi', 'hadi', 'hatodi', 'halodi', 'hawadi']),
  makeBantuVerb('teka', 'parler', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'teka', 'teki', 'ayo', 'ta_te', 'ngaka', 'teka', 'loteke', 'la teka'),
  makeBantuVerb('kamba', 'travailler', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'kamba', 'kambi', 'ayo', 'ta_te', 'ngaka', 'kamba', 'lokambe', 'la kamba'),
  makeBantuVerb('tsho', 'aller', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'tsho', 'tshoki', 'ayo', 'ta_te', 'ngaka', 'tsho', 'lotsho', 'la tsho'),
  makeBantuVerb('ya', 'venir', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'ya', 'yaki', 'ayo', 'ta_te', 'ngaka', 'yaka', 'loye', 'la ya'),
  makeBantuVerb('ole', 'manger', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'le', 'leki', 'ayo', 'ta_te', 'ngaka', 'le', 'lole', 'l’ole'),
  makeBantuVerb('onwo', 'boire', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'nwo', 'nwoki', 'ayo', 'ta_te', 'ngaka', 'nwo', 'lonwo', 'l’onwo'),
  makeBantuVerb('langa', 'aimer', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'langa', 'langi', 'ayo', 'ta_te', 'ngaka', 'langa', 'lolange', 'la langa'),
  makeBantuVerb('eka', 'apprendre', ['la', 'o', 'a', 'to', 'lo', 'wa'], ['lak', 'ok', 'ak', 'tok', 'lok', 'wak'], 'eka', 'eki', 'ayo', 'ta_te', 'ngaka', 'eka', 'loeke', 'l’eka'),
];

const LOMONGO_PRONOUNS = ['Emi (je)', 'Ewe (tu)', 'Ende (il/elle)', 'Iso (nous)', 'Inyo (vous)', 'Iyo (ils/elles)'];
const LOMONGO_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('bozala', 'être', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'le', 'zali', 'ko', 'ta_te', 'ngaka', 'zala', 'bozale', 'o bozala', ['ndi', 'ole', 'ale', 'tole', 'bole', 'bale'], ['ntandi', 'ntole', 'ntale', 'ntatole', 'ntabole', 'ntabale']),
  makeBantuVerb('boloba', 'parler', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'loba', 'lobaki', 'ko', 'ta_te', 'ngaka', 'loba', 'bolobe', 'o boloba'),
  makeBantuVerb('bokamba', 'travailler', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'kamba', 'kambaki', 'ko', 'ta_te', 'ngaka', 'kamba', 'bokambe', 'o bokamba'),
  makeBantuVerb('bokenda', 'aller', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'kenda', 'kendaki', 'ko', 'ta_te', 'ngaka', 'kenda', 'bokende', 'o bokenda'),
  makeBantuVerb('boya', 'venir', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'ya', 'yaki', 'ko', 'ta_te', 'ngaka', 'yaka', 'boye', 'o boya'),
  makeBantuVerb('bola', 'manger', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'le', 'leki', 'ko', 'ta_te', 'ngaka', 'la', 'bole', 'o bola'),
  makeBantuVerb('bonwa', 'boire', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'nwa', 'nwaki', 'ko', 'ta_te', 'ngaka', 'nwa', 'bonwe', 'o bonwa'),
  makeBantuVerb('bolanga', 'aimer', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'langa', 'langaki', 'ko', 'ta_te', 'ngaka', 'langa', 'bolange', 'o bolanga'),
  makeBantuVerb('boeka', 'apprendre', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'eka', 'ekaki', 'ko', 'ta_te', 'ngaka', 'eka', 'boeke', 'o boeka'),
];

const KIYAKA_PRONOUNS = ['Mono (je)', 'Nge (tu)', 'Yandi (il/elle)', 'Beto (nous)', 'Beno (vous)', 'Bau (ils/elles)'];
const KIYAKA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kukala', 'être', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'kala', 'kele', 'ka', 've_end', 'kana', 'kala', 'lukala', 'mu kukala', ['nkala', 'ukala', 'kakala', 'tukala', 'lukala', 'bakala'], ['nkala ve', 'ukala ve', 'kakala ve', 'tukala ve', 'lukala ve', 'bakala ve']),
  makeBantuVerb('kuzonzila', 'parler', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'zonzila', 'zonzidi', 'ka', 've_end', 'kana', 'zonzila', 'luzonzila', 'mu kuzonzila'),
  makeBantuVerb('kusala', 'travailler', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'sala', 'sadidi', 'ka', 've_end', 'kana', 'sala', 'lusala', 'mu kusala'),
  makeBantuVerb('kwenda', 'aller', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'kwenda', 'ele', 'ka', 've_end', 'kana', 'wenda', 'luwenda', 'mu kwenda'),
  makeBantuVerb('kwiza', 'venir', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'kwiza', 'izidi', 'ka', 've_end', 'kana', 'wiza', 'luwiza', 'mu kwiza'),
  makeBantuVerb('kudya', 'manger', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'dya', 'didi', 'ka', 've_end', 'kana', 'dya', 'ludya', 'mu kudya'),
  makeBantuVerb('kunwa', 'boire', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'nwa', 'nwini', 'ka', 've_end', 'kana', 'nwa', 'lunwa', 'mu kunwa'),
  makeBantuVerb('kuzola', 'aimer', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'zola', 'zolele', 'ka', 've_end', 'kana', 'zola', 'luzola', 'mu kuzola'),
  makeBantuVerb('kulonguka', 'apprendre', ['n', 'u', 'ka', 'tu', 'lu', 'ba'], ['na', 'wa', 'ka', 'twa', 'lwa', 'ba'], 'longuka', 'longukidi', 'ka', 've_end', 'kana', 'longuka', 'lulonguka', 'mu kulonguka'),
];

const PAZANDE_SUBJ: [string, string, string, string, string, string] = ['Mi', 'Mo', 'Ko', 'Ani', 'Oni', 'I'];
const PAZANDE_PRONOUNS = ['Mi (je)', 'Mo (tu)', 'Ko (il/elle)', 'Ani (nous)', 'Oni (vous)', 'I (ils/elles)'];
const PAZANDE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeAnalyticVerb('du', 'être', PAZANDE_SUBJ, '', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo du', 'oni du', 'ka du', 'du'),
  makeAnalyticVerb('gumbapay', 'parler', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo gumbapay', 'oni gumbapay', 'ka gumbapay', 'gumbapay'),
  makeAnalyticVerb('manga sunge', 'travailler', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo manga sunge', 'oni manga sunge', 'ka manga sunge', 'manga sunge'),
  makeAnalyticVerb('ndu', 'aller', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo ndu', 'oni ndu', 'ka ndu', 'ndu'),
  makeAnalyticVerb('ye', 'venir', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo ye', 'oni ye', 'ka ye', 'ye'),
  makeAnalyticVerb('ri', 'manger', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo ri', 'oni ri', 'ka ri', 'ri'),
  makeAnalyticVerb('mbira', 'boire', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo mbira', 'oni mbira', 'ka mbira', 'mbira'),
  makeAnalyticVerb('kpinyemu', 'aimer', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo kpinyemu', 'oni kpinyemu', 'ka kpinyemu', 'kpinyemu'),
  makeAnalyticVerb('wirika', 'apprendre', PAZANDE_SUBJ, 'na-', 'na-', 'a-', 'ni-', 'a-', 'te', 'ya', 'ka', 'mo wirika', 'oni wirika', 'ka wirika', 'wirika'),
];

const ALUR_SUBJ: [string, string, string, string, string, string] = ['An', 'In', 'En', 'Wan', 'Wun', 'Gin'];
const ALUR_PRONOUNS = ['An (je)', 'In (tu)', 'En (il/elle)', 'Wan (nous)', 'Wun (vous)', 'Gin (ils/elles)'];
const ALUR_VERBS: ExtendedRegionalVerbSpec[] = [
  makeAnalyticVerb('bedo', 'être', ALUR_SUBJ, '', 'tie ka', 'obedo', 'bi-', 'ku', '', 'ubed', 'kono', 'bed', 'wubed', 'ka bedo', 'bedo'),
  makeAnalyticVerb('weco', 'parler', ALUR_SUBJ, '', 'tie ka', 'oweco', 'bi-', 'ku', '', 'uwec', 'kono', 'wec', 'wuwec', 'ka weco', 'weco'),
  makeAnalyticVerb('tiyo', 'travailler', ALUR_SUBJ, '', 'tie ka', 'otiyo', 'bi-', 'ku', '', 'utii', 'kono', 'tii', 'wutii', 'ka tiyo', 'tiyo'),
  makeAnalyticVerb('cidho', 'aller', ALUR_SUBJ, '', 'tie ka', 'ocidho', 'bi-', 'ku', '', 'ucidh', 'kono', 'cidh', 'wucidh', 'ka cidho', 'cidho'),
  makeAnalyticVerb('bino', 'venir', ALUR_SUBJ, '', 'tie ka', 'obino', 'bi-', 'ku', '', 'ubin', 'kono', 'bin', 'wubin', 'ka bino', 'bino'),
  makeAnalyticVerb('camo', 'manger', ALUR_SUBJ, '', 'tie ka', 'ocamo', 'bi-', 'ku', '', 'ucam', 'kono', 'cam', 'wucam', 'ka camo', 'camo'),
  makeAnalyticVerb('madho', 'boire', ALUR_SUBJ, '', 'tie ka', 'omadho', 'bi-', 'ku', '', 'umadh', 'kono', 'madh', 'wumadh', 'ka madho', 'madho'),
  makeAnalyticVerb('maro', 'aimer', ALUR_SUBJ, '', 'tie ka', 'omaro', 'bi-', 'ku', '', 'umar', 'kono', 'mar', 'wumar', 'ka maro', 'maro'),
  makeAnalyticVerb('ponjo', 'apprendre', ALUR_SUBJ, '', 'tie ka', 'oponjo', 'bi-', 'ku', '', 'uponj', 'kono', 'ponj', 'wuponj', 'ka ponjo', 'ponjo'),
];

const NGBANDI_SUBJ: [string, string, string, string, string, string] = ['Mbi', 'Mo', 'Lo', 'E', 'I', 'Ala'];
const NGBANDI_PRONOUNS = ['Mbi (je)', 'Mo (tu)', 'Lo (il/elle)', 'E (nous)', 'I (vous)', 'Ala (ils/elles)'];
const NGBANDI_VERBS: ExtendedRegionalVerbSpec[] = [
  makeAnalyticVerb('du', 'être', NGBANDI_SUBJ, '', 'yeke', 'du we', 'ma', '', 'pe', 'si', 'tongo', 'mo du', 'i du', 'ti du', 'du'),
  makeAnalyticVerb('tene', 'parler', NGBANDI_SUBJ, '', 'ndo', 'tene we', 'ma', '', 'pe', 'si', 'tongo', 'mo tene', 'i tene', 'ti tene', 'tene'),
  makeAnalyticVerb('li kua', 'travailler', NGBANDI_SUBJ, '', 'ndo', 'li kua we', 'ma', '', 'pe', 'si', 'tongo', 'mo li kua', 'i li kua', 'ti li kua', 'li kua'),
  makeAnalyticVerb('gwe', 'aller', NGBANDI_SUBJ, '', 'ndo', 'gwe we', 'ma', '', 'pe', 'si', 'tongo', 'mo gwe', 'i gwe', 'ti gwe', 'gwe'),
  makeAnalyticVerb('ga', 'venir', NGBANDI_SUBJ, '', 'ndo', 'ga we', 'ma', '', 'pe', 'si', 'tongo', 'mo ga', 'i ga', 'ti ga', 'ga'),
  makeAnalyticVerb('te', 'manger', NGBANDI_SUBJ, '', 'ndo', 'te we', 'ma', '', 'pe', 'si', 'tongo', 'mo te', 'i te', 'ti te', 'te'),
  makeAnalyticVerb('nyo', 'boire', NGBANDI_SUBJ, '', 'ndo', 'nyo we', 'ma', '', 'pe', 'si', 'tongo', 'mo nyo', 'i nyo', 'ti nyo', 'nyo'),
  makeAnalyticVerb('ye', 'aimer', NGBANDI_SUBJ, '', 'ndo', 'ye we', 'ma', '', 'pe', 'si', 'tongo', 'mo ye', 'i ye', 'ti ye', 'ye'),
  makeAnalyticVerb('manda', 'apprendre', NGBANDI_SUBJ, '', 'ndo', 'manda we', 'ma', '', 'pe', 'si', 'tongo', 'mo manda', 'i manda', 'ti manda', 'manda'),
];

const KIHUNDE_PRONOUNS = ['Nye (je)', 'We (tu)', 'Ye (il/elle)', 'Twe (nous)', 'Mwe (vous)', 'Bo (ils/elles)'];
const KIHUNDE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'na', 'nta', 'kaba', 'ba', 'mube', 'mu kuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntuli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('kubuga', 'parler / dire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'buga', 'bugire', 'na', 'nta', 'kaba', 'buga', 'mubuge', 'mu kubuga'),
  makeBantuVerb('kukola', 'travailler / faire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kola', 'kozire', 'na', 'nta', 'kaba', 'kola', 'mukole', 'mu kukola'),
  makeBantuVerb('kugenda', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendire', 'na', 'nta', 'kaba', 'genda', 'mugende', 'mu kugenda'),
  makeBantuVerb('kuja', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'ja', 'jire', 'na', 'nta', 'kaba', 'ja', 'muje', 'mu kuja'),
  makeBantuVerb('kulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lire', 'na', 'nta', 'kaba', 'lya', 'mulye', 'mu kulya'),
  makeBantuVerb('kunywa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywire', 'na', 'nta', 'kaba', 'nywa', 'munywe', 'mu kunywa'),
  makeBantuVerb('kukunda', 'aimer', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kunda', 'kunzire', 'na', 'nta', 'kaba', 'kunda', 'mukunde', 'mu kukunda'),
  makeBantuVerb('kuyiga', 'apprendre', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yiga', 'yigire', 'na', 'nta', 'kaba', 'yiga', 'muyige', 'mu kuyiga'),
];

const KINYANGA_PRONOUNS = ['Nye (je)', 'Uwe (tu)', 'Ye (il/elle)', 'Twe (nous)', 'Mwe (vous)', 'Bo (ils/elles)'];
const KINYANGA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'ka', 'nta', 'kaba', 'ba', 'mube', 'mu kuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntuli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('kubuga', 'parler', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'buga', 'bugire', 'ka', 'nta', 'kaba', 'buga', 'mubuge', 'mu kubuga'),
  makeBantuVerb('kukola', 'travailler', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kola', 'kolire', 'ka', 'nta', 'kaba', 'kola', 'mukole', 'mu kukola'),
  makeBantuVerb('kugenda', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendire', 'ka', 'nta', 'kaba', 'genda', 'mugende', 'mu kugenda'),
  makeBantuVerb('kuja', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'ja', 'jire', 'ka', 'nta', 'kaba', 'ja', 'muje', 'mu kuja'),
  makeBantuVerb('kulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lire', 'ka', 'nta', 'kaba', 'lya', 'mulye', 'mu kulya'),
  makeBantuVerb('kunywa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywire', 'ka', 'nta', 'kaba', 'nywa', 'munywe', 'mu kunywa'),
  makeBantuVerb('kukunda', 'aimer', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kunda', 'kundire', 'ka', 'nta', 'kaba', 'kunda', 'mukunde', 'mu kukunda'),
  makeBantuVerb('kusoma', 'apprendre / lire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'soma', 'somire', 'ka', 'nta', 'kaba', 'soma', 'musome', 'mu kusoma'),
];

const KINYINDU_PRONOUNS = ['Nne (je)', 'Uwe (tu)', 'Yeye (il/elle)', 'Twe (nous)', 'Mwe (vous)', 'Bo (ils/elles)'];
const KINYINDU_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'na', 'nta', 'kaba', 'ba', 'mube', 'mu kuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['ntandi', 'ntuli', 'ntali', 'ntatuli', 'ntamuli', 'ntabali']),
  makeBantuVerb('kudeta', 'parler / dire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'deta', 'desire', 'na', 'nta', 'kaba', 'deta', 'mudete', 'mu kudeta'),
  makeBantuVerb('kukola', 'travailler', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kola', 'kozire', 'na', 'nta', 'kaba', 'kola', 'mukole', 'mu kukola'),
  makeBantuVerb('kugenda', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'genda', 'gendire', 'na', 'nta', 'kaba', 'genda', 'mugende', 'mu kugenda'),
  makeBantuVerb('kuza', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'za', 'zire', 'na', 'nta', 'kaba', 'za', 'muze', 'mu kuza'),
  makeBantuVerb('kulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lire', 'na', 'nta', 'kaba', 'lya', 'mulye', 'mu kulya'),
  makeBantuVerb('kunywa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nywa', 'nywire', 'na', 'nta', 'kaba', 'nywa', 'munywe', 'mu kunywa'),
  makeBantuVerb('kukunda', 'aimer', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'kunda', 'kunzire', 'na', 'nta', 'kaba', 'kunda', 'mukunde', 'mu kukunda'),
  makeBantuVerb('kuyiga', 'apprendre', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'yiga', 'yigire', 'na', 'nta', 'kaba', 'yiga', 'muyige', 'mu kuyiga'),
];

const KISONGYE_PRONOUNS = ['Ami (je)', 'Obe (tu)', 'Aye (il/elle)', 'Atwe (nous)', 'Anwe (vous)', 'Abo (ils/elles)'];
const KISONGYE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuikala', 'être', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'di', 'ikele', 'ka', 'nta', 'shi', 'ikala', 'ikalai', 'mu kuikala', ['ndi', 'udi', 'udi', 'tudi', 'nudi', 'badi'], ['tshidi', 'kudi', 'kadi', 'tatudi', 'tanudi', 'tabadi']),
  makeBantuVerb('kuakula', 'parler', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'akula', 'akwile', 'ka', 'nta', 'shi', 'akula', 'akulai', 'mu kuakula'),
  makeBantuVerb('kukita', 'travailler / faire', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'kita', 'kitshile', 'ka', 'nta', 'shi', 'kita', 'kitai', 'mu kukita'),
  makeBantuVerb('kuenda', 'aller', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'enda', 'endele', 'ka', 'nta', 'shi', 'enda', 'endai', 'mu kuenda'),
  makeBantuVerb('kufika', 'venir / arriver', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'fika', 'fikile', 'ka', 'nta', 'shi', 'fika', 'fikai', 'mu kufika'),
  makeBantuVerb('kudya', 'manger', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'dya', 'dile', 'ka', 'nta', 'shi', 'dya', 'dyai', 'mu kudya'),
  makeBantuVerb('kutoma', 'boire', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'toma', 'tomene', 'ka', 'nta', 'shi', 'toma', 'tomai', 'mu kutoma'),
  makeBantuVerb('kufula', 'aimer', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'fula', 'fulile', 'ka', 'nta', 'shi', 'fula', 'fulai', 'mu kufula'),
  makeBantuVerb('kulonga', 'apprendre', ['n', 'u', 'a', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'longa', 'longele', 'ka', 'nta', 'shi', 'longa', 'longai', 'mu kulonga'),
];

const TSHOKWE_PRONOUNS = ['Yami (je)', 'Yena (tu)', 'Iye (il/elle)', 'Yetwe (nous)', 'Yenwe (vous)', 'Ayo (ils/elles)'];
const TSHOKWE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kupwa', 'être', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'li', 'apwile', 'mu', 'ta_te', 'chi', 'pwa', 'pwenenu', 'mu kupwa', ['nguli', 'uli', 'ali', 'tuli', 'nuli', 'ali'], ['chinguli', 'kuli', 'kali', 'katuli', 'kanuli', 'kaali']),
  makeBantuVerb('kuhanjika', 'parler', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'hanjika', 'hanjikile', 'mu', 'ta_te', 'chi', 'hanjika', 'hanjikenu', 'mu kuhanjika'),
  makeBantuVerb('kukalakala', 'travailler', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'kalakala', 'kalakale', 'mu', 'ta_te', 'chi', 'kalakala', 'kalakalenu', 'mu kukalakala'),
  makeBantuVerb('kuya', 'aller', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'ya', 'yile', 'mu', 'ta_te', 'chi', 'yako', 'yenu', 'mu kuya'),
  makeBantuVerb('kwiza', 'venir', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'iza', 'izile', 'mu', 'ta_te', 'chi', 'iza', 'izenu', 'mu kwiza'),
  makeBantuVerb('kulia', 'manger', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'lia', 'lile', 'mu', 'ta_te', 'chi', 'lia', 'lienu', 'mu kulia'),
  makeBantuVerb('kunwa', 'boire', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'nwa', 'nwene', 'mu', 'ta_te', 'chi', 'nwa', 'nwenu', 'mu kunwa'),
  makeBantuVerb('kuzanga', 'aimer', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'zanga', 'zangile', 'mu', 'ta_te', 'chi', 'zanga', 'zangenu', 'mu kuzanga'),
  makeBantuVerb('kulilongesa', 'apprendre', ['ngu', 'u', 'a', 'tu', 'nu', 'a'], ['na', 'wa', 'a', 'twa', 'nwa', 'a'], 'lilongesa', 'lilongesele', 'mu', 'ta_te', 'chi', 'lilongesa', 'lilongesenu', 'mu kulilongesa'),
];

const KILUNDA_PRONOUNS = ['Yam (je)', 'Ey (tu)', 'Ndiy (il/elle)', 'Etu (nous)', 'Enu (vous)', 'Awu (ils/elles)'];
const KILUNDA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kwikal', 'être', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'di', 'ikala', 'ka', 'nta', 'anch', 'ikal', 'ikalany', 'mu kwikal', ['ndi', 'udi', 'udi', 'tudi', 'nudi', 'adi'], ['kidi', 'kudi', 'kadi', 'katudi', 'kanudi', 'kaadi']),
  makeBantuVerb('kulond', 'parler', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'lond', 'londa', 'ka', 'nta', 'anch', 'lond', 'londany', 'mu kulond'),
  makeBantuVerb('kusal', 'travailler / faire', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'sal', 'sala', 'ka', 'nta', 'anch', 'sal', 'salany', 'mu kusal'),
  makeBantuVerb('kuya', 'aller', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'ya', 'yila', 'ka', 'nta', 'anch', 'yang', 'yany', 'mu kuya'),
  makeBantuVerb('kwez', 'venir', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'ez', 'eza', 'ka', 'nta', 'anch', 'ez', 'ezany', 'mu kwez'),
  makeBantuVerb('kudya', 'manger', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'dya', 'dila', 'ka', 'nta', 'anch', 'dya', 'dyany', 'mu kudya'),
  makeBantuVerb('kunwa', 'boire', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'nwa', 'nwina', 'ka', 'nta', 'anch', 'nwa', 'nwany', 'mu kunwa'),
  makeBantuVerb('kukat', 'aimer', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'kat', 'kata', 'ka', 'nta', 'anch', 'kat', 'katany', 'mu kukat'),
  makeBantuVerb('kwijikish', 'apprendre / connaître', ['n', 'u', 'u', 'tu', 'nu', 'a'], ['na', 'wa', 'wa', 'twa', 'nwa', 'a'], 'ijikish', 'ijikisha', 'ka', 'nta', 'anch', 'ijikish', 'ijikishany', 'mu kwijikish'),
];

const KITABWA_PRONOUNS = ['Nemi (je)', 'Wemwe (tu)', 'Yeye (il/elle)', 'Ifwe (nous)', 'Imwe (vous)', 'Babo (ils/elles)'];
const KITABWA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('ukuba', 'être', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'li', 'aba', 'ka', 'shi', 'nga', 'ba', 'beni', 'mu ukuba', ['ndi', 'uli', 'ali', 'tuli', 'muli', 'bali'], ['nshili', 'tauli', 'tali', 'tatuli', 'tamuli', 'tabali']),
  makeBantuVerb('ukulanda', 'parler', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'landa', 'landile', 'ka', 'shi', 'nga', 'landa', 'landeni', 'mu ukulanda'),
  makeBantuVerb('ukubomba', 'travailler', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'bomba', 'bombele', 'ka', 'shi', 'nga', 'bomba', 'bombeni', 'mu ukubomba'),
  makeBantuVerb('ukuya', 'aller', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'ya', 'ile', 'ka', 'shi', 'nga', 'ya', 'yeni', 'mu ukuya'),
  makeBantuVerb('ukwisa', 'venir', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'isa', 'ishile', 'ka', 'shi', 'nga', 'isa', 'iseni', 'mu ukwisa'),
  makeBantuVerb('ukulya', 'manger', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'lya', 'lile', 'ka', 'shi', 'nga', 'lya', 'lyeni', 'mu ukulya'),
  makeBantuVerb('ukunwa', 'boire', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'nwa', 'nwene', 'ka', 'shi', 'nga', 'nwa', 'nweni', 'mu ukunwa'),
  makeBantuVerb('ukutemwa', 'aimer', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'temwa', 'temenwe', 'ka', 'shi', 'nga', 'temwa', 'temweni', 'mu ukutemwa'),
  makeBantuVerb('ukusambilila', 'apprendre', ['n', 'u', 'a', 'tu', 'mu', 'ba'], ['na', 'wa', 'a', 'twa', 'mwa', 'ba'], 'sambilila', 'sambilile', 'ka', 'shi', 'nga', 'sambilila', 'sambilileni', 'mu ukusambilila'),
];

const KIPENDE_PRONOUNS = ['Ami (je)', 'Eye (tu)', 'Yandi (il/elle)', 'Etu (nous)', 'Enu (vous)', 'Awo (ils/elles)'];
const KIPENDE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kukala', 'être', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'kala', 'kele', 'ka', 've_end', 'kana', 'kala', 'kalenu', 'mu kukala', ['ndi', 'udi', 'udi', 'tudi', 'nudi', 'badi'], ['ndi ve', 'udi ve', 'udi ve', 'tudi ve', 'nudi ve', 'badi ve']),
  makeBantuVerb('kutuba', 'parler', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'tuba', 'tubile', 'ka', 've_end', 'kana', 'tuba', 'tubenu', 'mu kutuba'),
  makeBantuVerb('kukalakala', 'travailler', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'kalakala', 'kalakele', 'ka', 've_end', 'kana', 'kalakala', 'kalakalenu', 'mu kukalakala'),
  makeBantuVerb('kuya', 'aller', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'ya', 'yile', 'ka', 've_end', 'kana', 'yenda', 'yenu', 'mu kuya'),
  makeBantuVerb('kwiza', 'venir', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'iza', 'izile', 'ka', 've_end', 'kana', 'iza', 'izenu', 'mu kwiza'),
  makeBantuVerb('kudya', 'manger', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'dya', 'dile', 'ka', 've_end', 'kana', 'dya', 'dyenu', 'mu kudya'),
  makeBantuVerb('kunwa', 'boire', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'nwa', 'nwini', 'ka', 've_end', 'kana', 'nwa', 'nwenu', 'mu kunwa'),
  makeBantuVerb('kuzola', 'aimer', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'zola', 'zolele', 'ka', 've_end', 'kana', 'zola', 'zolenu', 'mu kuzola'),
  makeBantuVerb('kulonguka', 'apprendre', ['n', 'u', 'ka', 'tu', 'nu', 'ba'], ['na', 'wa', 'wa', 'twa', 'nwa', 'ba'], 'longuka', 'longukile', 'ka', 've_end', 'kana', 'longuka', 'longukenu', 'mu kulonguka'),
];

const KITEKE_PRONOUNS = ['Me (je)', 'Nge (tu)', 'Nde (il/elle)', 'Biso (nous)', 'Beno (vous)', 'Bo (ils/elles)'];
const KITEKE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('kuba', 'être', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'li', 'aba', 'ka', 've_end', 'kana', 'ba', 'lube', 'mu kuba', ['ndi', 'uli', 'ali', 'tuli', 'luli', 'bali'], ['ndi ve', 'uli ve', 'ali ve', 'tuli ve', 'luli ve', 'bali ve']),
  makeBantuVerb('kuzonza', 'parler', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'zonza', 'zonziri', 'ka', 've_end', 'kana', 'zonza', 'luzonze', 'mu kuzonza'),
  makeBantuVerb('kusala', 'travailler', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'sala', 'sadiri', 'ka', 've_end', 'kana', 'sala', 'lusale', 'mu kusala'),
  makeBantuVerb('kwenda', 'aller', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'enda', 'endiri', 'ka', 've_end', 'kana', 'enda', 'luende', 'mu kwenda'),
  makeBantuVerb('kwiza', 'venir', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'iza', 'iziri', 'ka', 've_end', 'kana', 'iza', 'luize', 'mu kwiza'),
  makeBantuVerb('kudya', 'manger', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'dya', 'diri', 'ka', 've_end', 'kana', 'dya', 'ludye', 'mu kudya'),
  makeBantuVerb('kunwa', 'boire', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'nwa', 'nwiri', 'ka', 've_end', 'kana', 'nwa', 'lunwe', 'mu kunwa'),
  makeBantuVerb('kuzola', 'aimer', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'zola', 'zoliri', 'ka', 've_end', 'kana', 'zola', 'luzole', 'mu kuzola'),
  makeBantuVerb('kuyekola', 'apprendre', ['n', 'u', 'a', 'tu', 'lu', 'ba'], ['na', 'wa', 'a', 'twa', 'lwa', 'ba'], 'yekola', 'yekoliri', 'ka', 've_end', 'kana', 'yekola', 'luyekole', 'mu kuyekola'),
];

const LOKELE_PRONOUNS = ['Imi (je)', 'Iwe (tu)', 'Inde (il/elle)', 'Iso (nous)', 'Inyo (vous)', 'Ibo (ils/elles)'];
const LOKELE_VERBS: ExtendedRegionalVerbSpec[] = [
  makeBantuVerb('koela', 'être', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'le', 'zali', 'ko', 'te_end', 'soki', 'zala', 'bozale', 'o koela', ['ndi', 'ole', 'ale', 'tole', 'bole', 'bale'], ['ndi te', 'ole te', 'ale te', 'tole te', 'bole te', 'bale te']),
  makeBantuVerb('koloba', 'parler', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'loba', 'lobaki', 'ko', 'te_end', 'soki', 'loba', 'bolobe', 'o koloba'),
  makeBantuVerb('kokamba', 'travailler', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'kamba', 'kambaki', 'ko', 'te_end', 'soki', 'kamba', 'bokambe', 'o kokamba'),
  makeBantuVerb('kokenda', 'aller', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'kenda', 'kendaki', 'ko', 'te_end', 'soki', 'kenda', 'bokende', 'o kokenda'),
  makeBantuVerb('koya', 'venir', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'ya', 'yaki', 'ko', 'te_end', 'soki', 'yaka', 'boye', 'o koya'),
  makeBantuVerb('kolya', 'manger', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'lya', 'lyaki', 'ko', 'te_end', 'soki', 'lya', 'bolye', 'o kolya'),
  makeBantuVerb('konwa', 'boire', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'nwa', 'nwaki', 'ko', 'te_end', 'soki', 'nwa', 'bonwe', 'o konwa'),
  makeBantuVerb('kolanga', 'aimer', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'langa', 'langaki', 'ko', 'te_end', 'soki', 'langa', 'bolange', 'o kolanga'),
  makeBantuVerb('koeka', 'apprendre', ['n', 'o', 'a', 'to', 'bo', 'ba'], ['na', 'wa', 'a', 'twa', 'bwa', 'ba'], 'eka', 'ekaki', 'ko', 'te_end', 'soki', 'eka', 'boeke', 'o koeka'),
];

const MANGBETU_SUBJ: [string, string, string, string, string, string] = ['Ima', 'Imu', 'Ene', 'Ama', 'Amwa', 'Ebu'];
const MANGBETU_PRONOUNS = ['Ima (je)', 'Imu (tu)', 'Ene (il/elle)', 'Ama (nous)', 'Amwa (vous)', 'Ebu (ils/elles)'];
const MANGBETU_VERBS: ExtendedRegionalVerbSpec[] = [
  makeAnalyticVerb('ne', 'être', MANGBETU_SUBJ, '', 'ndo', 'ne we', 'ma', '', 'ka', 'si', 'ka', 'imu ne', 'amwa ne', 'ti ne', 'ne'),
  makeAnalyticVerb('te', 'parler', MANGBETU_SUBJ, 'na-', 'ndo', 'te we', 'ma', '', 'ka', 'si', 'ka', 'imu te', 'amwa te', 'ti te', 'te'),
  makeAnalyticVerb('ke', 'travailler / faire', MANGBETU_SUBJ, 'na-', 'ndo', 'ke we', 'ma', '', 'ka', 'si', 'ka', 'imu ke', 'amwa ke', 'ti ke', 'ke'),
  makeAnalyticVerb('ga', 'aller', MANGBETU_SUBJ, 'na-', 'ndo', 'ga we', 'ma', '', 'ka', 'si', 'ka', 'imu ga', 'amwa ga', 'ti ga', 'ga'),
  makeAnalyticVerb('bo', 'venir', MANGBETU_SUBJ, 'na-', 'ndo', 'bo we', 'ma', '', 'ka', 'si', 'ka', 'imu bo', 'amwa bo', 'ti bo', 'bo'),
  makeAnalyticVerb('no', 'manger', MANGBETU_SUBJ, 'na-', 'ndo', 'no we', 'ma', '', 'ka', 'si', 'ka', 'imu no', 'amwa no', 'ti no', 'no'),
  makeAnalyticVerb('ma', 'boire', MANGBETU_SUBJ, 'na-', 'ndo', 'ma we', 'ma', '', 'ka', 'si', 'ka', 'imu ma', 'amwa ma', 'ti ma', 'ma'),
  makeAnalyticVerb('si', 'aimer', MANGBETU_SUBJ, 'na-', 'ndo', 'si we', 'ma', '', 'ka', 'si', 'ka', 'imu si', 'amwa si', 'ti si', 'si'),
  makeAnalyticVerb('nega', 'apprendre', MANGBETU_SUBJ, 'na-', 'ndo', 'nega we', 'ma', '', 'ka', 'si', 'ka', 'imu nega', 'amwa nega', 'ti nega', 'nega'),
];

const LUGBARA_SUBJ: [string, string, string, string, string, string] = ['Ma', 'Mi', 'Eri', 'Ama', 'Emi', 'Eyi'];
const LUGBARA_PRONOUNS = ['Ma (je)', 'Mi (tu)', 'Eri (il/elle)', 'Ama (nous)', 'Emi (vous)', 'Eyi (ils/elles)'];
const LUGBARA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeAnalyticVerb('ti', 'être', LUGBARA_SUBJ, '', 'nga', 'ni ti', 'ni', '', 'ku', 'ka', 'kono', 'mi ti', 'emi ti', 'ti ria', 'ti'),
  makeAnalyticVerb('li', 'parler', LUGBARA_SUBJ, '', 'nga', 'li ra', 'ni', '', 'ku', 'ka', 'kono', 'mi li', 'emi li', 'li ria', 'li'),
  makeAnalyticVerb('ngba', 'travailler', LUGBARA_SUBJ, '', 'nga', 'ngba ra', 'ni', '', 'ku', 'ka', 'kono', 'mi ngba', 'emi ngba', 'ngba ria', 'ngba'),
  makeAnalyticVerb('mu', 'aller', LUGBARA_SUBJ, '', 'nga', 'mu ra', 'ni', '', 'ku', 'ka', 'kono', 'mi mu', 'emi mu', 'mu ria', 'mu'),
  makeAnalyticVerb('emu', 'venir', LUGBARA_SUBJ, '', 'nga', 'emu ra', 'ni', '', 'ku', 'ka', 'kono', 'mi emu', 'emi emu', 'emu ria', 'emu'),
  makeAnalyticVerb('nya', 'manger', LUGBARA_SUBJ, '', 'nga', 'nya ra', 'ni', '', 'ku', 'ka', 'kono', 'mi nya', 'emi nya', 'nya ria', 'nya'),
  makeAnalyticVerb('mvu', 'boire', LUGBARA_SUBJ, '', 'nga', 'mvu ra', 'ni', '', 'ku', 'ka', 'kono', 'mi mvu', 'emi mvu', 'mvu ria', 'mvu'),
  makeAnalyticVerb('le', 'aimer / vouloir', LUGBARA_SUBJ, '', 'nga', 'le ra', 'ni', '', 'ku', 'ka', 'kono', 'mi le', 'emi le', 'le ria', 'le'),
  makeAnalyticVerb('oni', 'apprendre', LUGBARA_SUBJ, '', 'nga', 'oni ra', 'ni', '', 'ku', 'ka', 'kono', 'mi oni', 'emi oni', 'oni ria', 'oni'),
];

const LENDU_SUBJ: [string, string, string, string, string, string] = ['Ma', 'Ni', 'Ke', 'Ko', 'Nyi', 'Ki'];
const LENDU_PRONOUNS = ['Ma (je)', 'Ni (tu)', 'Ke (il/elle)', 'Ko (nous)', 'Nyi (vous)', 'Ki (ils/elles)'];
const LENDU_VERBS: ExtendedRegionalVerbSpec[] = [
  makeAnalyticVerb('nga', 'être', LENDU_SUBJ, '', 'nga', 'nga ra', 'si', '', 'bo', 'ko', 'ka', 'ni nga', 'nyi nga', 'nga na', 'nga'),
  makeAnalyticVerb('ti', 'parler', LENDU_SUBJ, '', 'nga', 'ti ra', 'si', '', 'bo', 'ko', 'ka', 'ni ti', 'nyi ti', 'ti na', 'ti'),
  makeAnalyticVerb('du', 'travailler', LENDU_SUBJ, '', 'nga', 'du ra', 'si', '', 'bo', 'ko', 'ka', 'ni du', 'nyi du', 'du na', 'du'),
  makeAnalyticVerb('gu', 'aller', LENDU_SUBJ, '', 'nga', 'gu ra', 'si', '', 'bo', 'ko', 'ka', 'ni gu', 'nyi gu', 'gu na', 'gu'),
  makeAnalyticVerb('nju', 'venir', LENDU_SUBJ, '', 'nga', 'nju ra', 'si', '', 'bo', 'ko', 'ka', 'ni nju', 'nyi nju', 'nju na', 'nju'),
  makeAnalyticVerb('nyo', 'manger', LENDU_SUBJ, '', 'nga', 'nyo ra', 'si', '', 'bo', 'ko', 'ka', 'ni nyo', 'nyi nyo', 'nyo na', 'nyo'),
  makeAnalyticVerb('ma', 'boire', LENDU_SUBJ, '', 'nga', 'ma ra', 'si', '', 'bo', 'ko', 'ka', 'ni ma', 'nyi ma', 'ma na', 'ma'),
  makeAnalyticVerb('le', 'aimer', LENDU_SUBJ, '', 'nga', 'le ra', 'si', '', 'bo', 'ko', 'ka', 'ni le', 'nyi le', 'le na', 'le'),
  makeAnalyticVerb('zzo', 'apprendre', LENDU_SUBJ, '', 'nga', 'zzo ra', 'si', '', 'bo', 'ko', 'ka', 'ni zzo', 'nyi zzo', 'zzo na', 'zzo'),
];

const NGBAKA_SUBJ: [string, string, string, string, string, string] = ['Mi', 'Mo', 'A', 'E', 'I', 'Wa'];
const NGBAKA_PRONOUNS = ['Mi (je)', 'Mo (tu)', 'A (il/elle)', 'E (nous)', 'I (vous)', 'Wa (ils/elles)'];
const NGBAKA_VERBS: ExtendedRegionalVerbSpec[] = [
  makeAnalyticVerb('ne', 'être', NGBAKA_SUBJ, '', 'yeke', 'ne we', 'ma', '', 'pe', 'si', 'tongo', 'mo ne', 'i ne', 'ti ne', 'ne'),
  makeAnalyticVerb('to', 'parler', NGBAKA_SUBJ, '', 'yeke', 'to we', 'ma', '', 'pe', 'si', 'tongo', 'mo to', 'i to', 'ti to', 'to'),
  makeAnalyticVerb('li', 'travailler', NGBAKA_SUBJ, '', 'yeke', 'li we', 'ma', '', 'pe', 'si', 'tongo', 'mo li', 'i li', 'ti li', 'li'),
  makeAnalyticVerb('no', 'aller', NGBAKA_SUBJ, '', 'yeke', 'no we', 'ma', '', 'pe', 'si', 'tongo', 'mo no', 'i no', 'ti no', 'no'),
  makeAnalyticVerb('go', 'venir', NGBAKA_SUBJ, '', 'yeke', 'go we', 'ma', '', 'pe', 'si', 'tongo', 'mo go', 'i go', 'ti go', 'go'),
  makeAnalyticVerb('te', 'manger', NGBAKA_SUBJ, '', 'yeke', 'te we', 'ma', '', 'pe', 'si', 'tongo', 'mo te', 'i te', 'ti te', 'te'),
  makeAnalyticVerb('nyo', 'boire', NGBAKA_SUBJ, '', 'yeke', 'nyo we', 'ma', '', 'pe', 'si', 'tongo', 'mo nyo', 'i nyo', 'ti nyo', 'nyo'),
  makeAnalyticVerb('ye', 'aimer', NGBAKA_SUBJ, '', 'yeke', 'ye we', 'ma', '', 'pe', 'si', 'tongo', 'mo ye', 'i ye', 'ti ye', 'ye'),
  makeAnalyticVerb('ma', 'apprendre', NGBAKA_SUBJ, '', 'yeke', 'ma we', 'ma', '', 'pe', 'si', 'tongo', 'mo ma', 'i ma', 'ti ma', 'ma'),
];

const EXTENDED_META: Record<
  ExtendedRegionalLanguage,
  {
    label: string;
    groupLabel: string;
    pronouns: string[];
    verbs: ExtendedRegionalVerbSpec[];
    notes: string[];
  }
> = {
  kibembe: {
    label: 'kibembe',
    groupLabel: 'Kibembe (Fizi / Baraka) · Verbe en u-',
    pronouns: KIBEMBE_PRONOUNS,
    verbs: KIBEMBE_VERBS,
    notes: [
      'En kibembe (ebembe), la majorité des verbes à l’infinitif commencent par « u- » (ubila, uhola, ugenda).',
      'Le futur s’exprime fréquemment avec l’infixe « -ka- » et la négation avec « nta- ».',
    ],
  },
  kivira: {
    label: 'kivira',
    groupLabel: 'Kivira (Uvira / Bavira) · Verbe en ku-',
    pronouns: KIVIRA_PRONOUNS,
    verbs: KIVIRA_VERBS,
    notes: [
      'En kivira (Sud-Kivu, Uvira), les verbes prennent le préfixe « ku- » et le futur utilise « -na- ».',
      'La négation courante se forme avec « nta- / nt- » et le passé accompli avec « -ire / -zire ».',
    ],
  },
  kifuliiru: {
    label: 'kifuliiru',
    groupLabel: 'Kifuliiru (Uvira / Lemera) · Verbe en ku-',
    pronouns: KIFULIIRU_PRONOUNS,
    verbs: KIFULIIRU_VERBS,
    notes: [
      'En kifuliiru, les temps du passé récent et accompli se terminent généralement en « -iri / -ziri ».',
      'Le subjonctif change la finale en « -e » (mudete = parlez / que vous parliez).',
    ],
  },
  kinande: {
    label: 'kinande',
    groupLabel: 'Kinande (Beni / Butembo) · Verbe en eri-',
    pronouns: KINANDE_PRONOUNS,
    verbs: KINANDE_VERBS,
    notes: [
      'Trait distinctif du kinande : l’infinitif commence par « eri- » (eribuga, erikola, erigenda).',
      'Le présent actuel utilise souvent la forme « nga- / uka- / aka- / tuka- » et le futur « -kasya- ».',
    ],
  },
  kitembo: {
    label: 'kitembo',
    groupLabel: 'Kitembo (Bunyakiri / Walikale) · Verbe en ku-',
    pronouns: KITEMBO_PRONOUNS,
    verbs: KITEMBO_VERBS,
    notes: [
      'En kitembo, le futur emploie l’infixe « -ka- » et le passé accompli la terminaison « -ire / -zire ».',
    ],
  },
  kirega: {
    label: 'kirega',
    groupLabel: 'Kirega / Kilega (Maniema / Shabunda) · Verbe en ku-',
    pronouns: KIREGA_PRONOUNS,
    verbs: KIREGA_VERBS,
    notes: [
      'En kirega (kilega), le passé accompli utilise régulièrement la finale « -ile » (natendile = j’ai parlé).',
    ],
  },
  kibemba: {
    label: 'kibemba',
    groupLabel: 'Kibemba (Haut-Katanga / Lualaba) · Verbe en uku-',
    pronouns: KIBEMBA_PRONOUNS,
    verbs: KIBEMBA_VERBS,
    notes: [
      'En icibemba (Katanga), l’infinitif porte l’augment « uku- » (ukulanda, ukubomba).',
      'La 1re personne négative emploie « nshi- » et les autres personnes « ta- ».',
    ],
  },
  kiluba: {
    label: 'kiluba',
    groupLabel: 'Kiluba (Haut-Lomami / Tanganyika) · Verbe en ku-',
    pronouns: KILUBA_PRONOUNS,
    verbs: KILUBA_VERBS,
    notes: [
      'En kiluba kya Katanga, le futur utilise l’infixe « -ka- » et l’impératif pluriel se termine souvent en « -ai ».',
    ],
  },
  kitetela: {
    label: 'kitetela',
    groupLabel: 'Kitetela / Otetela (Sankuru / Lodja)',
    pronouns: KITETELA_PRONOUNS,
    verbs: KITETELA_VERBS,
    notes: [
      'En otetela (kitetela), les préfixes sujets sont la-/o-/a-/to-/lo-/wa- et le futur emploie « -ayo- ».',
    ],
  },
  lomongo: {
    label: 'lomongo',
    groupLabel: 'Lomongo (Équateur / Tshuapa) · Verbe en bo-',
    pronouns: LOMONGO_PRONOUNS,
    verbs: LOMONGO_VERBS,
    notes: [
      'En lomongo, l’infinitif/nom verbal porte typiquement le préfixe « bo- » (boloba, bokamba).',
    ],
  },
  kiyaka: {
    label: 'kiyaka',
    groupLabel: 'Kiyaka (Kwango) · Verbe en ku-',
    pronouns: KIYAKA_PRONOUNS,
    verbs: KIYAKA_VERBS,
    notes: [
      'En kiyaka, la négation s’exprime avec « ve » en fin de phrase, proche du kikongo du Kwango.',
    ],
  },
  pazande: {
    label: 'pazande',
    groupLabel: 'Pazande (Haut & Bas-Uélé) · Langue oubanguienne',
    pronouns: PAZANDE_PRONOUNS,
    verbs: PAZANDE_VERBS,
    notes: [
      'En pazande (langue oubanguienne non bantoue), le verbe reste invariable et les temps s’indiquent par des marques préverbales : na- (présent), a- (passé), ni- (futur).',
      'La négation encadre la proposition avec « … te ».',
    ],
  },
  alur: {
    label: 'alur',
    groupLabel: 'Alur / Dho Alur (Ituri) · Langue nilotique',
    pronouns: ALUR_PRONOUNS,
    verbs: ALUR_VERBS,
    notes: [
      'En dho alur (langue nilotique occidentale de l’Ituri), le futur utilise le marqueur « bi- » et la négation l’auxiliaire « ku ».',
    ],
  },
  ngbandi: {
    label: 'ngbandi',
    groupLabel: 'Ngbandi (Nord & Sud-Ubangi) · Langue oubanguienne',
    pronouns: NGBANDI_PRONOUNS,
    verbs: NGBANDI_VERBS,
    notes: [
      'En ngbandi, le radical verbal est invariable : le présent habituel utilise « ndo », le passé « we », le futur « ma » et la négation « pe » en fin de phrase.',
    ],
  },
  kihunde: {
    label: 'kihunde',
    groupLabel: 'Kihunde (Nord-Kivu : Masisi / Rutshuru) · Verbe en ku-',
    pronouns: KIHUNDE_PRONOUNS,
    verbs: KIHUNDE_VERBS,
    notes: [
      'En kihunde (Nord-Kivu), l’infinitif commence par « ku- » et le passé accompli se termine souvent en « -ire / -zire ».',
    ],
  },
  kinyanga: {
    label: 'kinyanga',
    groupLabel: 'Kinyanga (Nord-Kivu : Walikale) · Verbe en ku-',
    pronouns: KINYANGA_PRONOUNS,
    verbs: KINYANGA_VERBS,
    notes: [
      'En kinyanga (Walikale), le futur utilise « -ka- » et la négation « nta- ».',
    ],
  },
  kinyindu: {
    label: 'kinyindu',
    groupLabel: 'Kinyindu (Sud-Kivu : Mwenga) · Verbe en ku-',
    pronouns: KINYINDU_PRONOUNS,
    verbs: KINYINDU_VERBS,
    notes: [
      'En kinyindu (Mwenga), les verbes suivent le système bantou des Grands Lacs avec infinitif en « ku- » et futur en « -na- ».',
    ],
  },
  kisongye: {
    label: 'kisongye',
    groupLabel: 'Kisongye (Lomami : Kabinda / Lubao) · Verbe en ku-',
    pronouns: KISONGYE_PRONOUNS,
    verbs: KISONGYE_VERBS,
    notes: [
      'En kisongye (Lomami), le présent de l’état emploie ndi/udi/tudi/nudi/badi et l’impératif pluriel se termine en « -ai ».',
    ],
  },
  tshokwe: {
    label: 'tshokwe',
    groupLabel: 'Tshokwe / Chokwe (Lualaba / Kasaï) · Verbe en ku-',
    pronouns: TSHOKWE_PRONOUNS,
    verbs: TSHOKWE_VERBS,
    notes: [
      'En tshokwe (utshokwe), la 1re personne du singulier emploie « ngu- » au présent et l’impératif pluriel se forme en « -enu ».',
    ],
  },
  kilunda: {
    label: 'kilunda',
    groupLabel: 'Kilunda / Ruund (Lualaba : Kapanga / Sandoa) · Verbe en ku-',
    pronouns: KILUNDA_PRONOUNS,
    verbs: KILUNDA_VERBS,
    notes: [
      'En ruund (kilunda), les verbes perdent fréquemment la voyelle finale à l’infinitif (kulond, kusal, kwez) et forment l’impératif pluriel en « -any ».',
    ],
  },
  kitabwa: {
    label: 'kitabwa',
    groupLabel: 'Kitabwa (Tanganyika : Moba / Kalemie) · Verbe en uku-',
    pronouns: KITABWA_PRONOUNS,
    verbs: KITABWA_VERBS,
    notes: [
      'Proche du kibemba du Tanganyika, le kitabwa utilise l’augment « uku- » à l’infinitif et la négation « nshi- / ta- ».',
    ],
  },
  kipende: {
    label: 'kipende',
    groupLabel: 'Kipende (Kwilu : Gungu / Idiofa) · Verbe en ku-',
    pronouns: KIPENDE_PRONOUNS,
    verbs: KIPENDE_VERBS,
    notes: [
      'En kipende (Kwilu), les verbes prennent « ku- » à l’infinitif, l’impératif pluriel en « -enu » et la négation en « ve ».',
    ],
  },
  kiteke: {
    label: 'kiteke',
    groupLabel: 'Kiteke (Kinshasa / Mai-Ndombe / Kwango) · Verbe en ku-',
    pronouns: KITEKE_PRONOUNS,
    verbs: KITEKE_VERBS,
    notes: [
      'En kiteke, les pronoms sujets sont me, nge, nde, biso, beno, bo et la négation emploie « ve » en fin de phrase.',
    ],
  },
  lokele: {
    label: 'lokele',
    groupLabel: 'Lokele (Tshopo : Isangi / Kisangani) · Verbe en ko-',
    pronouns: LOKELE_PRONOUNS,
    verbs: LOKELE_VERBS,
    notes: [
      'En lokele (Tshopo), l’infinitif utilise « ko- », le passé s’appuie sur « -aki » et la négation se marque avec « te ».',
    ],
  },
  mangbetu: {
    label: 'mangbetu',
    groupLabel: 'Mangbetu (Haut-Uélé : Rungu / Isiro) · Langue soudanique centrale',
    pronouns: MANGBETU_PRONOUNS,
    verbs: MANGBETU_VERBS,
    notes: [
      'En mangbetu (langue soudanique centrale du Haut-Uélé), le radical verbal est court et invariable ; l’aspect et le temps s’indiquent par des particules pré- et post-verbales.',
    ],
  },
  lugbara: {
    label: 'lugbara',
    groupLabel: 'Lugbara (Ituri : Aru) · Langue soudanique centrale',
    pronouns: LUGBARA_PRONOUNS,
    verbs: LUGBARA_VERBS,
    notes: [
      'En lugbara (Aru), le passé accompli est marqué par la particule finale « ra » et la négation par « ku » en fin de proposition.',
    ],
  },
  lendu: {
    label: 'lendu',
    groupLabel: 'Lendu / Bale-dha (Ituri : Djugu) · Langue soudanique centrale',
    pronouns: LENDU_PRONOUNS,
    verbs: LENDU_VERBS,
    notes: [
      'En bale-dha (lendu), le radical verbal reste invariable avec des particules d’aspect (nga, ra, bo pour la négation).',
    ],
  },
  ngbaka: {
    label: 'ngbaka',
    groupLabel: 'Ngbaka (Sud-Ubangi : Gemena / Kungu) · Langue oubanguienne',
    pronouns: NGBAKA_PRONOUNS,
    verbs: NGBAKA_VERBS,
    notes: [
      'En ngbaka (Sud-Ubangi), le verbe reste invariable : « yeke » indique le présent continu, « we » l’accompli et « pe » la négation.',
    ],
  },
};

export function isExtendedRegionalLanguage(lang: string): lang is ExtendedRegionalLanguage {
  return lang in EXTENDED_META;
}

export function getCuratedVerbsForExtendedLanguage(
  lang: ExtendedRegionalLanguage
): Array<{ infinitive: string; translationFr: string; hint: string }> {
  return EXTENDED_META[lang].verbs.map((v) => ({
    infinitive: v.infinitive,
    translationFr: v.fr,
    hint: v.fr,
  }));
}

function norm(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function conjugateExtendedRegionalVerb(
  rawQuery: string,
  lang: ExtendedRegionalLanguage
): VerbConjugationResult | null {
  const meta = EXTENDED_META[lang];
  const q = norm(rawQuery);
  const spec = meta.verbs.find((v) => {
    const inf = norm(v.infinitive);
    const frParts = norm(v.fr).split('/').map((s) => s.trim());
    return inf === q || frParts.includes(q);
  });
  if (!spec) return null;

  const makeForms = (forms: string[]) =>
    meta.pronouns.map((pronoun, idx) => ({
      pronoun,
      form: forms[idx] ?? '—',
      fullText: forms[idx] ?? '—',
    }));

  const moods: ConjugatedMood[] = [
    {
      id: 'indicatif',
      name: 'Indicatif',
      description: `Temps réels usuels en ${meta.label}.`,
      tenses: [
        {
          id: `${lang}-pres`,
          name: 'Présent',
          category: 'simple',
          usageRule: 'Action actuelle ou état présent.',
          example: `${spec.present[0]}.`,
          forms: makeForms(spec.present),
        },
        ...(spec.presentCont
          ? [
              {
                id: `${lang}-pres-cont`,
                name: 'Présent continu / habituel',
                category: 'compose' as const,
                usageRule: 'Action en cours ou répétée régulièrement.',
                example: `${spec.presentCont[0]}.`,
                forms: makeForms(spec.presentCont),
              },
            ]
          : []),
        {
          id: `${lang}-past`,
          name: 'Passé accompli',
          category: 'simple',
          usageRule: 'Action achevée dans le passé.',
          example: `${spec.past[0]}.`,
          forms: makeForms(spec.past),
        },
        {
          id: `${lang}-fut`,
          name: 'Futur',
          category: 'simple',
          usageRule: 'Action à venir.',
          example: `${spec.future[0]}.`,
          forms: makeForms(spec.future),
        },
        {
          id: `${lang}-neg`,
          name: 'Présent négatif',
          category: 'simple',
          usageRule: 'Forme négative usuelle.',
          example: `${spec.negativePres[0]}.`,
          forms: makeForms(spec.negativePres),
        },
      ],
    },
    {
      id: 'subjonctif',
      name: 'Subjonctif',
      description: 'Mode du souhait, du but ou de l’obligation.',
      tenses: [
        {
          id: `${lang}-subj`,
          name: 'Subjonctif présent',
          category: 'simple',
          usageRule: 'Exprime la volonté ou le but (« afin que… / qu’il… »).',
          example: `${spec.subjunctive[2]}.`,
          forms: makeForms(spec.subjunctive),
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
          forms: makeForms(spec.conditional),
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
            { pronoun: meta.pronouns[1], form: spec.impSg, fullText: spec.impSg },
            { pronoun: meta.pronouns[4], form: spec.impPl, fullText: spec.impPl },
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
          example: spec.infinitive,
          forms: [{ pronoun: 'Forme', form: spec.infinitive, fullText: spec.infinitive }],
        },
        {
          id: `${lang}-ger`,
          name: 'Gérondif / Manière',
          category: 'compose',
          usageRule: 'Exprime la manière ou la simultanéité (« en faisant… »).',
          example: spec.gerund,
          forms: [{ pronoun: 'Forme', form: spec.gerund, fullText: spec.gerund }],
        },
      ],
    },
  ];

  return {
    infinitive: spec.infinitive,
    language: lang as ConjugationLanguage,
    groupLabel: meta.groupLabel,
    translationFr: spec.fr,
    notes: meta.notes,
    moods,
    source: 'local',
  };
}
