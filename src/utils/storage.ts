import { LessonCompletion, SectionId, StudentProfile, StudentProgress } from '../types/education';

const ACCOUNTS_KEY = 'elikia_accounts_v1';
const ACTIVE_PHONE_KEY = 'elikia_active_phone_v1';
const PROGRESS_PREFIX = 'elikia_progress_v1_';
const LOW_BANDWIDTH_KEY = 'elikia_low_bandwidth_v1';

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('243') && digits.length >= 12) {
    return '+' + digits.slice(0, 12);
  }
  if (digits.startsWith('0') && digits.length >= 10) {
    return '+243' + digits.slice(1, 10);
  }
  if (digits.length === 9) {
    return '+243' + digits;
  }
  return raw.trim();
}

export function isValidDrcPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('243') && digits.length === 12) return true;
  if (digits.startsWith('0') && digits.length === 10) return true;
  if (digits.length === 9) return true;
  return false;
}

export function formatPhoneDisplay(phone: string): string {
  const norm = normalizePhone(phone);
  if (norm.startsWith('+243') && norm.length === 13) {
    const rest = norm.slice(4);
    return `+243 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6, 9)}`;
  }
  return phone;
}

export function getAccounts(): Record<string, StudentProfile> {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, StudentProfile>;
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, StudentProfile>): void {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getActiveStudent(): StudentProfile | null {
  try {
    const phone = localStorage.getItem(ACTIVE_PHONE_KEY);
    if (!phone) return null;
    const accounts = getAccounts();
    return accounts[phone] ?? null;
  } catch {
    return null;
  }
}

export function registerStudent(input: {
  phone: string;
  fullName: string;
  province: string;
  educationLevel: string;
}): { ok: true; student: StudentProfile } | { ok: false; error: string } {
  const normalized = normalizePhone(input.phone);
  if (!isValidDrcPhone(normalized)) {
    return {
      ok: false,
      error: 'Entrez un numéro congolais valide (ex. 081 234 5678 ou +243 812 345 678).',
    };
  }
  const cleanName = input.fullName.trim();
  if (cleanName.length < 2) {
    return { ok: false, error: 'Veuillez entrer votre nom complet.' };
  }

  const accounts = getAccounts();
  if (accounts[normalized]) {
    return {
      ok: false,
      error: 'Ce numéro est déjà inscrit. Utilisez l’onglet « Se connecter ».',
    };
  }

  const student: StudentProfile = {
    id: `stu_${Date.now()}`,
    phone: normalized,
    fullName: cleanName,
    province: input.province,
    educationLevel: input.educationLevel,
    createdAt: new Date().toISOString(),
  };

  accounts[normalized] = student;
  saveAccounts(accounts);
  localStorage.setItem(ACTIVE_PHONE_KEY, normalized);
  return { ok: true, student };
}

export function loginWithPhone(
  rawPhone: string
): { ok: true; student: StudentProfile } | { ok: false; error: string } {
  const normalized = normalizePhone(rawPhone);
  if (!isValidDrcPhone(normalized)) {
    return {
      ok: false,
      error: 'Format invalide. Exemple : 081 234 5678 ou +243 812 345 678.',
    };
  }
  const accounts = getAccounts();
  const found = accounts[normalized];
  if (!found) {
    return {
      ok: false,
      error: 'Aucun compte trouvé pour ce numéro. Créez votre profil en 30 secondes.',
    };
  }
  localStorage.setItem(ACTIVE_PHONE_KEY, normalized);
  return { ok: true, student: found };
}

export function loginOrCreateDemoStudent(): StudentProfile {
  const demoPhone = '+243810002430';
  const accounts = getAccounts();
  if (!accounts[demoPhone]) {
    const demo: StudentProfile = {
      id: 'stu_demo_rdc',
      phone: demoPhone,
      fullName: 'Amani Kabasele',
      province: 'Nord-Kivu',
      educationLevel: 'Humanités / Diplôme d’État',
      createdAt: new Date().toISOString(),
    };
    accounts[demoPhone] = demo;
    saveAccounts(accounts);

    // Seed light initial progress for demo account so dashboard feels informative right away
    const yesterday = getLocalDateKey(new Date(Date.now() - 86400000));
    const seedProgress: StudentProgress = {
      completedLessons: {
        'sante-1-l1': {
          lessonId: 'sante-1-l1',
          courseId: 'sante-premiers-soins',
          sectionId: 'sante',
          score: 3,
          total: 3,
          completedAt: new Date(Date.now() - 86400000).toISOString(),
        },
        'langue-1-l1': {
          lessonId: 'langue-1-l1',
          courseId: 'langue-lingala-quotidien',
          sectionId: 'langue',
          score: 3,
          total: 3,
          completedAt: new Date(Date.now() - 86400000).toISOString(),
        },
      },
      streakDays: 2,
      lastStudyDate: yesterday,
      savedOfflineCourseIds: ['sante-premiers-soins'],
    };
    saveProgress(demo.id, seedProgress);
  }
  localStorage.setItem(ACTIVE_PHONE_KEY, demoPhone);
  return accounts[demoPhone];
}

export function logoutStudent(): void {
  try {
    localStorage.removeItem(ACTIVE_PHONE_KEY);
  } catch {
    // ignore
  }
}

export function updateStudentProfile(updated: StudentProfile): void {
  const accounts = getAccounts();
  accounts[updated.phone] = updated;
  saveAccounts(accounts);
}

const DEFAULT_PROGRESS: StudentProgress = {
  completedLessons: {},
  streakDays: 0,
  lastStudyDate: null,
  savedOfflineCourseIds: [],
};

export function getProgress(studentId: string | null): StudentProgress {
  const key = PROGRESS_PREFIX + (studentId || 'guest');
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { ...DEFAULT_PROGRESS, completedLessons: {}, savedOfflineCourseIds: [] };
    const parsed = JSON.parse(raw) as StudentProgress;
    return {
      completedLessons: parsed.completedLessons || {},
      streakDays: parsed.streakDays || 0,
      lastStudyDate: parsed.lastStudyDate || null,
      savedOfflineCourseIds: parsed.savedOfflineCourseIds || [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS, completedLessons: {}, savedOfflineCourseIds: [] };
  }
}

export function saveProgress(studentId: string | null, progress: StudentProgress): void {
  const key = PROGRESS_PREFIX + (studentId || 'guest');
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

function getLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function recordLessonQuizCompletion(
  studentId: string | null,
  params: {
    lessonId: string;
    courseId: string;
    sectionId: SectionId;
    score: number;
    total: number;
  }
): StudentProgress {
  const current = getProgress(studentId);
  const todayKey = getLocalDateKey(new Date());
  const yesterdayKey = getLocalDateKey(new Date(Date.now() - 86400000));

  let nextStreak = current.streakDays;
  if (current.lastStudyDate === todayKey) {
    nextStreak = Math.max(1, current.streakDays);
  } else if (current.lastStudyDate === yesterdayKey) {
    nextStreak = current.streakDays + 1;
  } else {
    nextStreak = 1;
  }

  const prev = current.completedLessons[params.lessonId];
  const bestScore = prev ? Math.max(prev.score, params.score) : params.score;

  const entry: LessonCompletion = {
    lessonId: params.lessonId,
    courseId: params.courseId,
    sectionId: params.sectionId,
    score: bestScore,
    total: params.total,
    completedAt: new Date().toISOString(),
  };

  const nextProgress: StudentProgress = {
    ...current,
    completedLessons: {
      ...current.completedLessons,
      [params.lessonId]: entry,
    },
    streakDays: nextStreak,
    lastStudyDate: todayKey,
  };

  saveProgress(studentId, nextProgress);
  return nextProgress;
}

export function toggleOfflineCourse(studentId: string | null, courseId: string): StudentProgress {
  const current = getProgress(studentId);
  const exists = current.savedOfflineCourseIds.includes(courseId);
  const nextIds = exists
    ? current.savedOfflineCourseIds.filter((id) => id !== courseId)
    : [...current.savedOfflineCourseIds, courseId];

  const nextProgress: StudentProgress = {
    ...current,
    savedOfflineCourseIds: nextIds,
  };
  saveProgress(studentId, nextProgress);
  return nextProgress;
}

export function getLowBandwidthMode(): boolean {
  try {
    return localStorage.getItem(LOW_BANDWIDTH_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setLowBandwidthMode(enabled: boolean): void {
  try {
    localStorage.setItem(LOW_BANDWIDTH_KEY, enabled ? 'true' : 'false');
  } catch {
    // ignore
  }
}

export function canUseSpeechSynthesis(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as { webkitAudioContext?: typeof AudioContext };
  return (
    'speechSynthesis' in window ||
    typeof Audio !== 'undefined' ||
    typeof AudioContext !== 'undefined' ||
    typeof win.webkitAudioContext !== 'undefined'
  );
}

const SILENT_WAV_DATA_URL =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

const clientAudioCache = new Map<string, string>();
let activeFetchAbort: AbortController | null = null;
let ttsQuotaCooldownUntil = 0;

let sharedAudioContext: AudioContext | null = null;
let activeAudioSource: AudioBufferSourceNode | null = null;
let sharedHtmlAudio: HTMLAudioElement | null = null;
let htmlAudioUnlocked = false;
let activeObjectUrl: string | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let speechScheduleTimer: number | null = null;
let speechFallbackTimer: number | null = null;
let audioPlaybackGen = 0;

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as { webkitAudioContext?: typeof AudioContext };
  const AudioCtx = window.AudioContext || win.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioContext) {
    try {
      sharedAudioContext = new AudioCtx();
    } catch {
      return null;
    }
  }
  return sharedAudioContext;
}

function getOrCreateSharedHtmlAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedHtmlAudio) {
    const el = new Audio();
    el.preload = 'auto';
    el.setAttribute('playsinline', 'true');
    el.setAttribute('webkit-playsinline', 'true');
    (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
    sharedHtmlAudio = el;
  }
  return sharedHtmlAudio;
}

function unlockAudioEnginesSynchronously(primeHtmlSilent: boolean): void {
  const ctx = getOrCreateAudioContext();
  if (ctx) {
    try {
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // ignore unlock errors
    }
  }

  if (primeHtmlSilent && !htmlAudioUnlocked) {
    const el = getOrCreateSharedHtmlAudio();
    if (el) {
      try {
        el.onended = null;
        el.onerror = null;
        el.src = SILENT_WAV_DATA_URL;
        const p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            htmlAudioUnlocked = true;
          }).catch(() => {});
        } else {
          htmlAudioUnlocked = true;
        }
      } catch {
        // ignore HTMLAudio unlock errors
      }
    }
  }
}

function dataUrlToBytes(
  dataUrlOrBase64: string
): { bytes: Uint8Array; mime: string } | null {
  try {
    let mime = 'audio/wav';
    let b64 = dataUrlOrBase64;
    if (dataUrlOrBase64.startsWith('data:')) {
      const commaIdx = dataUrlOrBase64.indexOf(',');
      if (commaIdx === -1) return null;
      const header = dataUrlOrBase64.slice(5, commaIdx);
      const semiIdx = header.indexOf(';');
      if (semiIdx > 0) {
        mime = header.slice(0, semiIdx) || 'audio/wav';
      }
      b64 = dataUrlOrBase64.slice(commaIdx + 1);
    }
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return { bytes, mime };
  } catch {
    return null;
  }
}

const BANTU_LANGUAGES = new Set([
  'swahili',
  'kinyarwanda',
  'mashi',
  'kihavu',
  'kibembe',
  'kivira',
  'kifuliiru',
  'kinande',
  'kitembo',
  'kirega',
  'kihunde',
  'kinyanga',
  'kinyindu',
  'lingala',
  'kikongo',
  'tshiluba',
  'kibemba',
  'kiluba',
  'kitetela',
  'kisongye',
  'tshokwe',
  'kilunda',
  'kitabwa',
  'lomongo',
  'kiyaka',
  'kipende',
  'kiteke',
  'lokele',
  'mangbetu',
  'lugbara',
  'lendu',
  'pazande',
  'alur',
  'ngbandi',
  'ngbaka',
]);

function isLocalDrcAudioLanguage(lang: string): boolean {
  const norm = lang.trim().toLowerCase();
  if (!norm) return false;
  if (norm === 'fr' || norm === 'fr-fr' || norm === 'en' || norm === 'en-us' || norm === 'anglais') {
    return false;
  }
  return BANTU_LANGUAGES.has(norm) || norm.length >= 2;
}

function cleanAudioText(raw: string): string {
  return raw
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function transcribeBantuForFrenchFallback(text: string, language: string): string {
  let out = cleanAudioText(text);
  const lang = language.toLowerCase();

  // 1. Réduire les voyelles doubles bantoues (oo ne doit pas devenir /u/ en français)
  out = out
    .replace(/aa/gi, 'a')
    .replace(/ee/gi, 'é')
    .replace(/ii/gi, 'i')
    .replace(/oo/gi, 'o')
    .replace(/uu/gi, 'u');

  // 2. Traits spécifiques par langue via jetons privés sans collision
  if (lang === 'kinyarwanda') {
    out = out
      .replace(/shyi/gi, '\uE007i')
      .replace(/shy/gi, '\uE001')
      .replace(/cy/gi, '\uE002')
      .replace(/jy/gi, '\uE003')
      .replace(/rw(?=[aeiouéè])/gi, '\uE004');
  }
  if (lang === 'mashi') {
    out = out.replace(/rh/gi, 'r');
  }

  // 3. Digrammes et consonnes bantoues (sh -> ch ne doit jamais devenir tch)
  out = out
    .replace(/tsh/gi, '\uE006')
    .replace(/sh/gi, '\uE007')
    .replace(/ch/gi, '\uE006')
    .replace(/ng'/gi, '\uE008')
    .replace(/\bny(?=[aeiouéè])/gi, 'ni')
    .replace(/ny/gi, '\uE009')
    .replace(/c(?=[aeiouéèy])/gi, '\uE006')
    .replace(/(?<!d)j/gi, '\uE00A');

  // 4. Séparer les hiatus vocaliques avant u->ou (sinon ngai -> ngué, boyei -> bwayé)
  out = out
    .replace(/ai/gi, 'a-ï')
    .replace(/ei/gi, 'é-ï')
    .replace(/oi/gi, 'o-ï')
    .replace(/au/gi, 'a-ou')
    .replace(/eu/gi, 'é-ou')
    .replace(/ay/gi, 'a-y')
    .replace(/ey/gi, 'é-y')
    .replace(/oy/gi, 'o-y')
    .replace(/uy/gi, 'ou-y');

  // 5. Voyelle orale u -> ou et semi-voyelle w -> ou
  out = out
    .replace(/uw(?=[aeioéè])/gi, '\uE00C')
    .replace(/u/gi, 'ou')
    .replace(/w(?=[aeioéè])/gi, 'ou')
    .replace(/w(?=ou)/gi, '');

  // 6. Supprimer toute nasalisation française (an/en/in/on/am/em/im/om)
  // - en fin de mot : ajam -> ajame
  // - avant un groupe consonantique final sans voyelle (ex. nawamp) : pas d'espace avant p
  // - avant consonne suivie d'une syllabe : espace léger pour garder la voyelle orale
  const C_CLASS = '[bcdfghjklmnpqrstvwxyz\\uE001-\\uE00A]';
  const V_CLASS = '[aeiouéèïyu\\uE00C]';
  const nextSyllable = new RegExp(`(?=${C_CLASS}+${V_CLASS})`, 'gi');
  const finalCluster = new RegExp(`(?=${C_CLASS}+(?:$|[\\s.,!?;:)'"«»-]))`, 'gi');

  out = out
    .replace(/a([nm])(?=$|[\s.,!?;:)'"«»-])/gi, 'a$1\uE00B')
    .replace(/e([nm])(?=$|[\s.,!?;:)'"«»-])/gi, 'è$1\uE00B')
    .replace(/([ioï])([nm])(?=$|[\s.,!?;:)'"«»-])/gi, '$1$2\uE00B')
    .replace(new RegExp(`a([nm])${nextSyllable.source}`, 'gi'), 'a$1\uE00B ')
    .replace(new RegExp(`e([nm])${nextSyllable.source}`, 'gi'), 'è$1\uE00B ')
    .replace(new RegExp(`([ioï])([nm])${nextSyllable.source}`, 'gi'), '$1$2\uE00B ')
    .replace(new RegExp(`a([nm])${finalCluster.source}`, 'gi'), 'a$1\uE00B')
    .replace(new RegExp(`e([nm])${finalCluster.source}`, 'gi'), 'è$1\uE00B')
    .replace(new RegExp(`([ioï])([nm])${finalCluster.source}`, 'gi'), '$1$2\uE00B');

  // 7. Convertir chaque e bantou en é net et préserver -er final prononcé (aber -> abère)
  out = out
    .replace(/e/gi, 'é')
    .replace(/ér(?=$|[\s.,!?;:)'"«»-])/gi, 'ère');

  // 8. g toujours dur devant e/i/é/è ; s toujours dur entre voyelles
  out = out
    .replace(/g(?=[eiéè])/gi, 'gu')
    .replace(/([aeiouéèï])s([aeiouéèï])/gi, '$1ss$2')
    .replace(/([aeiouéèï])s([aeiouéèï])/gi, '$1ss$2');

  // 9. Restauration des jetons
  return out
    .replace(/\uE001/g, 'chi')
    .replace(/\uE002/g, 'ty')
    .replace(/\uE003/g, 'dy')
    .replace(/\uE004/g, 'rgou')
    .replace(/\uE006/g, 'tch')
    .replace(/\uE007/g, 'ch')
    .replace(/\uE008/g, 'ng')
    .replace(/\uE009/g, 'gn')
    .replace(/\uE00A/g, 'dj')
    .replace(/\uE00B/g, 'e')
    .replace(/\uE00C/g, 'ou-')
    .replace(/\s+/g, ' ')
    .trim();
}

const NATIVE_BANTU_VOICE_PREFIXES = ['rw', 'kin', 'sw', 'ln', 'kg', 'lu'];

function pickMaleBrowserVoice(
  voices: SpeechSynthesisVoice[],
  lang: string
): { voice: SpeechSynthesisVoice | null; isConfirmedMale: boolean } {
  if (voices.length === 0) return { voice: null, isConfirmedMale: false };

  const maleTokens = [
    'male',
    'homme',
    'paul',
    'thomas',
    'nicolas',
    'daniel',
    'henri',
    'alain',
    'jacques',
    'remy',
    'remi',
    'antoine',
    'claude',
    'jean',
    'david',
    'george',
    'mark',
    'guy',
    'pierre',
    'olivier',
    'mathieu',
    'jerome',
    'rafiki',
    'juma',
  ];
  const femaleTokens = [
    'female',
    'femme',
    'amelie',
    'amélie',
    'hortense',
    'julie',
    'marie',
    'celine',
    'céline',
    'denise',
    'sylvie',
    'aurelie',
    'aurélie',
    'claire',
    'lea',
    'léa',
    'zoe',
    'zoé',
    'zira',
    'samantha',
    'victoria',
    'karen',
    'moira',
    'vivienne',
    'eloise',
    'éloïse',
    'alice',
  ];

  const normLang = lang.toLowerCase();
  const isEnglish = normLang === 'anglais' || normLang.startsWith('en');
  const desiredPrefixes =
    normLang === 'kinyarwanda'
      ? ['rw', 'kin', 'sw', 'fr']
      : normLang === 'swahili'
      ? ['sw', 'fr']
      : normLang === 'lingala'
      ? ['ln', 'sw', 'fr']
      : normLang === 'kikongo'
      ? ['kg', 'sw', 'fr']
      : normLang === 'tshiluba'
      ? ['lu', 'sw', 'fr']
      : isLocalDrcAudioLanguage(normLang)
      ? ['sw', 'rw', 'fr']
      : isEnglish
      ? ['en']
      : ['fr'];

  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestScore = -999;
  let bestConfirmedMale = false;

  for (const v of voices) {
    const vLang = (v.lang || '').toLowerCase();
    const vName = (v.name || '').toLowerCase();
    let score = 0;

    const prefixIdx = desiredPrefixes.findIndex((p) => vLang.startsWith(p));
    if (prefixIdx === 0) score += 50;
    else if (prefixIdx > 0) score += 35 - prefixIdx * 5;

    const hasMale = maleTokens.some((tok) => vName.includes(tok));
    const hasFemale = femaleTokens.some((tok) => vName.includes(tok));

    if (hasMale) score += 60;
    if (hasFemale) score -= 50;
    if (vName.includes('google') || vName.includes('natural')) score += 10;

    if (score > bestScore) {
      bestScore = score;
      bestVoice = v;
      bestConfirmedMale = hasMale;
    }
  }

  return { voice: bestVoice, isConfirmedMale: bestConfirmedMale };
}

function speakWithBrowserFallback(
  text: string,
  language: string,
  onEnd?: () => void,
  gen?: number
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }

  const currentGen = gen ?? audioPlaybackGen;

  try {
    const synth = window.speechSynthesis;
    const wasBusy = synth.speaking || synth.pending;
    if (wasBusy) {
      synth.cancel();
    }

    const startSpeak = () => {
      if (currentGen !== audioPlaybackGen) return;

      const voices = synth.getVoices();
      const { voice, isConfirmedMale } = pickMaleBrowserVoice(voices, language);
      const vLang = voice?.lang?.toLowerCase() || '';
      const usesNativeBantuVoice = NATIVE_BANTU_VOICE_PREFIXES.some((p) =>
        vLang.startsWith(p)
      );

      const spokenText =
        isLocalDrcAudioLanguage(language) && !usesNativeBantuVoice
          ? transcribeBantuForFrenchFallback(text, language)
          : cleanAudioText(text);

      const utterance = new SpeechSynthesisUtterance(spokenText);
      activeUtterance = utterance;

      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang =
          language === 'anglais' || language.startsWith('en') ? 'en-US' : 'fr-FR';
      }

      // Registre masculin posé et articulation nette
      utterance.pitch = isConfirmedMale ? 0.9 : 0.78;
      utterance.rate = 0.88;

      let finished = false;
      const finishOnce = () => {
        if (finished) return;
        finished = true;
        if (speechFallbackTimer !== null) {
          window.clearTimeout(speechFallbackTimer);
          speechFallbackTimer = null;
        }
        if (activeUtterance === utterance) {
          activeUtterance = null;
        }
        if (currentGen === audioPlaybackGen) {
          onEnd?.();
        }
      };

      utterance.onend = finishOnce;
      utterance.onerror = finishOnce;

      // Sécurité iOS WebKit si onend ne se déclenche pas
      const wordCount = Math.max(1, spokenText.split(/\s+/).length);
      speechFallbackTimer = window.setTimeout(
        finishOnce,
        Math.min(30000, wordCount * 900 + 4500)
      );

      synth.speak(utterance);
      if (synth.paused) {
        try {
          synth.resume();
        } catch {
          // ignore
        }
      }
    };

    if (wasBusy) {
      // Sur iOS Safari, cancel() suivi immédiatement de speak() annule parfois la nouvelle lecture
      speechScheduleTimer = window.setTimeout(() => {
        speechScheduleTimer = null;
        startSpeak();
      }, 60);
    } else {
      startSpeak();
    }

    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export function stopLessonAudio(): void {
  audioPlaybackGen += 1;

  if (speechScheduleTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(speechScheduleTimer);
    speechScheduleTimer = null;
  }
  if (speechFallbackTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(speechFallbackTimer);
    speechFallbackTimer = null;
  }
  activeUtterance = null;

  if (activeFetchAbort) {
    activeFetchAbort.abort();
    activeFetchAbort = null;
  }
  if (activeAudioSource) {
    try {
      activeAudioSource.onended = null;
      activeAudioSource.stop();
      activeAudioSource.disconnect();
    } catch {
      // ignore
    }
    activeAudioSource = null;
  }
  if (sharedHtmlAudio) {
    try {
      sharedHtmlAudio.onended = null;
      sharedHtmlAudio.onerror = null;
      sharedHtmlAudio.pause();
      sharedHtmlAudio.currentTime = 0;
    } catch {
      // ignore
    }
  }
  if (activeObjectUrl && typeof URL !== 'undefined') {
    try {
      URL.revokeObjectURL(activeObjectUrl);
    } catch {
      // ignore
    }
    activeObjectUrl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
  }
}

const AUDIO_IDB_NAME = 'elikia_audio_cache_v2';
const AUDIO_IDB_STORE = 'clips';

function openAudioCacheDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(AUDIO_IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(AUDIO_IDB_STORE)) {
          db.createObjectStore(AUDIO_IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function getPersistentAudioClip(key: string): Promise<string | null> {
  const db = await openAudioCacheDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(AUDIO_IDB_STORE, 'readonly');
      const req = tx.objectStore(AUDIO_IDB_STORE).get(key);
      req.onsuccess = () =>
        resolve(typeof req.result === 'string' ? req.result : null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function savePersistentAudioClip(
  key: string,
  dataUrl: string
): Promise<void> {
  const db = await openAudioCacheDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(AUDIO_IDB_STORE, 'readwrite');
      tx.objectStore(AUDIO_IDB_STORE).put(dataUrl, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export function speakLessonAudio(
  text: string,
  lang: string,
  onEnd?: () => void,
  onReadyToPlay?: () => void
): boolean {
  const cleaned = cleanAudioText(text);
  if (!cleaned) {
    onEnd?.();
    return false;
  }

  stopLessonAudio();
  const currentGen = audioPlaybackGen;

  const cacheKey = `v2::${lang.toLowerCase()}::${cleaned}`;
  const cachedDataUrl = clientAudioCache.get(cacheKey);

  // Déverrouiller AudioContext et HTMLAudio de manière synchrone dès le tap (obligatoire sur iPhone/iOS)
  unlockAudioEnginesSynchronously(!cachedDataUrl);

  const playWithAudioContext = async (
    bytes: Uint8Array,
    fallbackOnError: () => void
  ): Promise<boolean> => {
    const ctx = getOrCreateAudioContext();
    if (!ctx) {
      fallbackOnError();
      return false;
    }
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (currentGen !== audioPlaybackGen) return false;
      const copyBuf = new ArrayBuffer(bytes.byteLength);
      new Uint8Array(copyBuf).set(bytes);
      const audioBuffer = await new Promise<AudioBuffer>((resolve, reject) => {
        const res = ctx.decodeAudioData(copyBuf, resolve, reject);
        if (res && typeof (res as Promise<AudioBuffer>).then === 'function') {
          (res as Promise<AudioBuffer>).then(resolve, reject);
        }
      });
      if (currentGen !== audioPlaybackGen) return false;

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);
      activeAudioSource = source;
      source.onended = () => {
        if (activeAudioSource === source) activeAudioSource = null;
        if (currentGen === audioPlaybackGen) onEnd?.();
      };
      onReadyToPlay?.();
      source.start(0);
      return true;
    } catch {
      if (currentGen === audioPlaybackGen) {
        fallbackOnError();
      }
      return false;
    }
  };

  const playWavDataUrl = (dataUrl: string) => {
    if (currentGen !== audioPlaybackGen) return;

    const decoded = dataUrlToBytes(dataUrl);
    if (!decoded) {
      onReadyToPlay?.();
      speakWithBrowserFallback(cleaned, lang, onEnd, currentGen);
      return;
    }

    const fallbackToWebAudio = () => {
      if (currentGen !== audioPlaybackGen) return;
      void playWithAudioContext(decoded.bytes, () => {
        onReadyToPlay?.();
        speakWithBrowserFallback(cleaned, lang, onEnd, currentGen);
      });
    };

    const el = getOrCreateSharedHtmlAudio();
    if (!el || typeof URL === 'undefined') {
      fallbackToWebAudio();
      return;
    }

    try {
      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
        activeObjectUrl = null;
      }
      const blob = new Blob([decoded.bytes.buffer as ArrayBuffer], {
        type: decoded.mime || 'audio/wav',
      });
      const blobUrl = URL.createObjectURL(blob);
      activeObjectUrl = blobUrl;

      let settled = false;
      el.onended = () => {
        if (settled) return;
        settled = true;
        if (activeObjectUrl === blobUrl) {
          URL.revokeObjectURL(blobUrl);
          activeObjectUrl = null;
        }
        if (currentGen === audioPlaybackGen) onEnd?.();
      };
      el.onerror = () => {
        if (settled) return;
        settled = true;
        if (activeObjectUrl === blobUrl) {
          URL.revokeObjectURL(blobUrl);
          activeObjectUrl = null;
        }
        fallbackToWebAudio();
      };

      el.src = blobUrl;
      el.load();
      onReadyToPlay?.();
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            htmlAudioUnlocked = true;
          })
          .catch(() => {
            if (settled) return;
            settled = true;
            if (activeObjectUrl === blobUrl) {
              URL.revokeObjectURL(blobUrl);
              activeObjectUrl = null;
            }
            fallbackToWebAudio();
          });
      }
    } catch {
      fallbackToWebAudio();
    }
  };

  if (cachedDataUrl) {
    playWavDataUrl(cachedDataUrl);
    return true;
  }

  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;
  if (!isOnline || typeof fetch === 'undefined') {
    onReadyToPlay?.();
    return speakWithBrowserFallback(cleaned, lang, onEnd, currentGen);
  }

  const controller = new AbortController();
  activeFetchAbort = controller;

  void (async () => {
    const persisted = await getPersistentAudioClip(cacheKey);
    if (controller.signal.aborted || currentGen !== audioPlaybackGen) return;
    if (persisted) {
      if (clientAudioCache.size >= 80) {
        const firstKey = clientAudioCache.keys().next().value;
        if (firstKey) clientAudioCache.delete(firstKey);
      }
      clientAudioCache.set(cacheKey, persisted);
      playWavDataUrl(persisted);
      return;
    }

    if (Date.now() < ttsQuotaCooldownUntil) {
      onReadyToPlay?.();
      speakWithBrowserFallback(cleaned, lang, onEnd, currentGen);
      return;
    }

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleaned, language: lang }),
        signal: controller.signal,
      });
      if (controller.signal.aborted || currentGen !== audioPlaybackGen) return;
      if (res.status === 429) {
        ttsQuotaCooldownUntil = Date.now() + 60_000;
        throw new Error('HTTP 429');
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as {
        audioBase64?: string;
        mimeType?: string;
      };
      if (controller.signal.aborted || currentGen !== audioPlaybackGen) return;
      if (!data.audioBase64) {
        throw new Error('Empty audio payload');
      }
      const mime = data.mimeType || 'audio/wav';
      const dataUrl = `data:${mime};base64,${data.audioBase64}`;
      if (clientAudioCache.size >= 80) {
        const firstKey = clientAudioCache.keys().next().value;
        if (firstKey) clientAudioCache.delete(firstKey);
      }
      clientAudioCache.set(cacheKey, dataUrl);
      void savePersistentAudioClip(cacheKey, dataUrl);
      playWavDataUrl(dataUrl);
    } catch (err) {
      if (
        controller.signal.aborted ||
        currentGen !== audioPlaybackGen ||
        (err instanceof Error && err.name === 'AbortError')
      ) {
        return;
      }
      onReadyToPlay?.();
      speakWithBrowserFallback(cleaned, lang, onEnd, currentGen);
    } finally {
      if (activeFetchAbort === controller) {
        activeFetchAbort = null;
      }
    }
  })();

  return true;
}

