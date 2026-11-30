import 'dotenv/config';
import express from 'express';
import path from 'path';
import crypto from 'crypto';
import fs from 'fs/promises';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';


// Langues nationales et régionales de la RDC utilisant le modèle flagship Voice Design (gemini-3.8-flash-tts)
const BANTU_TTS_LANGUAGES = new Set([
  'kinyarwanda',
  'swahili',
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

// Règles phonétiques et prosodiques détaillées pour une prononciation masculine 100% native (sans accent français)
const LANGUAGE_PRONUNCIATION_STYLES: Record<string, string> = {
  kinyarwanda:
    'Native Rwandan male speaker from Kigali speaking pure Kinyarwanda with authentic Rwandan Bantu accent, natural Kigali tonal melody, and syllable-timed rhythm. Zero French or English accent. Critical Kinyarwanda phonetics: pure crisp oral 5-vowel system (a=/a/, e=/e/, i=/i/, o=/o/, u ALWAYS=/u/ like "oo", NEVER French /y/); NEVER nasalize vowels before n or m—always pronounce oral vowel followed by crisp prenasalized consonant (mb, nd, ng, nk, mp, nt, nz, mv, mf, e.g. i-ra-nku-nda, hi-mba-zwa, ndi-nda-yi-no, u-wo-nku-nda); signature Rwandan velarized rw cluster (kinyarwanda, hirwa, urwanda) with subtle velarized trill [ɾɡʷ], NOT French uvular R; light alveolar tapped r [ɾ]; cy as crisp voiceless palatal stop [c]; jy as voiced palatal stop [ɟ]; shy as palatalized [ʃʲ]; c alone as [tʃ]; ny as [ɲ]; s ALWAYS sharp [s] between vowels (never z); g ALWAYS hard [ɡ] before e/i; h ALWAYS clearly aspirated [h]; articulate every final vowel clearly with gentle penultimate prominence.',
  swahili:
    'Native East African / Great Lakes male speaker speaking standard Kiswahili natively with authentic Bantu prosody and penultimate stress. Zero French or English accent. Pure crisp oral 5-vowel system (a, e, i, o, u ALWAYS=/u/, never French /y/). Never nasalize vowels before n/m; articulate prenasalized mb, nd, ng, nj, mv, nz cleanly. Tapped alveolar r [ɾ] (never French uvular R), ch as [tʃ], j as [dʒ], ny as [ɲ], ng\' as velar nasal [ŋ], dh as [ð], th as [θ], gh as [ɣ], s always sharp [s], g always hard [ɡ], aspirated h, and every final vowel clearly pronounced.',
  mashi:
    'Native Bushi (South Kivu, Bukavu) male speaker speaking Mashi natively with authentic Shi Bantu tonal cadence and syllable-timed rhythm. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/, never French /y/). Never nasalize vowels before n/m; pronounce prenasalized mb, nd, ng, nk, mp, nt, nj, nz cleanly. Authentic Mashi voiceless trill/fricative rh (as in omurhula, rhudere, emirhibati), tapped alveolar r, hard g before e/i, sharp intervocalic s, aspirated h, ny as [ɲ], bw/gw/mw glides, and clear final vowels.',
  kihavu:
    'Native Idjwi / Kalehe (Lake Kivu) male speaker speaking Kihavu natively with authentic Great Lakes Bantu tonal cadence. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/, never French /y/). Never nasalize vowels before n/m; pronounce prenasalized mb, nd, ng, nk, mp, nt, nz cleanly. Tapped alveolar r [ɾ] (never French uvular R), hard g before e/i, sharp intervocalic s, aspirated h, ny as [ɲ], bw/mw glides, and crisp final vowels.',
  kibembe:
    'Native Babembe male speaker from Fizi and Baraka (South Kivu, Tanganyika shore) speaking Kibembe (Ebembe) natively with authentic Bantu tonal melody and syllable-timed flow. Zero French accent. Pure crisp oral vowels (a, e, i, o, u ALWAYS=/u/, never French /y/). NEVER nasalize vowels before n/m; pronounce crisp prenasalized mb, nd, ng, nk, mp, nt, nz, nch cleanly (e.g. bule, akye, abeca, nchila). Tapped alveolar r, hard g before e/i, sharp s, aspirated h, ch as [tʃ], ny as [ɲ], and every final vowel clearly pronounced.',
  kivira:
    'Native Bavira male speaker from Uvira and the Ruzizi plain (South Kivu) speaking Kivira natively with authentic Great Lakes Bantu tonal cadence. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/, never French /y/). NEVER nasalize vowels before n/m; articulate prenasalized mb, nd, ng, nk, mp, nt, nz cleanly. Tapped alveolar r [ɾ], hard g, sharp intervocalic s, aspirated h, ny as [ɲ], bw/mw glides, and clear final vowels.',
  kifuliiru:
    'Native Bafuliiru male speaker from Uvira and Lemera (South Kivu) speaking Kifuliiru natively with authentic Great Lakes Bantu tonal rhythm. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/nz, tapped r, hard g, sharp s, aspirated h, ny as [ɲ], and clear final vowels.',
  kinande:
    'Native Banande male speaker from Beni, Butembo, and Lubero (Grand Nord-Kivu) speaking Kinande natively with authentic 7-vowel Bantu harmony (u ALWAYS=/u/, never French /y/) and Great Lakes tonal melody. Zero French accent. Never nasalize vowels before n/m; crisp prenasalized mb, nd, ng, sy, ky, ny [ɲ], tapped r, hard g, aspirated h, and clear final vowels.',
  kitembo:
    'Native Batembo male speaker from Bunyakiri and Walikale speaking Kitembo natively with authentic Kivu Bantu prosody. Zero French accent. Pure crisp oral vowels (u ALWAYS=/u/), clean prenasalized mb/nd/ng/nz, tapped r, hard g, sharp s, aspirated h, ny as [ɲ], and crisp final vowels.',
  kirega:
    'Native Balega male speaker from Shabunda and Pangi (Maniema / South Kivu) speaking Kirega (Kilega) natively with authentic Maniema Bantu tonal rhythm. Zero French accent. Pure oral vowels (u ALWAYS=/u/), clean prenasalized mb/nd/ng/nk, tapped r, hard g, sharp s, aspirated h, and clear final vowels.',
  kihunde:
    'Native Bahunde male speaker from Masisi and Rutshuru (Nord-Kivu) speaking Kihunde natively with authentic Great Lakes Bantu tonal cadence. Zero French accent. Pure oral vowels (u ALWAYS=/u/, never French /y/), crisp prenasalized mb/nd/ng/nk/nz, tapped r, hard g, sharp s, aspirated h, ny as [ɲ], and clear final vowels.',
  kinyanga:
    'Native Banyanga male speaker from Walikale (Nord-Kivu) speaking Kinyanga natively with authentic forest-Kivu Bantu tonal rhythm. Zero French accent. Pure oral vowels (u ALWAYS=/u/), clean prenasalized mb/nd/ng/nk, tapped r, hard g, sharp s, aspirated h, ny as [ɲ], and crisp final vowels.',
  kinyindu:
    'Native Banyindu male speaker from Mwenga (Sud-Kivu) speaking Kinyindu natively with authentic Great Lakes Bantu tonal cadence. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/nz, tapped r, hard g, sharp s, aspirated h, and clear final vowels.',
  lingala:
    'Native Kinshasa male speaker speaking authentic Lingala with genuine Congo-Bantu tonal melody (high/low tones) and smooth rhythmic flow. Zero French accent. Pure 7-vowel Bantu system (a, e, ɛ, i, o, ɔ, u ALWAYS=/u/, never French /y/). NEVER nasalize vowels before m/n—pronounce oral vowels plus clean prenasalized consonants (mbote, zando, kombo, lingala, ndako, ngai, nzela). Clear alveolar l/r, hard g before e/i, sharp intervocalic s, aspirated h, ny as [ɲ], and never drop final vowels.',
  kikongo:
    'Native Kongo-Central male speaker speaking Kikongo / Kituba natively with authentic Kongo Bantu tonal rhythm. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/, never French /y/). NEVER nasalize vowels before m/n—articulate oral vowels followed by crisp prenasalized mp, mb, mf, mv, nk, ng, nt, nd, nz clusters. Tapped r, hard g, sharp s, aspirated h, and clear final vowels.',
  tshiluba:
    'Native Kasaï male speaker speaking Tshiluba natively with authentic Luba Bantu tonal cadence. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/, never French /y/). NEVER nasalize vowels before m/n—articulate prenasalized mb, nd, ng, nk, mp, nt, nz cleanly. Crisp tsh as [tʃ], sh as [ʃ], ny as [ɲ], velar ng, tapped r, hard g, sharp s, aspirated h, and clear final vowels.',
  kibemba:
    'Native Katanga Bemba male speaker from Lubumbashi and Lualaba speaking Kibemba (Icibemba) natively with authentic Bantu tonal rhythm. Zero French accent. Pure oral 5-vowel system (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/ns, sh as [ʃ], c as [tʃ], ng\' as [ŋ], tapped r, hard g, and clear final vowels.',
  kiluba:
    'Native Haut-Lomami / Kamina male speaker speaking Kiluba kya Katanga natively with authentic Luba Bantu tonal melody. Zero French accent. Pure oral 5-vowel system (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/nj, ny as [ɲ], tapped r, hard g, sharp s, and clear final vowels.',
  kitetela:
    'Native Sankuru male speaker from Lodja / Lusambo speaking Kitetela (Otetela) natively with authentic Sankuru Bantu tonal rhythm. Zero French accent. Pure oral vowels (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/nt, tsh as [tʃ], sh as [ʃ], ny as [ɲ], hard g, and clear final vowels.',
  kisongye:
    'Native Kabinda / Lomami male speaker speaking Kisongye (Lusonge) natively with authentic Songye Bantu tonal rhythm. Zero French accent. Pure oral 5-vowel system (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/nt, sh as [ʃ], tsh as [tʃ], ny as [ɲ], tapped r, hard g, and clear final vowels.',
  tshokwe:
    'Native Lualaba / Kasai / Dilolo male speaker speaking Tshokwe (Cokwe) natively with authentic Lunda-Tshokwe Bantu tonal cadence. Zero French accent. Pure oral 5-vowel system (u ALWAYS=/u/), crisp tsh/c as [tʃ], sh as [ʃ], mb/nd/ng/nk/nz prenasals, ny as [ɲ], tapped r, hard g, and clear final vowels.',
  kilunda:
    'Native Kapanga / Sandoa (Lualaba) male speaker speaking Kilunda (Uruund / Cilunda) natively with authentic Lunda Bantu tonal cadence. Zero French accent. Pure oral vowels (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/nz, tapped r, hard g, sharp s, and clear final vowels.',
  kitabwa:
    'Native Moba / Kalemie (Tanganyika) male speaker speaking Kitabwa natively with authentic Tanganyika Bantu tonal melody. Zero French accent. Pure crisp oral 5-vowel system (u ALWAYS=/u/), crisp prenasalized mb/nd/ng/nk/ns, tapped r, hard g, sharp s, and clear final vowels.',
  kipende:
    'Native Gungu / Tshikapa (Kwilu / Kasaï) male speaker speaking Kipende natively with authentic Kwilu-Kasaï Bantu tonal cadence. Zero French accent. Pure oral vowels (u ALWAYS=/u/), crisp prenasalized mp/mb/nd/ng/nz, tapped r, hard g, sharp s, and clear final vowels.',
  kiteke:
    'Native Kinshasa / Mai-Ndombe (Maluku / Kwamouth) male speaker speaking Kiteke (Iteo / Kihumbu) natively with authentic Teke Bantu tonal cadence. Zero French accent. Pure oral vowels (u ALWAYS=/u/), clean prenasalized mb/nd/ng/nk, labiovelar kp/gb if present, tapped r, hard g, and clear final vowels.',
  lokele:
    'Native Kisangani / Isangi (Tshopo river) male speaker speaking Lokele natively with authentic Congo-river Bantu tonal melody (high/low tones). Zero French accent. Pure 7-vowel Bantu system (u ALWAYS=/u/), clean prenasalized mb/nd/ng/nk, clear l/r, hard g, sharp s, and clear final vowels.',
  mangbetu:
    'Native Isiro / Rungu (Haut-Uélé) male speaker speaking Mangbetu (Nemangbetu) natively with authentic Central Sudanic tonal cadence and crystal-clear stops. Zero French accent. Pure crisp oral vowels (u ALWAYS=/u/, NEVER French nasalization), crisp implosive b/d, prenasalized mb/nd/ng/dr/tr clusters, hard g, tapped r, and clean word endings.',
  lugbara:
    'Native Aru (Ituri) male speaker speaking Lugbara (Lugbarati) natively with authentic Central Sudanic tonal prosody. Zero French or English accent. Pure crisp oral vowels (u ALWAYS=/u/, never French /y/ or French nasal vowels), crisp implosives \'b/\'d, kp/gb labiovelars, dr/tr stops, tapped r, hard g, and clean final vowels.',
  lendu:
    'Native Djugu / Rethy (Ituri) male speaker speaking Lendu (Bbadha) natively with authentic Central Sudanic tonal cadence. Zero French accent. Pure crisp oral vowels (u ALWAYS=/u/, never French nasal vowels), crisp implosive stops, prenasalized mb/nd/ng, dr/ts/dz clusters, tapped r, hard g, and clean word endings.',
  pazande:
    'Native Haut-Uélé / Bas-Uélé male speaker speaking Pazande natively with authentic Ubangian tonal melody. Zero French accent. Pure crisp oral vowels (u ALWAYS=/u/, NEVER French /y/ or French nasal vowels), crisp labiovelar stops kp [k͡p] and gb [ɡ͡b], prenasalized mb/nd/ng/nz, tapped r, hard g, aspirated h, and clean final vowels.',
  alur:
    'Native Ituri (Mahagi / Aru) male speaker speaking Dho Alur natively with authentic Western Nilotic prosody and rhythm. Zero French or English accent. Crisp pure oral vowels (u ALWAYS=/u/, NEVER French /y/), dental dh and th, ny as [ɲ], velar ng [ŋ], c as [tʃ], tapped r, hard g, and clean word endings.',
  ngbandi:
    'Native Ubangi (Gbadolite / Gemena) male speaker speaking Ngbandi natively with authentic Ubangian tonal melody. Zero French accent. Pure oral vowels (u ALWAYS=/u/, NEVER French nasal vowels), crisp labiovelar stops kp [k͡p] and gb [ɡ͡b], clean prenasalized mb/nd/ng/nz, hard g, sharp s, and clear final vowels.',
  ngbaka:
    'Native Gemena / Kungu (Sud-Ubangi) male speaker speaking Ngbaka (Ngbaka Minangende) natively with authentic Ubangian tonal prosody. Zero French accent. Pure oral vowels (u ALWAYS=/u/, NEVER French nasalization), crisp labiovelar stops kp [k͡p] and gb [ɡ͡b], prenasalized mb/nd/ng/nz, tapped r, hard g, and clear final vowels.',
  'en-US':
    'Calm, clear, articulate male English language teacher speaking at an easy-to-follow pace for students.',
  en:
    'Calm, clear, articulate male English language teacher speaking at an easy-to-follow pace for students.',
  anglais:
    'Calm, clear, articulate male English language teacher speaking at an easy-to-follow pace for students.',
  'fr-FR':
    'Calm, warm, articulate Congolese francophone male educator speaking clear French at a steady teaching pace.',
  fr:
    'Calm, warm, articulate Congolese francophone male educator speaking clear French at a steady teaching pace.',
};

// Cache mémoire + disque léger (évite de régénérer et de consommer le quota pour les mêmes mots/leçons)
const MAX_TTS_CACHE = 200;
const ttsCache = new Map<string, string>();
const DISK_TTS_CACHE_DIR = '/tmp/elikia-tts-cache-v2';

function setTtsCache(key: string, value: string): void {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_TTS_CACHE) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey) ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

async function getDiskTtsCache(key: string): Promise<string | null> {
  try {
    const hash = crypto.createHash('sha256').update(key).digest('hex');
    const filePath = path.join(DISK_TTS_CACHE_DIR, `${hash}.b64`);
    const data = await fs.readFile(filePath, 'utf8');
    return data.trim() || null;
  } catch {
    return null;
  }
}

async function setDiskTtsCache(key: string, value: string): Promise<void> {
  try {
    await fs.mkdir(DISK_TTS_CACHE_DIR, { recursive: true });
    const hash = crypto.createHash('sha256').update(key).digest('hex');
    const filePath = path.join(DISK_TTS_CACHE_DIR, `${hash}.b64`);
    await fs.writeFile(filePath, value, 'utf8');
  } catch {
    // ignore disk cache errors
  }
}

// Préparation phonétique douce pour que le moteur Gemini TTS (base anglaise/multilingue)
// ne mute jamais le -e final, ne lise jamais cy/c comme /s/ ou /k/, et prononce les voyelles bantoues pures
function prepareTtsTextForLanguage(text: string, normalizedLang: string): string {
  const isInternationalNonLocal =
    normalizedLang === 'fr' ||
    normalizedLang === 'fr-fr' ||
    normalizedLang === 'en' ||
    normalizedLang === 'en-us' ||
    normalizedLang === 'anglais';
  if (isInternationalNonLocal) return text;

  let out = text
    .replace(/aa/gi, 'a')
    .replace(/ee/gi, 'é')
    .replace(/ii/gi, 'i')
    .replace(/oo/gi, 'o')
    .replace(/uu/gi, 'u');

  if (normalizedLang === 'kinyarwanda') {
    out = out
      .replace(/cy/gi, 'ty')
      .replace(/jy/gi, 'dy');
  }

  // En bantou (abeca, icibemba, weco), c seul (hors ch/cy) vaut tch (/tʃ/)
  // et ai/ei/oi sont des voyelles séparées (ngai -> ngaï, boyei -> boyéï)
  // et le -e final est toujours prononcé /e/ (jamais muet comme en anglais/français)
  out = out
    .replace(/(?<![st])c(?![hy])/gi, 'ch')
    .replace(/ng'/gi, 'ng')
    .replace(/ai/gi, 'aï')
    .replace(/ei/gi, 'eï')
    .replace(/oi/gi, 'oï')
    .replace(/e(?=$|[\s.,!?;:)'"«»-])/gi, 'é');

  return out;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function createApiApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  const SESSION_SECRET =
    process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

  const rateBuckets = new Map<string, { count: number; resetAt: number }>();
  function getClientIp(req: express.Request): string {
    return (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 64);
  }
  function checkRateLimit(
    bucket: string,
    ip: string,
    maxRequests: number,
    windowMs: number
  ): { allowed: boolean; retryAfterSec: number } {
    const key = `${bucket}::${ip}`;
    const now = Date.now();
    if (rateBuckets.size > 4000) {
      for (const [k, v] of rateBuckets.entries()) {
        if (v.resetAt <= now) rateBuckets.delete(k);
      }
    }
    const existing = rateBuckets.get(key);
    if (!existing || existing.resetAt <= now) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterSec: 0 };
    }
    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }
    existing.count += 1;
    return { allowed: true, retryAfterSec: 0 };
  }

  function safeHttpUrl(raw?: string | null): string | null {
    if (!raw || typeof raw !== 'string') return null;
    const trimmed = raw.trim();
    if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return null;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return null;
      }
      return parsed.toString();
    } catch {
      return null;
    }
  }

  function sanitizeSingleLineInput(raw: string, maxLen: number): string {
    return raw
      .replace(/[\u0000-\u001F\u007F`<>\\{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  // ===================== ADMIN AUTH (SCRYPT + BEARER SESSION) =====================
  const ADMIN_AUTH_FILE = '/tmp/elikia-billing-v1/admin-auth.json';
  const ADMIN_SESSION_TTL_MS = 2 * 60 * 60 * 1000;
  const revokedAdminJtis = new Set<string>();

  interface StoredAdminCredential {
    salt: string;
    hash: string;
    createdAt: string;
  }

  function getConfiguredEnvPasscode(): string | null {
    const raw = process.env.ADMIN_PASSCODE?.trim() ?? '';
    if (!raw || raw === 'MY_ADMIN_PASSCODE') return null;
    return raw;
  }

  async function readClaimedAdminCredential(): Promise<StoredAdminCredential | null> {
    try {
      const raw = await fs.readFile(ADMIN_AUTH_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<StoredAdminCredential>;
      if (
        typeof parsed.salt === 'string' &&
        typeof parsed.hash === 'string' &&
        parsed.salt.length >= 16 &&
        parsed.hash.length >= 64
      ) {
        return {
          salt: parsed.salt,
          hash: parsed.hash,
          createdAt: parsed.createdAt || new Date().toISOString(),
        };
      }
      return null;
    } catch {
      return null;
    }
  }

  function hashPasswordScrypt(password: string, saltHex: string): string {
    return crypto.scryptSync(password, saltHex, 64).toString('hex');
  }

  function verifyScryptPassword(
    password: string,
    saltHex: string,
    expectedHashHex: string
  ): boolean {
    const derived = crypto.scryptSync(password, saltHex, 64);
    const expected = Buffer.from(expectedHashHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  }

  function verifyEnvPasscode(candidate: string, envPasscode: string): boolean {
    const candidateDigest = crypto.createHash('sha256').update(candidate).digest();
    const expectedDigest = crypto.createHash('sha256').update(envPasscode).digest();
    return crypto.timingSafeEqual(candidateDigest, expectedDigest);
  }

  function issueAdminToken(): { token: string; expiresAt: string } {
    const now = Date.now();
    const exp = now + ADMIN_SESSION_TTL_MS;
    const payload = {
      role: 'admin' as const,
      jti: crypto.randomBytes(12).toString('hex'),
      iat: now,
      exp,
    };
    const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const sigB64 = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(payloadB64)
      .digest('base64url');
    return {
      token: `${payloadB64}.${sigB64}`,
      expiresAt: new Date(exp).toISOString(),
    };
  }

  function verifyAdminBearer(
    req: express.Request
  ): { valid: boolean; jti?: string } {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { valid: false };
    }
    const token = authHeader.slice(7).trim();
    const parts = token.split('.');
    if (parts.length !== 2) return { valid: false };
    const [payloadB64, sigB64] = parts;
    if (!payloadB64 || !sigB64) return { valid: false };

    const expectedSig = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(payloadB64)
      .digest();
    let providedSig: Buffer;
    try {
      providedSig = Buffer.from(sigB64, 'base64url');
    } catch {
      return { valid: false };
    }
    if (providedSig.length !== expectedSig.length) return { valid: false };
    if (!crypto.timingSafeEqual(providedSig, expectedSig)) return { valid: false };

    try {
      const parsed = JSON.parse(
        Buffer.from(payloadB64, 'base64url').toString('utf8')
      ) as { role?: string; jti?: string; exp?: number };
      if (
        parsed.role !== 'admin' ||
        typeof parsed.jti !== 'string' ||
        typeof parsed.exp !== 'number'
      ) {
        return { valid: false };
      }
      if (parsed.exp <= Date.now()) return { valid: false };
      if (revokedAdminJtis.has(parsed.jti)) return { valid: false };
      return { valid: true, jti: parsed.jti };
    } catch {
      return { valid: false };
    }
  }

  function requireAdminAuth(
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ): void {
    const verified = verifyAdminBearer(req);
    if (!verified.valid) {
      res.status(401).json({
        error: 'Authentification administrateur requise.',
      });
      return;
    }
    next();
  }

  app.get('/api/admin/status', async (req, res) => {
    const envPass = getConfiguredEnvPasscode();
    const claimed = envPass ? null : await readClaimedAdminCredential();
    const mode = envPass ? 'env' : claimed ? 'claimed' : 'unclaimed';
    const session = verifyAdminBearer(req);
    res.json({
      mode,
      authenticated: session.valid,
    });
  });

  app.post('/api/admin/claim', async (req, res) => {
    const rl = checkRateLimit('admin-auth', getClientIp(req), 6, 15 * 60 * 1000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Trop de tentatives. Réessayez dans ${rl.retryAfterSec} secondes.`,
      });
      return;
    }

    if (getConfiguredEnvPasscode()) {
      res.status(403).json({
        error: 'Le mot de passe administrateur est déjà défini via les secrets serveur.',
      });
      return;
    }

    const existing = await readClaimedAdminCredential();
    if (existing) {
      res.status(403).json({
        error: 'L’accès administrateur a déjà été configuré. Connectez-vous.',
      });
      return;
    }

    const password =
      typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({
        error: 'Choisissez un mot de passe d’au moins 8 caractères.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasswordScrypt(password, salt);
    const cred: StoredAdminCredential = {
      salt,
      hash,
      createdAt: new Date().toISOString(),
    };

    try {
      await fs.mkdir(path.dirname(ADMIN_AUTH_FILE), { recursive: true });
      await fs.writeFile(ADMIN_AUTH_FILE, JSON.stringify(cred, null, 2), {
        encoding: 'utf8',
        flag: 'wx',
      });
    } catch {
      res.status(409).json({
        error: 'L’accès administrateur vient d’être initialisé. Connectez-vous.',
      });
      return;
    }

    const session = issueAdminToken();
    res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
  });

  app.post('/api/admin/login', async (req, res) => {
    const rl = checkRateLimit('admin-auth', getClientIp(req), 6, 15 * 60 * 1000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Trop de tentatives. Réessayez dans ${rl.retryAfterSec} secondes.`,
      });
      return;
    }

    const password =
      typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password || password.length > 128) {
      res.status(400).json({ error: 'Entrez le mot de passe administrateur.' });
      return;
    }

    const envPass = getConfiguredEnvPasscode();
    if (envPass) {
      if (!verifyEnvPasscode(password, envPass)) {
        res.status(401).json({ error: 'Mot de passe administrateur incorrect.' });
        return;
      }
      const session = issueAdminToken();
      res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
      return;
    }

    const claimed = await readClaimedAdminCredential();
    if (!claimed) {
      res.status(409).json({
        error: 'Aucun mot de passe administrateur n’est encore configuré.',
      });
      return;
    }

    if (!verifyScryptPassword(password, claimed.salt, claimed.hash)) {
      res.status(401).json({ error: 'Mot de passe administrateur incorrect.' });
      return;
    }

    const session = issueAdminToken();
    res.json({ ok: true, token: session.token, expiresAt: session.expiresAt });
  });

  app.post('/api/admin/logout', (req, res) => {
    const verified = verifyAdminBearer(req);
    if (verified.valid && verified.jti) {
      if (revokedAdminJtis.size > 2000) revokedAdminJtis.clear();
      revokedAdminJtis.add(verified.jti);
    }
    res.json({ ok: true });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, ttsConfigured: Boolean(getGeminiClient()) });
  });

  app.post('/api/tts', async (req, res) => {
    try {
      const rl = checkRateLimit('tts', getClientIp(req), 40, 60 * 1000);
      if (!rl.allowed) {
        res.status(429).json({
          error: `Trop de requêtes audio. Patientez ${rl.retryAfterSec} secondes.`,
        });
        return;
      }

      const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
      const rawLang = typeof req.body?.language === 'string' ? req.body.language : 'fr-FR';

      const cleanText = rawText
        .replace(/\s*\/\s*/g, ', ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 1400);

      if (!cleanText) {
        res.status(400).json({ error: 'Texte manquant pour la synthèse vocale.' });
        return;
      }

      const langKey = sanitizeSingleLineInput(rawLang, 40)
        .replace(/[^a-zA-ZÀ-ÿ0-9 _-]/g, '')
        .trim() || 'fr-FR';
      const normalizedLang = langKey.toLowerCase();
      const isInternationalNonLocal =
        normalizedLang === 'fr' ||
        normalizedLang === 'fr-fr' ||
        normalizedLang === 'en' ||
        normalizedLang === 'en-us' ||
        normalizedLang === 'anglais';
      const isBantu =
        BANTU_TTS_LANGUAGES.has(normalizedLang) || !isInternationalNonLocal;
      const primaryModel = isBantu
        ? 'gemini-3.8-flash-tts'
        : 'gemini-3.8-flash-lite-tts';

      const spokenText = prepareTtsTextForLanguage(cleanText, normalizedLang);
      const cacheKey = `v2::${primaryModel}::${normalizedLang}::${spokenText}`;
      const cached = ttsCache.get(cacheKey) ?? (await getDiskTtsCache(cacheKey));
      if (cached) {
        setTtsCache(cacheKey, cached);
        res.json({
          audioBase64: cached,
          mimeType: 'audio/wav',
          voice: 'Charon',
          model: primaryModel,
          cached: true,
        });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Synthèse vocale serveur non configurée.',
        });
        return;
      }

      const dynamicDrcStyle =
        `Native Congolese (DRC) male speaker speaking authentic ${langKey} natively with genuine Congolese Bantu tonal melody and syllable-timed rhythm. STRICTLY NO American English accent, NO French accent, NO English schwa reduction, NO silent final E, NO French nasalization. Pure short oral vowels (a=/a/, e=/e/, i=/i/, o=/o/, u ALWAYS=/u/); crisp prenasalized stops (mb, nd, ng, nk, mp, nt, nz), labiovelar kp/gb if present, tapped alveolar r, hard g before e/i, sharp s, aspirated h, and every final vowel clearly pronounced.`;

      const baseStyle =
        LANGUAGE_PRONUNCIATION_STYLES[langKey] ??
        LANGUAGE_PRONUNCIATION_STYLES[normalizedLang] ??
        (isBantu ? dynamicDrcStyle : LANGUAGE_PRONUNCIATION_STYLES['fr-FR']);

      const styleInstruction = isBantu
        ? `African Bantu/Congolese native pronunciation ONLY (strictly NO American English or European French vowel coloring, NO silent final e, NO English schwa, NO French nasalization). ${baseStyle}`
        : baseStyle;

      const synthesizeWithModel = async (modelName: string) =>
        ai.models.generateContent({
          model: modelName,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: spokenText,
                  speechMetadata: {
                    style: styleInstruction,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                // Voix masculine posée et naturelle
                prebuiltVoiceConfig: { voiceName: 'Charon' },
              },
            },
          },
        });

      const isQuotaError = (err: unknown): boolean => {
        const msg = err instanceof Error ? err.message : String(err);
        return msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED');
      };

      let usedModel = primaryModel;
      let response;
      try {
        try {
          response = await synthesizeWithModel(primaryModel);
        } catch (firstErr) {
          if (!isQuotaError(firstErr)) {
            await new Promise((r) => setTimeout(r, 300));
            response = await synthesizeWithModel(primaryModel);
          } else {
            throw firstErr;
          }
        }
      } catch (primaryErr) {
        console.warn(
          `[/api/tts primary ${primaryModel} fallback]:`,
          primaryErr instanceof Error ? primaryErr.message.slice(0, 180) : String(primaryErr)
        );
        if (primaryModel !== 'gemini-3.8-flash-lite-tts') {
          usedModel = 'gemini-3.8-flash-lite-tts';
          response = await synthesizeWithModel(usedModel);
        } else {
          throw primaryErr;
        }
      }

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: 'Aucune piste audio générée par le service vocal.',
        });
        return;
      }

      setTtsCache(cacheKey, base64Audio);
      void setDiskTtsCache(cacheKey, base64Audio);
      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voice: 'Charon',
        model: usedModel,
        cached: false,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erreur lors de la synthèse vocale.';
      console.error('[/api/tts error]:', message);
      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({ error: message, quotaExhausted: true });
        return;
      }
      res.status(502).json({ error: message });
    }
  });

  const VALID_DICT_LANGUAGES = new Set([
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
    'anglais',
  ]);
  const VALID_DICT_CATEGORIES = new Set([
    'salutations',
    'sante',
    'marche',
    'famille',
    'quotidien',
  ]);

  const MAX_LOOKUP_CACHE = 200;
  const DISK_LOOKUP_CACHE_DIR = '/tmp/elikia-dict-cache-v1';
  const lookupCache = new Map<string, unknown>();
  let lookupQuotaCooldownUntil = 0;

  function setLookupCache(key: string, value: unknown): void {
    if (lookupCache.has(key)) {
      lookupCache.delete(key);
    } else if (lookupCache.size >= MAX_LOOKUP_CACHE) {
      const oldest = lookupCache.keys().next().value;
      if (oldest) lookupCache.delete(oldest);
    }
    lookupCache.set(key, value);
  }

  async function getDiskLookupCache(key: string): Promise<unknown | null> {
    try {
      const hash = crypto.createHash('sha256').update(key).digest('hex');
      const filePath = path.join(DISK_LOOKUP_CACHE_DIR, `${hash}.json`);
      const raw = await fs.readFile(filePath, 'utf8');
      return JSON.parse(raw) as unknown;
    } catch {
      return null;
    }
  }

  async function setDiskLookupCache(key: string, value: unknown): Promise<void> {
    try {
      await fs.mkdir(DISK_LOOKUP_CACHE_DIR, { recursive: true });
      const hash = crypto.createHash('sha256').update(key).digest('hex');
      const filePath = path.join(DISK_LOOKUP_CACHE_DIR, `${hash}.json`);
      await fs.writeFile(filePath, JSON.stringify(value), 'utf8');
    } catch {
      // ignore disk cache errors
    }
  }

  function extractJsonObject(rawText: string): string {
    const trimmed = rawText.trim();
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenced ? fenced[1].trim() : trimmed;
    const firstBrace = candidate.indexOf('{');
    const lastBrace = candidate.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return candidate.slice(firstBrace, lastBrace + 1);
    }
    return candidate;
  }

  const WIKT_CODE_TO_DICT_LANG: Record<string, string> = {
    sw: 'swahili',
    swc: 'swahili',
    rw: 'kinyarwanda',
    rn: 'kinyarwanda',
    ln: 'lingala',
    kg: 'kikongo',
    kwy: 'kikongo',
    lua: 'tshiluba',
    bem: 'kibemba',
    lu: 'kiluba',
    shr: 'mashi',
    hav: 'kihavu',
    bmb: 'kibembe',
    nnb: 'kinande',
    nyj: 'kinyanga',
    tll: 'kitetela',
    sop: 'kisongye',
    cjk: 'tshokwe',
    lun: 'kilunda',
    lol: 'lomongo',
    yaf: 'kiyaka',
    pem: 'kipende',
    tyx: 'kiteke',
    khy: 'lokele',
    mdj: 'mangbetu',
    lgg: 'lugbara',
    led: 'lendu',
    zne: 'pazande',
    alz: 'alur',
    ngb: 'ngbandi',
    nga: 'ngbaka',
    en: 'anglais',
  };

  const EN_WIKT_HEADER_TO_CODE: Record<string, string> = {
    french: 'fr',
    english: 'en',
    swahili: 'sw',
    'congo swahili': 'sw',
    kinyarwanda: 'rw',
    'rwanda-rundi': 'rw',
    kirundi: 'rw',
    lingala: 'ln',
    kongo: 'kg',
    kikongo: 'kg',
    'luba-kasai': 'lua',
    tshiluba: 'lua',
    bemba: 'bem',
    'luba-katanga': 'lu',
    mashi: 'shr',
    shi: 'shr',
    tetela: 'tll',
    mongo: 'lol',
    chokwe: 'cjk',
    lunda: 'lun',
    zande: 'zne',
    lugbara: 'lgg',
  };

  function cleanWikitext(raw: string): string {
    let text = raw
      .replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, ' ')
      .replace(/<ref[^/]*\/>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\[\[(?:Fichier|File|Image|Catégorie|Category):[^\]]+\]\]/gi, ' ');

    // Résoudre [[cible|libellé]] -> libellé et [[cible]] -> cible
    text = text.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2');
    text = text.replace(/\[\[([^\]]+)\]\]/g, '$1');

    // Modèles courants Wiktionnaire
    text = text.replace(/\{\{(?:lien|l)\|([^|{}]+)(?:\|[^{}]*)?\}\}/gi, '$1');
    text = text.replace(/\{\{(?:w|wp)\|([^|{}]+)\|([^|{}]+)\}\}/gi, '$2');
    text = text.replace(/\{\{(?:w|wp)\|([^|{}]+)\}\}/gi, '$1');
    text = text.replace(/\{\{(?:term|lexique|domaine)\|([^|{}]+)(?:\|[^{}]*)?\}\}/gi, '($1)');

    // Supprimer les autres modèles résiduels de manière itérative
    for (let i = 0; i < 4; i++) {
      const next = text.replace(/\{\{[^{}]*\}\}/g, '');
      if (next === text) break;
      text = next;
    }

    return text
      .replace(/'''?/g, '')
      .replace(/\(\s*\)/g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s+([.,;:!?])/g, '$1')
      .trim();
  }

  function extractFrWiktionarySectionData(sectionBody: string) {
    const definitions: string[] = [];
    const examples: string[] = [];
    const translations = new Map<string, string[]>();

    let inTranslations = false;
    for (const rawLine of sectionBody.split('\n')) {
      const line = rawLine.trim();
      if (/^={2,5}\s*\{\{S\|traductions(?:\|[^{}]*)?\}\}/i.test(line)) {
        inTranslations = true;
        continue;
      }
      if (/^={2,4}\s*\{\{S\|/i.test(line)) {
        inTranslations = false;
        continue;
      }

      if (inTranslations) {
        const langMatch = line.match(/\{\{T\|([a-z0-9-]+)(?:\|[^{}]*)?\}\}/i);
        if (!langMatch) continue;
        const code = langMatch[1].toLowerCase();
        const dictLang = WIKT_CODE_TO_DICT_LANG[code];
        if (!dictLang) continue;

        const tradRegex = /\{\{trad[+-]?\|([a-z0-9-]+)\|([^|{}]+)(?:\|[^{}]*)?\}\}/gi;
        let m: RegExpExecArray | null;
        while ((m = tradRegex.exec(line)) !== null) {
          const word = cleanWikitext(m[2]);
          if (word && word.length >= 2) {
            const list = translations.get(dictLang) ?? [];
            if (!list.includes(word)) list.push(word);
            translations.set(dictLang, list);
          }
        }
      } else if (/^#\s*[^*:#\s]/.test(line)) {
        const cleaned = cleanWikitext(line.replace(/^#\s*/, ''));
        if (cleaned.length >= 3 && !definitions.includes(cleaned) && definitions.length < 6) {
          definitions.push(cleaned);
        }
      } else if (/^#\*\s*\{\{exemple\s*\|/i.test(line)) {
        const parts = line
          .replace(/^#\*\s*\{\{exemple\s*\|/i, '')
          .replace(/\}\}\s*$/, '')
          .split('|')
          .map((p) => p.trim())
          .filter(
            (p) =>
              p &&
              !/^(lang|source|lien|trad|sens|pas-trad)\s*=/i.test(p)
          );
        if (parts[0]) {
          const exClean = cleanWikitext(parts[0]).slice(0, 180);
          if (exClean.length >= 8 && !examples.includes(exClean)) {
            examples.push(exClean);
          }
        }
      }
    }

    return { definitions: definitions.slice(0, 4), examples, translations };
  }

  const WIKIMEDIA_USER_AGENT =
    'ElikiaEcoleApp/1.0 (https://elikia-ecole.local; support@elikia-ecole.local)';
  const wikiPageCache = new Map<
    string,
    { title: string; wikitext: string; uri: string } | null
  >();

  async function lookupFromOpenDictionaries(
    rawQuery: string,
    preferredLanguage: string
  ): Promise<{
    found: boolean;
    entries: Array<{
      frenchWord: string;
      meanings: string[];
      sources: Array<{ title: string; uri: string }>;
      language: string;
      translation: string;
      exampleSentence: string;
      category: string;
    }>;
    sources: Array<{ title: string; uri: string }>;
  }> {
    const clean = rawQuery.trim();
    const lower = clean.toLowerCase();
    const titleCandidates = clean === lower ? [lower] : [lower, clean];

    const fetchWikiContent = async (
      host: string,
      titleList: string[]
    ): Promise<{ title: string; wikitext: string; uri: string } | null> => {
      const cacheHitKey = `${host}::${lower}`;
      if (wikiPageCache.has(cacheHitKey)) {
        return wikiPageCache.get(cacheHitKey) ?? null;
      }

      for (const candidate of titleList) {
        try {
          const url = `https://${host}/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&redirects=1&titles=${encodeURIComponent(candidate)}&format=json`;
          const resp = await fetch(url, {
            headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
            signal: AbortSignal.timeout(3000),
          });
          if (!resp.ok) continue;
          const json = (await resp.json()) as {
            query?: {
              pages?: Record<
                string,
                {
                  title?: string;
                  missing?: string;
                  revisions?: Array<{ slots?: { main?: { '*'?: string } } }>;
                }
              >;
            };
          };
          const page = json.query?.pages ? Object.values(json.query.pages)[0] : undefined;
          const wikitext = page?.revisions?.[0]?.slots?.main?.['*'] ?? '';
          if (!page || page.missing !== undefined || !wikitext.trim()) continue;
          const result = {
            title: page.title || candidate,
            wikitext,
            uri: `https://${host}/wiki/${encodeURIComponent(page.title || candidate)}`,
          };
          wikiPageCache.set(cacheHitKey, result);
          return result;
        } catch {
          // ignore network timeout on individual mirror
        }
      }
      wikiPageCache.set(cacheHitKey, null);
      return null;
    };

    const fetchFreeDict = async (langCode: 'fr' | 'en', word: string) => {
      try {
        const resp = await fetch(
          `https://freedictionaryapi.com/api/v1/entries/${langCode}/${encodeURIComponent(word.toLowerCase())}?translations=true`,
          {
            headers: { 'User-Agent': WIKIMEDIA_USER_AGENT },
            signal: AbortSignal.timeout(2800),
          }
        );
        if (!resp.ok) return null;
        return (await resp.json()) as {
          word?: string;
          entries?: Array<{
            language?: { code?: string };
            partOfSpeech?: string;
            senses?: Array<{
              definition?: string;
              examples?: string[];
              translations?: Array<{
                language?: { code?: string; name?: string };
                word?: string;
              }>;
            }>;
          }>;
          source?: { url?: string };
        };
      } catch {
        return null;
      }
    };

    // Interroger Wiktionnaire FR et FreeDictionaryAPI en parallèle, puis Wiktionary EN uniquement si besoin
    const [frWiki, freeFr, freeEn] = await Promise.all([
      fetchWikiContent('fr.wiktionary.org', titleCandidates),
      fetchFreeDict('fr', clean),
      fetchFreeDict('en', clean),
    ]);
    const enWiki = !frWiki
      ? await fetchWikiContent('en.wiktionary.org', titleCandidates)
      : null;

    const sources: Array<{ title: string; uri: string }> = [];
    if (frWiki) {
      sources.push({ title: `Wiktionnaire (FR) — ${frWiki.title}`, uri: frWiki.uri });
    }
    if (enWiki) {
      sources.push({ title: `Wiktionary (EN) — ${enWiki.title}`, uri: enWiki.uri });
    }
    if (freeFr?.entries?.length) {
      sources.push({
        title: `FreeDictionaryAPI (FR) — ${clean}`,
        uri: freeFr.source?.url || `https://freedictionaryapi.com`,
      });
    }
    if (freeEn?.entries?.length && !sources.some((s) => s.title.includes('FreeDictionaryAPI'))) {
      sources.push({
        title: `FreeDictionaryAPI (EN) — ${clean}`,
        uri: freeEn.source?.url || `https://freedictionaryapi.com`,
      });
    }

    const candidateEntries: Array<{
      frenchWord: string;
      meanings: string[];
      sources: Array<{ title: string; uri: string }>;
      language: string;
      translation: string;
      exampleSentence: string;
      category: string;
    }> = [];

    const frenchDefinitions: string[] = [];
    const frenchToTargetTranslations = new Map<string, string[]>();

    // 1. Parse fr.wiktionary.org sections
    if (frWiki) {
      const frSections = (`\n${frWiki.wikitext}`)
        .split(/\n(?===\s*\{\{langue\|)/i)
        .map((s) => s.trim())
        .filter(Boolean);

      for (const sec of frSections) {
        const langHeader = sec.match(/^==\s*\{\{langue\|([a-z0-9-]+)\}\}\s*==/i);
        if (!langHeader) continue;
        const code = langHeader[1].toLowerCase();
        const data = extractFrWiktionarySectionData(sec);

        if (code === 'fr') {
          for (const d of data.definitions) {
            if (!frenchDefinitions.includes(d)) frenchDefinitions.push(d);
          }
          for (const [dictLang, words] of data.translations.entries()) {
            const existing = frenchToTargetTranslations.get(dictLang) ?? [];
            for (const w of words) {
              if (!existing.includes(w)) existing.push(w);
            }
            frenchToTargetTranslations.set(dictLang, existing);
          }
        } else {
          const dictLang = WIKT_CODE_TO_DICT_LANG[code];
          if (dictLang && data.definitions.length > 0) {
            const meanings = data.definitions.slice(0, 4);
            const shortFr = meanings[0].replace(/\.$/, '').slice(0, 70);
            candidateEntries.push({
              frenchWord: shortFr,
              meanings,
              sources: sources.slice(0, 3),
              language: dictLang,
              translation: frWiki.title,
              exampleSentence:
                data.examples[0] ||
                `${frWiki.title} (${shortFr.toLowerCase()})`,
              category: 'quotidien',
            });
          }
        }
      }
    }

    // 2. Parse FreeDictionaryAPI EN si l'entrée anglaise directe existe
    if (freeEn?.entries?.length) {
      for (const entry of freeEn.entries) {
        for (const sense of entry.senses ?? []) {
          for (const tr of sense.translations ?? []) {
            const trCode = tr.language?.code?.toLowerCase();
            const trWord = tr.word?.trim();
            if (!trCode || !trWord) continue;
            const mapped = WIKT_CODE_TO_DICT_LANG[trCode];
            if (mapped && mapped !== 'anglais') {
              const arr = frenchToTargetTranslations.get(mapped) ?? [];
              if (!arr.includes(trWord)) arr.push(trWord);
              frenchToTargetTranslations.set(mapped, arr);
            }
            if (trCode === 'fr' && !frenchDefinitions.includes(trWord)) {
              frenchDefinitions.push(trWord);
            }
          }
        }
      }
    }

    // 3. Parse en.wiktionary.org sections if fr.wiktionary had no match
    if (enWiki) {
      const enSections = (`\n${enWiki.wikitext}`)
        .split(/\n(?===\s*[^=\n]+\s*==(?!=))/)
        .map((s) => s.trim())
        .filter(Boolean);

      for (const sec of enSections) {
        const headerMatch = sec.match(/^==\s*([^=\n]+?)\s*==/);
        if (!headerMatch) continue;
        const langName = headerMatch[1].trim().toLowerCase();
        const code = EN_WIKT_HEADER_TO_CODE[langName];
        if (!code) continue;

        const dictLang = WIKT_CODE_TO_DICT_LANG[code];
        if (dictLang && !candidateEntries.some((c) => c.language === dictLang)) {
          const defs: string[] = [];
          for (const line of sec.split('\n')) {
            const trimmedLine = line.trim();
            if (/^#\s*[^*:#\s]/.test(trimmedLine)) {
              const cleaned = cleanWikitext(trimmedLine.replace(/^#\s*/, ''));
              if (cleaned.length >= 3 && !defs.includes(cleaned)) {
                defs.push(cleaned);
                if (defs.length >= 4) break;
              }
            }
          }

          if (dictLang === 'anglais') {
            const frMeanings = [
              ...frenchDefinitions,
              ...defs.filter((d) => !frenchDefinitions.includes(d)),
            ].slice(0, 4);
            const freeExample =
              freeEn?.entries?.[0]?.senses?.find((s) => s.examples?.length)?.examples?.[0];
            if (frMeanings.length > 0) {
              candidateEntries.push({
                frenchWord: frMeanings[0].replace(/\.$/, '').slice(0, 70),
                meanings: frMeanings,
                sources: sources.slice(0, 3),
                language: 'anglais',
                translation: enWiki.title,
                exampleSentence: freeExample || `${enWiki.title}.`,
                category: 'quotidien',
              });
            }
          } else if (defs.length > 0) {
            candidateEntries.push({
              frenchWord: defs[0].replace(/\.$/, '').slice(0, 70),
              meanings: defs,
              sources: sources.slice(0, 3),
              language: dictLang,
              translation: enWiki.title,
              exampleSentence: `${enWiki.title} (${defs[0].replace(/\.$/, '').slice(0, 60)})`,
              category: 'quotidien',
            });
          }
        }
      }
    }

    // 4. Pivot via English FreeDictionaryAPI when searching a French word to enrich DRC languages
    const englishTargets = frenchToTargetTranslations.get('anglais') ?? [];
    if (frenchDefinitions.length > 0 && englishTargets.length > 0) {
      const pivotEn = await fetchFreeDict('en', englishTargets[0]);
      if (pivotEn?.entries?.length) {
        for (const entry of pivotEn.entries) {
          for (const sense of entry.senses ?? []) {
            for (const tr of sense.translations ?? []) {
              const trCode = tr.language?.code?.toLowerCase();
              const trWord = tr.word?.trim();
              if (!trCode || !trWord) continue;
              const mapped = WIKT_CODE_TO_DICT_LANG[trCode];
              if (mapped && mapped !== 'anglais') {
                const arr = frenchToTargetTranslations.get(mapped) ?? [];
                if (!arr.includes(trWord)) arr.push(trWord);
                frenchToTargetTranslations.set(mapped, arr);
              }
            }
          }
        }
      }
    }

    // 5. Build entries for French headword -> target translations
    if (frenchDefinitions.length > 0 || (freeFr?.entries?.length ?? 0) > 0) {
      if (frenchDefinitions.length === 0 && freeFr?.entries) {
        for (const entry of freeFr.entries) {
          for (const sense of entry.senses ?? []) {
            if (sense.definition && !frenchDefinitions.includes(sense.definition)) {
              frenchDefinitions.push(sense.definition);
              if (frenchDefinitions.length >= 4) break;
            }
          }
        }
      }

      const meaningsList = frenchDefinitions.slice(0, 4);
      const cleanFrenchHead = frWiki?.title || clean;
      const targetLangs = Array.from(frenchToTargetTranslations.keys());

      // Prioriser la langue sélectionnée, puis les langues de la RDC, puis anglais
      targetLangs.sort((a, b) => {
        if (a === preferredLanguage) return -1;
        if (b === preferredLanguage) return 1;
        if (a === 'anglais' && b !== 'anglais') return 1;
        if (b === 'anglais' && a !== 'anglais') return -1;
        return 0;
      });

      for (const lang of targetLangs) {
        if (candidateEntries.some((c) => c.language === lang)) continue;
        const words = frenchToTargetTranslations.get(lang) ?? [];
        if (words.length === 0) continue;
        const primaryTr = words[0];
        const variants = words.slice(1, 3);
        const enrichedMeanings = [
          ...meaningsList,
          ...(variants.length > 0 ? [`Variante(s) : ${variants.join(', ')}`] : []),
        ].slice(0, 4);

        candidateEntries.push({
          frenchWord: cleanFrenchHead,
          meanings:
            enrichedMeanings.length > 0 ? enrichedMeanings : [cleanFrenchHead],
          sources: sources.slice(0, 3),
          language: lang,
          translation: primaryTr,
          exampleSentence: `${primaryTr} — ${cleanFrenchHead}`,
          category: 'quotidien',
        });
      }
    }

    // Ordonner : langue choisie en tête, puis fiches avec le plus de significations
    const deduped = candidateEntries
      .filter(
        (item, idx, arr) =>
          arr.findIndex(
            (other) =>
              other.language === item.language &&
              other.translation.toLowerCase() === item.translation.toLowerCase()
          ) === idx
      )
      .sort((a, b) => {
        if (preferredLanguage !== 'all') {
          if (a.language === preferredLanguage && b.language !== preferredLanguage) return -1;
          if (b.language === preferredLanguage && a.language !== preferredLanguage) return 1;
        }
        if (a.language === 'anglais' && b.language !== 'anglais') return 1;
        if (b.language === 'anglais' && a.language !== 'anglais') return -1;
        return b.meanings.length - a.meanings.length;
      })
      .slice(0, 3);

    return {
      found: deduped.length > 0,
      entries: deduped,
      sources: sources.slice(0, 4),
    };
  }

  app.post('/api/dictionary/lookup', async (req, res) => {
    const rl = checkRateLimit('dict-lookup', getClientIp(req), 30, 60 * 1000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Trop de recherches. Patientez ${rl.retryAfterSec} secondes.`,
      });
      return;
    }

    const rawQuery = sanitizeSingleLineInput(
      typeof req.body?.query === 'string' ? req.body.query : '',
      80
    );
    const preferredLanguage = sanitizeSingleLineInput(
      typeof req.body?.preferredLanguage === 'string'
        ? req.body.preferredLanguage
        : 'all',
      32
    );

    if (rawQuery.length < 2 || rawQuery.length > 80) {
      res.status(400).json({ error: 'Entrez un mot d’au moins 2 caractères.' });
      return;
    }

    const cacheKey = `v2::${preferredLanguage.toLowerCase()}::${rawQuery.toLowerCase()}`;
    const cachedLookup = lookupCache.get(cacheKey) ?? (await getDiskLookupCache(cacheKey));
    if (cachedLookup) {
      setLookupCache(cacheKey, cachedLookup);
      res.json(cachedLookup);
      return;
    }

    try {
      const ai = getGeminiClient();
      if (!ai || Date.now() < lookupQuotaCooldownUntil) {
        const openResult = await lookupFromOpenDictionaries(rawQuery, preferredLanguage);
        if (openResult.found) {
          setLookupCache(cacheKey, openResult);
          void setDiskLookupCache(cacheKey, openResult);
          res.json(openResult);
          return;
        }
        if (!ai) {
          res.json({ found: false, entries: [], sources: openResult.sources });
          return;
        }
        res.status(429).json({
          error:
            'Aucune source ouverte n’a trouvé ce mot et le service en ligne est momentanément saturé. Réessayez dans une minute ou ajoutez le mot manuellement.',
        });
        return;
      }

      const langConstraint =
        preferredLanguage !== 'all' && VALID_DICT_LANGUAGES.has(preferredLanguage)
          ? `Si le mot est en français, traduis-le prioritairement en '${preferredLanguage}'. S'il appartient déjà à une autre des langues cibles de la RDC, identifie correctement sa vraie langue.`
          : `Si le mot est en français, propose 1 à 3 fiches dans les langues les plus pertinentes des 26 provinces de la RDC (ou anglais). S'il est en anglais, en langue locale ou est un nom traditionnel, identifie précisément sa langue et donne ses vraies significations en français.`;

      const lookupSystemInstruction =
        'Tu es un lexicographe et chercheur linguistique rigoureux pour le français, l’anglais et toutes les langues des 26 provinces de la RDC et des Grands Lacs (swahili, kinyarwanda, mashi, kihavu, kibembe, kivira, kifuliiru, kinande, kitembo, kirega, kihunde, kinyanga, kinyindu, lingala, kikongo, tshiluba, kibemba, kiluba, kitetela, kisongye, tshokwe, kilunda, kitabwa, lomongo, kiyaka, kipende, kiteke, lokele, mangbetu, lugbara, lendu, pazande, alur, ngbandi, ngbaka). ' +
        'Pour CHAQUE mot ou nom recherché, appuie-toi sur les sources linguistiques disponibles (recherche Web et extraits de dictionnaires) et sur une analyse morphologique exacte de la langue cible. ' +
        'Fournis AU MOINS 3 vraies significations, sens lexicaux, décompositions morphologiques réelles ou emplois attestés dans `meanings` (tableau de 3 à 5 phrases courtes et précises en français), SANS omission importante et SANS inventer de fausses définitions ni confondre les racines. ' +
        'Repères morphologiques exacts pour les noms en kinyarwanda et en mashi (shi, Sud-Kivu) : en kinyarwanda : -shuti / inshuti = ami(e) (ex. Niyonshuti = « C’est lui/elle le véritable ami » / « Dieu est mon ami »), I- / Imana = Dieu, niyo = c’est lui/elle, -kunda = aimer, -rinda = garder/protéger/attendre, -himbaza = louer/glorifier, -hirwa = être chanceux/béni, -kuza = faire grandir/élever/exalter, -tuzi = nous connaît, neza = bien/en paix ; en mashi (shi) : iragi = chance, grâce, bénédiction, héritage/legs (Munyiragi), -sim- = aimer/chérir (Musimwa), -inja / bwinja = bon/beau (Kinja), mwami = roi/chef (Cirimwami = pays bien gouverné), -guma = un/unité (Cinyabuguma), mulume + kuderha = homme dont on parle (Mulemeoderhwa / Mulumeoderhwa), kuruza = repousser/vaincre (Ciruza), akaya = hameau/foyer (Nyamukaya), akadondo = petite colline (Kadondo), Sha- = père/chef de (Shamamba). Ne confonds jamais ces langues ni leurs racines entre elles. ' +
        'Réponds UNIQUEMENT par un objet JSON valide (sans texte autour) de la forme : ' +
        '{"found":true,"entries":[{"frenchWord":"résumé court en français","meanings":["signification 1","signification 2","signification 3"],"language":"kibembe","translation":"mot dans la langue cible","exampleSentence":"courte phrase d’exemple naturelle dans la langue cible","category":"quotidien"}]}. ' +
        'Valeurs autorisées pour language : swahili, kinyarwanda, mashi, kihavu, kibembe, kivira, kifuliiru, kinande, kitembo, kirega, kihunde, kinyanga, kinyindu, lingala, kikongo, tshiluba, kibemba, kiluba, kitetela, kisongye, tshokwe, kilunda, kitabwa, lomongo, kiyaka, kipende, kiteke, lokele, mangbetu, lugbara, lendu, pazande, alur, ngbandi, ngbaka, anglais. ' +
        'Valeurs autorisées pour category : salutations, sante, marche, famille, quotidien. ' +
        'Ne renvoie {"found":false,"entries":[]} que si la saisie est du charabia sans aucun sens.';

      const extractSources = (
        chunks: unknown
      ): Array<{ title: string; uri: string }> => {
        if (!Array.isArray(chunks)) return [];
        const seen = new Set<string>();
        const out: Array<{ title: string; uri: string }> = [];
        for (const chunk of chunks) {
          const web = (chunk as { web?: { uri?: string; title?: string } })?.web;
          const uri = web?.uri?.trim();
          const title = web?.title?.trim() || uri;
          if (uri && title && !seen.has(uri)) {
            seen.add(uri);
            out.push({ title, uri });
            if (out.length >= 4) break;
          }
        }
        return out;
      };

      const fetchWiktionaryReferences = async (
        term: string
      ): Promise<{ notes: string; sources: Array<{ title: string; uri: string }> }> => {
        const clean = term.trim();
        const lower = clean.toLowerCase();
        const hosts = [
          { host: 'fr.wiktionary.org', label: 'Wiktionnaire (FR)' },
          { host: 'en.wiktionary.org', label: 'Wiktionary (EN)' },
        ];
        const targetLangHeaderRegex =
          /^==\s*(Swahili|Kiswahili|Kinyarwanda|Rwanda|Lingala|Kikongo|Tshiluba|Mashi|Kihavu|Kibembe|Ebembe|Bembe|Kivira|Kifuliiru|Kinande|Kitembo|Kirega|Kilega|Kihunde|Kinyanga|Kinyindu|Kibemba|Bemba|Kiluba|Kitetela|Otetela|Kisongye|Tshokwe|Cokwe|Kilunda|Uruund|Kitabwa|Kipende|Kiteke|Lokele|Mangbetu|Lugbara|Lendu|Lomongo|Kiyaka|Pazande|Zande|Alur|Ngbandi|Ngbaka|Français|French|Anglais|English)\s*==/i;

        const results = await Promise.allSettled(
          hosts.map(async ({ host, label }) => {
            const titleCandidates = clean === lower ? [lower] : [lower, clean];
            for (const titleCandidate of titleCandidates) {
              const url = `https://${host}/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&titles=${encodeURIComponent(titleCandidate)}&format=json`;
              const resp = await fetch(url, {
                headers: { 'User-Agent': 'ElikiaEcoleDictionary/1.0' },
                signal: AbortSignal.timeout(2500),
              });
              if (!resp.ok) continue;
              const json = (await resp.json()) as {
                query?: {
                  pages?: Record<
                    string,
                    { title?: string; extract?: string; missing?: string }
                  >;
                };
              };
              const pages = json.query?.pages ? Object.values(json.query.pages) : [];
              const page = pages[0];
              if (!page || page.missing !== undefined || !page.extract?.trim()) continue;

              const sections = (`\n${page.extract}`)
                .split(/\n(?===\s*[^=])/)
                .map((s) => s.trim())
                .filter((s) => targetLangHeaderRegex.test(s))
                .map((s) => s.slice(0, 500));

              if (sections.length === 0) continue;

              return {
                label,
                uri: `https://${host}/wiki/${encodeURIComponent(page.title || titleCandidate)}`,
                extract: sections.join('\n\n').slice(0, 1000),
              };
            }
            return null;
          })
        );
        const found = results
          .filter(
            (
              r
            ): r is PromiseFulfilledResult<{
              label: string;
              uri: string;
              extract: string;
            } | null> => r.status === 'fulfilled'
          )
          .map((r) => r.value)
          .filter(
            (v): v is { label: string; uri: string; extract: string } => v !== null
          );

        return {
          notes: found.map((f) => `[${f.label}]\n${f.extract}`).join('\n\n'),
          sources: found.map((f) => ({
            title: `${f.label} — ${clean}`,
            uri: f.uri,
          })),
        };
      };

      type RawLookupResponse = {
        found?: boolean;
        entries?: Array<{
          frenchWord?: string;
          meanings?: string[];
          language?: string;
          translation?: string;
          exampleSentence?: string;
          category?: string;
        }>;
      };

      const withTimeout = async <T>(
        promise: Promise<T>,
        ms: number,
        label: string
      ): Promise<T> => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          return await Promise.race([
            promise,
            new Promise<never>((_resolve, reject) => {
              timer = setTimeout(() => reject(new Error(`${label} timeout (${ms}ms)`)), ms);
            }),
          ]);
        } finally {
          if (timer) clearTimeout(timer);
        }
      };

      const wiktRef = await fetchWiktionaryReferences(rawQuery);
      const wiktContext = wiktRef.notes
        ? `\n\nExtraits de dictionnaires consultés :\n${wiktRef.notes}`
        : '';

      const userPrompt = `Mot, expression ou nom recherché : "${rawQuery}". ${langConstraint} Consulte les données réelles de la langue et donne au moins 3 vraies significations vérifiées dans "meanings", sans omission ni invention.${wiktContext}`;

      const isQuotaErr = (err: unknown): boolean => {
        const msg = err instanceof Error ? err.message : String(err);
        return msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED');
      };

      let response;
      const t0 = Date.now();
      try {
        response = await withTimeout(
          ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: userPrompt,
            config: {
              abortSignal: AbortSignal.timeout(15000),
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              systemInstruction: lookupSystemInstruction,
              tools: [{ googleSearch: {} }],
            },
          }),
          15500,
          'primary googleSearch'
        );
      } catch (primaryErr) {
        console.warn(
          `[/api/dictionary/lookup primary googleSearch fallback after ${Date.now() - t0}ms]:`,
          primaryErr instanceof Error ? primaryErr.message : String(primaryErr)
        );

        if (!isQuotaErr(primaryErr)) {
          const t1 = Date.now();
          try {
            response = await withTimeout(
              ai.models.generateContent({
                model: 'gemini-4-hydrogen',
                contents: userPrompt,
                config: {
                  abortSignal: AbortSignal.timeout(12000),
                  thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                  systemInstruction: lookupSystemInstruction,
                  responseMimeType: 'application/json',
                },
              }),
              12500,
              'secondary gemini-4-hydrogen'
            );
          } catch (secondaryErr) {
            console.warn(
              `[/api/dictionary/lookup secondary fallback after ${Date.now() - t1}ms]:`,
              secondaryErr instanceof Error ? secondaryErr.message : String(secondaryErr)
            );
          }
        }

        if (!response) {
          const t2 = Date.now();
          response = await withTimeout(
            ai.models.generateContent({
              model: 'gemini-3.1-flash-lite',
              contents: userPrompt,
              config: {
                abortSignal: AbortSignal.timeout(12000),
                systemInstruction: lookupSystemInstruction,
                responseMimeType: 'application/json',
              },
            }),
            12500,
            'tertiary gemini-3.1-flash-lite'
          );
          console.log(`[/api/dictionary/lookup tertiary succeeded in ${Date.now() - t2}ms]`);
        }
      }

      const searchSources = extractSources(
        response.candidates?.[0]?.groundingMetadata?.groundingChunks
      );
      const consultedSources = [...searchSources, ...wiktRef.sources]
        .filter((src, idx, arr) => arr.findIndex((s) => s.uri === src.uri) === idx)
        .slice(0, 4);

      let parsed: RawLookupResponse = { found: false, entries: [] };
      const rawJsonText = extractJsonObject(response.text ?? '');
      if (rawJsonText) {
        try {
          parsed = JSON.parse(rawJsonText) as RawLookupResponse;
        } catch {
          try {
            const structuredFallback = await withTimeout(
              ai.models.generateContent({
                model: 'gemini-3.1-flash-lite',
                contents: `Convertis uniquement ces données linguistiques en JSON valide sans rien ajouter ni omettre :\n\n${response.text ?? ''}`,
                config: {
                  abortSignal: AbortSignal.timeout(10000),
                  systemInstruction: lookupSystemInstruction,
                  responseMimeType: 'application/json',
                },
              }),
              10500,
              'parse fallback'
            );
            parsed = JSON.parse(
              extractJsonObject(structuredFallback.text ?? '{"found":false,"entries":[]}')
            ) as RawLookupResponse;
          } catch (parseErr) {
            console.error(
              '[/api/dictionary/lookup parse fallback error]:',
              parseErr instanceof Error ? parseErr.message : String(parseErr)
            );
          }
        }
      }

      const LANGUAGE_ALIASES: Record<string, string> = {
        english: 'anglais',
        en: 'anglais',
        'en-us': 'anglais',
        'en-gb': 'anglais',
        kiswahili: 'swahili',
        kingwana: 'swahili',
        ikinyarwanda: 'kinyarwanda',
        kinyamulenge: 'kinyarwanda',
        kirundi: 'kinyarwanda',
        amashi: 'mashi',
        shi: 'mashi',
        havu: 'kihavu',
        ciluba: 'tshiluba',
        kanyok: 'tshiluba',
        ebembe: 'kibembe',
        bembe: 'kibembe',
        ivira: 'kivira',
        vira: 'kivira',
        fuliiru: 'kifuliiru',
        fulero: 'kifuliiru',
        kifulero: 'kifuliiru',
        kinandi: 'kinande',
        nande: 'kinande',
        orundande: 'kinande',
        tembo: 'kitembo',
        kilega: 'kirega',
        lega: 'kirega',
        rega: 'kirega',
        kibangubangu: 'kirega',
        hunde: 'kihunde',
        nyanga: 'kinyanga',
        nyindu: 'kinyindu',
        icibemba: 'kibemba',
        chibemba: 'kibemba',
        bemba: 'kibemba',
        kisanga: 'kibemba',
        kikaonde: 'kibemba',
        kilamba: 'kibemba',
        kiyeke: 'kibemba',
        'kiluba kya katanga': 'kiluba',
        luba: 'kiluba',
        kihemba: 'kiluba',
        otetela: 'kitetela',
        tetela: 'kitetela',
        kikusu: 'kitetela',
        lusonge: 'kisongye',
        songye: 'kisongye',
        cokwe: 'tshokwe',
        kiokwe: 'tshokwe',
        chokwe: 'tshokwe',
        uruund: 'kilunda',
        ruund: 'kilunda',
        cilunda: 'kilunda',
        lunda: 'kilunda',
        tabwa: 'kitabwa',
        pende: 'kipende',
        kisuku: 'kiyaka',
        kimbala: 'kipende',
        kiyanzi: 'kipende',
        kimbunda: 'kipende',
        kikuba: 'tshiluba',
        bushoong: 'tshiluba',
        teke: 'kiteke',
        iteo: 'kiteke',
        kihumbu: 'kiteke',
        kisakata: 'kiteke',
        kiboma: 'kiteke',
        mongo: 'lomongo',
        lontomba: 'lomongo',
        ekonda: 'lomongo',
        kibobangi: 'lingala',
        lingombe: 'lingala',
        limbudza: 'lingala',
        kituba: 'kikongo',
        kiyombe: 'kikongo',
        kimanyanga: 'kikongo',
        kintandu: 'kikongo',
        kisolongo: 'kikongo',
        kiwoyo: 'kikongo',
        yaka: 'kiyaka',
        kele: 'lokele',
        kigenya: 'lokele',
        kikumu: 'lokele',
        kibali: 'lokele',
        kibabua: 'lokele',
        kibudu: 'lokele',
        kibira: 'lokele',
        kihema: 'kinyarwanda',
        nemangbetu: 'mangbetu',
        mamvu: 'mangbetu',
        lugbarati: 'lugbara',
        kakwa: 'lugbara',
        bbadha: 'lendu',
        zande: 'pazande',
        azande: 'pazande',
        'dho alur': 'alur',
        mbandja: 'ngbandi',
        sango: 'ngbandi',
        'ngbaka minangende': 'ngbaka',
      };

      const normalizeLanguageKey = (raw?: string): string | null => {
        const lower = raw?.trim().toLowerCase() ?? '';
        const mapped = LANGUAGE_ALIASES[lower] ?? lower;
        return VALID_DICT_LANGUAGES.has(mapped) ? mapped : null;
      };

      const sanitized = (parsed.entries ?? [])
        .map((item) => {
          const lang = normalizeLanguageKey(item.language);
          if (
            !lang ||
            !item.frenchWord?.trim() ||
            !item.translation?.trim() ||
            !item.exampleSentence?.trim()
          ) {
            return null;
          }
          const cleanMeanings = (item.meanings ?? [])
            .map((m) => m.trim())
            .filter(Boolean);
          const fallbackMeanings =
            cleanMeanings.length > 0
              ? cleanMeanings
              : item.frenchWord
                  .split(/\s*\/\s*|\s*;\s*/)
                  .map((m) => m.trim())
                  .filter(Boolean);

          return {
            frenchWord: item.frenchWord.trim(),
            meanings:
              fallbackMeanings.length > 0
                ? fallbackMeanings
                : [item.frenchWord.trim()],
            sources: consultedSources,
            language: lang,
            translation: item.translation.trim(),
            exampleSentence: item.exampleSentence.trim(),
            category:
              item.category && VALID_DICT_CATEGORIES.has(item.category.toLowerCase())
                ? item.category.toLowerCase()
                : 'quotidien',
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null)
        .slice(0, 3);

      let payload = {
        found: Boolean(parsed.found && sanitized.length > 0),
        entries: sanitized,
        sources: consultedSources,
      };
      if (!payload.found) {
        const openResult = await lookupFromOpenDictionaries(rawQuery, preferredLanguage);
        if (openResult.found) {
          payload = openResult;
        }
      }
      if (payload.found) {
        setLookupCache(cacheKey, payload);
        void setDiskLookupCache(cacheKey, payload);
      }
      res.json(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erreur lors de la recherche du mot.';
      console.error('[/api/dictionary/lookup error]:', message);

      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        lookupQuotaCooldownUntil = Date.now() + 60_000;
      }

      try {
        const openResult = await lookupFromOpenDictionaries(rawQuery, preferredLanguage);
        if (openResult.found) {
          setLookupCache(cacheKey, openResult);
          void setDiskLookupCache(cacheKey, openResult);
          res.json(openResult);
          return;
        }
      } catch (openErr) {
        console.warn(
          '[/api/dictionary/lookup open dictionary fallback error]:',
          openErr instanceof Error ? openErr.message : String(openErr)
        );
      }

      if (
        message.includes('429') ||
        message.includes('RESOURCE_EXHAUSTED') ||
        message.includes('503') ||
        message.includes('UNAVAILABLE')
      ) {
        res.status(429).json({
          error:
            'Le service de consultation en ligne est temporairement très sollicité. Patientez quelques secondes puis réessayez, ou ajoutez le mot manuellement.',
        });
        return;
      }
      res.status(502).json({
        error:
          'Impossible de consulter les données de la langue pour le moment. Réessayez dans un instant.',
      });
    }
  });

  const VALID_VERB_LANGUAGES = new Set([
    'fr',
    'en',
    'swahili',
    'lingala',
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
  const LOCAL_LANG_LABELS: Record<string, string> = {
    swahili: 'kiswahili (swahili)',
    lingala: 'lingala',
    kinyarwanda: 'kinyarwanda',
    mashi: 'mashi (bushi, Sud-Kivu)',
    kihavu: 'kihavu (Idjwi / Kalehe, Sud-Kivu)',
    kibembe: 'kibembe / ebembe (Fizi, Baraka, Mwenga, Sud-Kivu & Tanganyika)',
    kivira: 'kivira (Uvira, Plaine de la Ruzizi, Sud-Kivu)',
    kifuliiru: 'kifuliiru (Uvira, Lemera, Sud-Kivu)',
    kinande: 'kinande / orundande (Beni, Butembo, Lubero, Nord-Kivu)',
    kitembo: 'kitembo (Bunyakiri, Kalehe, Walikale)',
    kirega: 'kirega / kilega (Shabunda, Pangi, Maniema & Mwenga)',
    kihunde: 'kihunde (Masisi & Rutshuru, Nord-Kivu)',
    kinyanga: 'kinyanga (Walikale, Nord-Kivu)',
    kinyindu: 'kinyindu (Mwenga, Sud-Kivu)',
    kikongo: 'kikongo (kituba / kikongo véhiculaire)',
    tshiluba: 'tshiluba (ciluba, Grand Kasaï)',
    kibemba: 'kibemba / icibemba (Haut-Katanga, Lualaba, Tanganyika)',
    kiluba: 'kiluba kya Katanga (Haut-Lomami / Kamina, Tanganyika)',
    kitetela: 'kitetela / otetela (Sankuru : Lodja, Lusambo)',
    kisongye: 'kisongye / lusonge (Lomami : Kabinda, Lubao)',
    tshokwe: 'tshokwe / cokwe (Lualaba, Kasaï, Dilolo)',
    kilunda: 'kilunda / uruund (Lualaba : Kapanga, Sandoa)',
    kitabwa: 'kitabwa (Tanganyika : Moba, Kalemie)',
    lomongo: 'lomongo (Équateur, Tshuapa, Mongala, Mai-Ndombe)',
    kiyaka: 'kiyaka (Kwango : Kenge, Popokabaka)',
    kipende: 'kipende (Kwilu : Gungu & Kasaï : Tshikapa)',
    kiteke: 'kiteke / kihumbu (Kinshasa Maluku, Mai-Ndombe)',
    lokele: 'lokele (Tshopo : Isangi, Kisangani)',
    mangbetu: 'mangbetu (Haut-Uélé : Isiro, Rungu)',
    lugbara: 'lugbara (Ituri : Aru)',
    lendu: 'lendu / bbadha (Ituri : Djugu)',
    pazande: 'pazande (Haut-Uélé & Bas-Uélé : Isiro, Dungu, Buta)',
    alur: 'alur / dho alur (Ituri : Mahagi, Aru, Djugu)',
    ngbandi: 'ngbandi (Nord-Ubangi & Sud-Ubangi : Gbadolite, Gemena)',
    ngbaka: 'ngbaka (Sud-Ubangi : Gemena, Kungu)',
  };

  const verbCache = new Map<string, unknown>();
  app.post('/api/verbs/conjugate', async (req, res) => {
    try {
      const rl = checkRateLimit('verb-conjugate', getClientIp(req), 25, 60 * 1000);
      if (!rl.allowed) {
        res.status(429).json({
          error: `Trop de demandes de conjugaison. Patientez ${rl.retryAfterSec} secondes.`,
        });
        return;
      }

      const rawVerb = sanitizeSingleLineInput(
        typeof req.body?.verb === 'string' ? req.body.verb : '',
        48
      );
      const rawLanguage =
        typeof req.body?.language === 'string' ? req.body.language.trim().toLowerCase() : 'fr';
      const language = VALID_VERB_LANGUAGES.has(rawLanguage) ? rawLanguage : 'fr';

      if (rawVerb.length < 2 || rawVerb.length > 48) {
        res.status(400).json({ error: 'Entrez un verbe à l’infinitif valide.' });
        return;
      }

      const cacheKey = `${language}::${rawVerb.toLowerCase()}`;
      const cached = verbCache.get(cacheKey);
      if (cached) {
        res.json(cached);
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Service de conjugaison en ligne non configuré.',
        });
        return;
      }

      const withTimeout = async <T>(
        promise: Promise<T>,
        ms: number,
        label: string
      ): Promise<T> => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          return await Promise.race([
            promise,
            new Promise<never>((_resolve, reject) => {
              timer = setTimeout(() => reject(new Error(`${label} timeout (${ms}ms)`)), ms);
            }),
          ]);
        } finally {
          if (timer) clearTimeout(timer);
        }
      };

      const isLocalLanguage = language !== 'fr' && language !== 'en';
      const localLangLabel = LOCAL_LANG_LABELS[language] ?? language;

      const verbSystemInstruction =
        language === 'fr'
          ? 'Tu es un grammairien et professeur de français rigoureux. Tu conjugues exactement le verbe demandé à l’infinitif dans TOUS les 7 modes (indicatif, subjonctif, conditionnel, imperatif, infinitif, participe, gerondif) et TOUS leurs temps (Indicatif : Présent, Passé composé, Imparfait, Plus-que-parfait, Passé simple, Passé antérieur, Futur simple, Futur antérieur ; Subjonctif : Présent, Passé, Imparfait, Plus-que-parfait ; Conditionnel : Présent, Passé 1re forme, Passé 2e forme ; Impératif : Présent, Passé ; Infinitif : Présent, Passé ; Participe : Présent, Passé ; Gérondif : Présent, Passé). ' +
            'Réponds UNIQUEMENT en JSON valide de la forme : ' +
            '{"found":true,"infinitive":"...","groupLabel":"1er groupe|2e groupe|3e groupe","auxiliary":"avoir|être","isPronominal":false,"isImpersonal":false,"translationEn":"...","notes":["..."],"moods":[{"id":"indicatif","name":"Indicatif","description":"...","tenses":[{"id":"ind-present","name":"Présent","category":"simple","usageRule":"...","example":"...","forms":[{"pronoun":"je","form":"...","fullText":"..."}]}]}]}. ' +
            'Si la saisie n’est pas un verbe français existant, renvoie {"found":false}.'
          : language === 'en'
          ? 'You are an authoritative English & French grammar teacher. Conjugate the requested English verb across ALL 5 moods (indicative [12 tenses], conditional [4 tenses], subjunctive [2 tenses], imperative [2 forms], non_finite [4 forms]) with explanations in French. ' +
            'Reply ONLY with valid JSON: {"found":true,"infinitive":"to ...","groupLabel":"English regular verb|English irregular verb","translationFr":"...","notes":["..."],"moods":[{"id":"indicative","name":"Indicative","description":"...","tenses":[{"id":"en-pres-simple","name":"Simple Present","category":"simple","usageRule":"...","example":"...","forms":[{"pronoun":"I","form":"...","fullText":"..."}]}]}]}. ' +
            'If input is not a valid English verb, return {"found":false}.'
          : `Tu es un linguiste bantou spécialiste du ${localLangLabel}. On te demande de conjuguer un verbe (saisi en ${localLangLabel} ou en français à traduire d’abord en ${localLangLabel}) dans TOUS ses modes et TOUS ses temps authentiques : ` +
            `1) "indicatif" (présent actuel, présent habituel, passé récent/accompli, passé lointain/simple, futur, et formes négatives présent/passé/futur), ` +
            `2) "subjonctif" (affirmatif et négatif), ` +
            `3) "conditionnel" (présent et passé si applicable), ` +
            `4) "imperatif" (singulier et pluriel, affirmatif et négatif), ` +
            `5) "infinitif" (infinitif affirmatif, négatif et gérondif/forme circonstancielle). ` +
            `Toutes les personnes (1sg, 2sg, 3sg, 1pl, 2pl, 3pl) doivent figurer pour chaque temps personnel avec le pronom local entre parenthèses en français. Consulte les vraies données morphologiques du ${localLangLabel} sans rien inventer. ` +
            `Réponds UNIQUEMENT en JSON valide (sans texte autour) : {"found":true,"infinitive":"...","groupLabel":"${localLangLabel} · Verbe","translationFr":"...","notes":["..."],"moods":[{"id":"indicatif","name":"Indicatif","description":"...","tenses":[{"id":"t1","name":"...","category":"simple","usageRule":"...","example":"...","forms":[{"pronoun":"...","form":"...","fullText":"..."}]}]}]}. Si la saisie n’a aucun sens, renvoie {"found":false}.`;

      const prompt = isLocalLanguage
        ? `Langue cible : ${localLangLabel}. Verbe demandé (en langue locale ou en français) : "${rawVerb}". Donne l’infinitif exact en ${localLangLabel}, sa traduction en français, les règles morphologiques et la conjugaison complète dans tous les modes et tous les temps.`
        : `Verbe demandé : "${rawVerb}" (langue : ${language === 'fr' ? 'français' : 'anglais'}). Donne la conjugaison complète et exacte dans tous les modes et tous les temps.`;

      let response;
      try {
        response = await withTimeout(
          ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: prompt,
            config: {
              abortSignal: AbortSignal.timeout(16000),
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
              systemInstruction: verbSystemInstruction,
              ...(isLocalLanguage
                ? { tools: [{ googleSearch: {} }] }
                : { responseMimeType: 'application/json' }),
            },
          }),
          16500,
          'verb primary'
        );
      } catch {
        try {
          response = await withTimeout(
            ai.models.generateContent({
              model: 'gemini-4-hydrogen',
              contents: prompt,
              config: {
                abortSignal: AbortSignal.timeout(13000),
                thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
                systemInstruction: verbSystemInstruction,
                responseMimeType: 'application/json',
              },
            }),
            13500,
            'verb secondary'
          );
        } catch {
          response = await withTimeout(
            ai.models.generateContent({
              model: 'gemini-3.1-flash-lite',
              contents: prompt,
              config: {
                abortSignal: AbortSignal.timeout(12000),
                systemInstruction: verbSystemInstruction,
                responseMimeType: 'application/json',
              },
            }),
            12500,
            'verb fallback'
          );
        }
      }

      type RawVerbResponse = {
        found?: boolean;
        infinitive?: string;
        groupLabel?: string;
        auxiliary?: 'avoir' | 'être';
        isPronominal?: boolean;
        isImpersonal?: boolean;
        translationEn?: string;
        translationFr?: string;
        notes?: string[];
        moods?: Array<{
          id?: string;
          name?: string;
          description?: string;
          tenses?: Array<{
            id?: string;
            name?: string;
            category?: 'simple' | 'compose';
            usageRule?: string;
            example?: string;
            forms?: Array<{ pronoun?: string; form?: string; fullText?: string }>;
          }>;
        }>;
      };

      let parsed: RawVerbResponse = { found: false };
      const extracted = extractJsonObject(response.text ?? '{"found":false}');
      try {
        parsed = JSON.parse(extracted) as RawVerbResponse;
      } catch {
        const structuredFallback = await withTimeout(
          ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: `Convertis uniquement ces données de conjugaison en JSON valide sans rien ajouter :\n\n${response.text ?? ''}`,
            config: {
              abortSignal: AbortSignal.timeout(10000),
              systemInstruction: verbSystemInstruction,
              responseMimeType: 'application/json',
            },
          }),
          10500,
          'verb parse fallback'
        );
        parsed = JSON.parse(
          extractJsonObject(structuredFallback.text ?? '{"found":false}')
        ) as RawVerbResponse;
      }

      if (!parsed.found || !parsed.infinitive || !Array.isArray(parsed.moods) || parsed.moods.length === 0) {
        res.status(404).json({
          error: `Le verbe « ${rawVerb} » n’a pas été reconnu comme un verbe valide.`,
        });
        return;
      }

      const payload = {
        infinitive: parsed.infinitive.trim(),
        language,
        groupLabel:
          parsed.groupLabel ||
          (language === 'fr'
            ? 'Verbe français'
            : language === 'en'
            ? 'English verb'
            : `${localLangLabel} · Verbe`),
        auxiliary: parsed.auxiliary === 'être' ? 'être' : parsed.auxiliary === 'avoir' ? 'avoir' : undefined,
        isPronominal: Boolean(parsed.isPronominal),
        isImpersonal: Boolean(parsed.isImpersonal),
        translationEn: parsed.translationEn,
        translationFr: parsed.translationFr,
        notes: Array.isArray(parsed.notes) ? parsed.notes.filter(Boolean) : [],
        moods: parsed.moods
          .filter((m) => m.name && Array.isArray(m.tenses) && m.tenses.length > 0)
          .map((m, mi) => ({
            id: m.id || `mood-${mi}`,
            name: m.name || `Mode ${mi + 1}`,
            description: m.description || '',
            tenses: (m.tenses ?? []).map((t, ti) => ({
              id: t.id || `tense-${mi}-${ti}`,
              name: t.name || `Temps ${ti + 1}`,
              category: t.category === 'compose' ? 'compose' : 'simple',
              usageRule: t.usageRule || '',
              example: t.example || '',
              forms: (t.forms ?? []).map((f) => ({
                pronoun: f.pronoun || '',
                form: f.form || '',
                fullText: f.fullText || `${f.pronoun || ''} ${f.form || ''}`.trim(),
              })),
            })),
          })),
        source: 'online' as const,
      };

      if (verbCache.size >= 150) {
        const firstKey = verbCache.keys().next().value;
        if (firstKey) verbCache.delete(firstKey);
      }
      verbCache.set(cacheKey, payload);
      res.json(payload);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur conjugaison.';
      console.error('[/api/verbs/conjugate error]:', message);
      if (
        message.includes('429') ||
        message.includes('RESOURCE_EXHAUSTED') ||
        message.includes('503') ||
        message.includes('UNAVAILABLE')
      ) {
        res.status(429).json({
          error:
            'Le service en ligne est momentanément très sollicité. Patientez quelques secondes ou choisissez un verbe du répertoire local.',
        });
        return;
      }
      res.status(502).json({
        error: 'Impossible de conjuguer ce verbe en ligne pour le moment.',
      });
    }
  });

  type LiveNewsItem = {
    id: string;
    sectionId: 'sante' | 'langue' | 'culture' | 'technologie';
    title: string;
    summary: string;
    sourceName: string;
    sourceUrl: string;
    publishedLabel: string;
    publishedAt: string;
    imageUrl?: string;
    videoEmbedUrl?: string;
    mediaType: 'image' | 'video';
    isLive: boolean;
  };
  type NewsCacheEntry = {
    updatedAt: number;
    dayKey: string;
    items: LiveNewsItem[];
  };

  const NEWS_DISK_CACHE_FILE = '/tmp/elikia-news-cache-v3/rdc-latest.json';
  const NEWS_CACHE_TTL_MS = 15 * 60 * 1000;
  let newsMemoryCache: NewsCacheEntry | null = null;
  let activeNewsRefreshPromise: Promise<NewsCacheEntry | null> | null = null;

  function normalizeHttpsMediaUrl(raw?: string | null): string | null {
    const safe = safeHttpUrl(raw);
    if (!safe) return null;
    return safe.replace(
      /^http:\/\/(images\.euronews\.com|fr\.africanews\.com|actualite\.cd|habarirdc\.net|i\d?\.ytimg\.com)/i,
      'https://$1'
    );
  }

  async function fetchAllowlistedOgImage(
    articleUrl: string,
    allowedHostSuffix: string
  ): Promise<string | null> {
    try {
      const parsed = new URL(articleUrl);
      if (
        parsed.protocol !== 'https:' ||
        !(
          parsed.hostname === allowedHostSuffix ||
          parsed.hostname.endsWith(`.${allowedHostSuffix}`)
        )
      ) {
        return null;
      }
      const resp = await fetch(articleUrl, {
        headers: {
          'User-Agent': 'ElikiaEcoleApp/1.0 (+https://elikia-ecole.local)',
        },
        signal: AbortSignal.timeout(3000),
      });
      if (!resp.ok) return null;
      const html = await resp.text();
      const match = html.match(
        /property=["']og:image["'][^>]+content=["']([^"']+)["']|content=["']([^"']+)["'][^>]+property=["']og:image["']/i
      );
      const rawOg = match?.[1] || match?.[2];
      return normalizeHttpsMediaUrl(rawOg);
    } catch {
      return null;
    }
  }

  function getKinshasaDayKey(ms = Date.now()): string {
    try {
      return new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Africa/Kinshasa',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date(ms));
    } catch {
      return new Date(ms).toISOString().slice(0, 10);
    }
  }

  function decodeHtmlEntities(input: string): string {
    return input
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
      .replace(/&#(\d+);/g, (_m, dec) => String.fromCodePoint(Number(dec)))
      .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => String.fromCodePoint(parseInt(hex, 16)))
      .replace(/&quot;/g, '"')
      .replace(/&apos;|&#039;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&');
  }

  function stripHtmlTags(input: string): string {
    return decodeHtmlEntities(input)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function classifyNewsSection(
    text: string,
    fallback: 'sante' | 'langue' | 'culture' | 'technologie'
  ): 'sante' | 'langue' | 'culture' | 'technologie' {
    const low = text.toLowerCase();
    if (
      /\b(santé|sante|paludisme|vaccin|épidémie|epidemie|choléra|mpox|ebola|médecin|hopital|hôpital|oms|nutrition|maladie|virus|soins|médical)\b/.test(
        low
      )
    ) {
      return 'sante';
    }
    if (
      /\b(ia|intelligence artificielle|numérique|numerique|technologie|internet|télécom|telecom|mobile|smartphone|science|sciences|climat|spatial|robot|énergie|solaire|recherche|planète)\b/.test(
        low
      )
    ) {
      return 'technologie';
    }
    if (
      /\b(langue|langues|livre|livres|lecture|école|ecole|éducation|education|universit\w*|élève|eleve|étudiant|alphabet|dictionnaire|francophonie|swahili|lingala|littérature)\b/.test(
        low
      )
    ) {
      return 'langue';
    }
    if (
      /\b(culture|musique|cinéma|cinema|patrimoine|art|festival|rumba|théâtre|exposition|histoire|monument|musée)\b/.test(
        low
      )
    ) {
      return 'culture';
    }
    return fallback;
  }

  function formatFrenchNewsDate(isoOrRfc: string): string {
    const ms = Date.parse(isoOrRfc);
    if (!Number.isFinite(ms)) return 'Actualité récente';
    try {
      const itemDay = getKinshasaDayKey(ms);
      const todayDay = getKinshasaDayKey(Date.now());
      const yesterdayDay = getKinshasaDayKey(Date.now() - 86400 * 1000);
      const shortDate = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Africa/Kinshasa',
        day: 'numeric',
        month: 'short',
      }).format(new Date(ms));

      if (itemDay === todayDay) {
        return `Aujourd’hui · ${shortDate}`;
      }
      if (itemDay === yesterdayDay) {
        return `Hier · ${shortDate}`;
      }
      return new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Africa/Kinshasa',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(ms));
    } catch {
      return 'Actualité récente';
    }
  }

  function isDrcRelevant(text: string): boolean {
    return /\b(rdc|rd[\s-]?congo|congo[\s-]?kinshasa|république démocratique du congo|congolais\w*|kinshasa|goma|bukavu|lubumbashi|kisangani|mbuji[\s-]?mayi|kananga|kolwezi|matadi|boma|bunia|beni|butembo|uvira|kalemie|kindu|kivu|sud[\s-]?kivu|nord[\s-]?kivu|ituri|katanga|kasa[ïi]|équateur|maniema|tshopo|bandundu|bas[\s-]?congo|kongo[\s-]?central|tshisekedi|fardc|m23|afc|monusco|kabila|kamerhe|fayulu|katumbi|mukwege)\b/i.test(
      text
    );
  }

  async function fetchLiveNewsItems() {
    type LiveFeedSource = {
      url: string;
      sourceName: string;
      defaultSection: 'sante' | 'langue' | 'culture' | 'technologie';
      kind: 'rss' | 'youtube';
      requireDrcMatch: boolean;
      ogHostSuffix?: string;
    };

    const feeds: LiveFeedSource[] = [
      {
        url: 'https://actualite.cd/rss.xml',
        sourceName: 'Actualite.cd · RDC',
        defaultSection: 'culture',
        kind: 'rss',
        requireDrcMatch: true,
        ogHostSuffix: 'actualite.cd',
      },
      {
        url: 'https://habarirdc.net/feed/',
        sourceName: 'Habari RDC',
        defaultSection: 'langue',
        kind: 'rss',
        requireDrcMatch: false,
        ogHostSuffix: 'habarirdc.net',
      },
      {
        url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCr97x1eZC2B78Dke6DHRGqg',
        sourceName: 'Actualite.cd · Vidéo RDC',
        defaultSection: 'culture',
        kind: 'youtube',
        requireDrcMatch: false,
      },
      {
        url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC-kOE_QUhdbGGlJB_CExIHw',
        sourceName: 'Top Congo FM · Vidéo RDC',
        defaultSection: 'culture',
        kind: 'youtube',
        requireDrcMatch: false,
      },
      {
        url: 'https://news.un.org/feed/subscribe/fr/news/region/africa/feed/rss.xml',
        sourceName: 'ONU Info · RDC',
        defaultSection: 'sante',
        kind: 'rss',
        requireDrcMatch: true,
      },
      {
        url: 'https://fr.africanews.com/feed/rss',
        sourceName: 'Africanews · RDC',
        defaultSection: 'sante',
        kind: 'rss',
        requireDrcMatch: true,
      },
      {
        url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UC25EuGAePOPvPrUA5cmu3dQ',
        sourceName: 'Africanews · Vidéo RDC',
        defaultSection: 'culture',
        kind: 'youtube',
        requireDrcMatch: true,
      },
      {
        url: 'https://www.youtube.com/feeds/videos.xml?channel_id=UCCCPCZNChQdGa9EkATeye4g',
        sourceName: 'France 24 · Vidéo RDC',
        defaultSection: 'culture',
        kind: 'youtube',
        requireDrcMatch: true,
      },
    ];

    const results = await Promise.allSettled(
      feeds.map(async (feed) => {
        const resp = await fetch(feed.url, {
          headers: {
            'User-Agent': 'ElikiaEcoleApp/1.0 (+https://elikia-ecole.local)',
          },
          signal: AbortSignal.timeout(4500),
        });
        if (!resp.ok) return [];
        const xml = await resp.text();

        const parsed: LiveNewsItem[] = [];

        if (feed.kind === 'youtube') {
          const entries = xml.match(/<entry>[\s\S]*?<\/entry>/gi) ?? [];
          for (const entry of entries.slice(0, 6)) {
            const videoId = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/i)?.[1]?.trim();
            const rawTitle = entry.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
            const title = stripHtmlTags(rawTitle);
            if (!videoId || !/^[A-Za-z0-9_-]{6,20}$/.test(videoId) || !title || title.length < 10) {
              continue;
            }

            const rawDesc =
              entry.match(/<media:description[^>]*>([\s\S]*?)<\/media:description>/i)?.[1] ?? '';
            const summaryClean = stripHtmlTags(rawDesc).slice(0, 220);

            if (feed.requireDrcMatch && !isDrcRelevant(`${title} ${summaryClean}`)) {
              continue;
            }

            const publishedRaw =
              entry.match(/<published>([^<]+)<\/published>/i)?.[1]?.trim() ??
              new Date().toISOString();
            const rawThumb =
              entry.match(/<media:thumbnail[^>]+url="([^"]+)"/i)?.[1]?.trim() ||
              `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
            const thumb =
              normalizeHttpsMediaUrl(rawThumb) ||
              `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
            const publishedMs = Date.parse(publishedRaw);
            const publishedIso = Number.isFinite(publishedMs)
              ? new Date(publishedMs).toISOString()
              : new Date().toISOString();

            const sectionId = classifyNewsSection(
              `${title} ${summaryClean}`,
              feed.defaultSection
            );

            parsed.push({
              id: `yt-${videoId}`,
              sectionId,
              title,
              summary:
                summaryClean.length >= 25
                  ? summaryClean
                  : `Reportage vidéo en RDC diffusé par ${feed.sourceName.replace(' · Vidéo RDC', '')}.`,
              sourceName: feed.sourceName,
              sourceUrl: `https://www.youtube.com/watch?v=${videoId}`,
              publishedLabel: formatFrenchNewsDate(publishedIso),
              publishedAt: publishedIso,
              imageUrl: thumb,
              videoEmbedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`,
              mediaType: 'video',
              isLive: true,
            });
          }
          return parsed;
        }

        const items = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
        const candidates: Array<{
          title: string;
          link: string;
          summary: string;
          pubRaw: string;
          inlineImg: string | null;
        }> = [];

        for (const item of items.slice(0, 10)) {
          const rawTitle = item.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '';
          const title = stripHtmlTags(rawTitle);
          const rawLink = stripHtmlTags(
            item.match(/<link[^>]*>([\s\S]*?)<\/link>/i)?.[1] ?? ''
          );
          const link = normalizeHttpsMediaUrl(rawLink);
          const rawDesc =
            item.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1] ?? '';
          const summary = stripHtmlTags(rawDesc).slice(0, 230);
          const pubRaw =
            item.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i)?.[1]?.trim() ?? '';

          if (!title || title.length < 12 || !link) continue;
          if (feed.requireDrcMatch && !isDrcRelevant(`${title} ${summary}`)) continue;

          const thumbAttr =
            item.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i)?.[1] ||
            item.match(/<media:content[^>]+url=["']([^"']+)["']/i)?.[1] ||
            item.match(/<enclosure[^>]+url=["']([^"']+)["']/i)?.[1] ||
            rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];

          const inlineImg = normalizeHttpsMediaUrl(thumbAttr);
          if (!inlineImg && !feed.ogHostSuffix) continue;

          candidates.push({ title, link, summary, pubRaw, inlineImg });
          if (candidates.length >= 4 && !inlineImg) break;
        }

        const resolvedImages = await Promise.all(
          candidates.map((c) =>
            c.inlineImg
              ? Promise.resolve(c.inlineImg)
              : feed.ogHostSuffix
              ? fetchAllowlistedOgImage(c.link, feed.ogHostSuffix)
              : Promise.resolve(null)
          )
        );

        candidates.forEach((c, idx) => {
          const imageUrl = resolvedImages[idx];
          if (!imageUrl) return;

          const publishedMs = Date.parse(c.pubRaw);
          const publishedIso = Number.isFinite(publishedMs)
            ? new Date(publishedMs).toISOString()
            : new Date().toISOString();

          const sectionId = classifyNewsSection(
            `${c.title} ${c.summary}`,
            feed.defaultSection
          );

          const hash = crypto.createHash('sha1').update(c.link).digest('hex').slice(0, 10);
          parsed.push({
            id: `rss-${hash}`,
            sectionId,
            title: c.title,
            summary: c.summary || c.title,
            sourceName: feed.sourceName,
            sourceUrl: c.link,
            publishedLabel: formatFrenchNewsDate(publishedIso),
            publishedAt: publishedIso,
            imageUrl,
            mediaType: 'image',
            isLive: true,
          });
        });

        return parsed;
      })
    );

    const allItems = results
      .filter(
        (r): r is PromiseFulfilledResult<LiveNewsItem[]> => r.status === 'fulfilled'
      )
      .flatMap((r) => r.value);

    // Dédupliquer et trier par fraîcheur (100% RDC)
    const seen = new Set<string>();
    const uniqueSorted = allItems
      .filter((item) => {
        const key = item.title.toLowerCase().slice(0, 48);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      })
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

    const videos = uniqueSorted.filter((i) => i.mediaType === 'video');
    const images = uniqueSorted.filter((i) => i.mediaType === 'image');

    const curated: LiveNewsItem[] = [];
    const pick = (arr: LiveNewsItem[]) => {
      const next = arr.find((x) => !curated.some((c) => c.id === x.id));
      if (next) curated.push(next);
    };

    // Page de garde (top 4) : alternance d'articles photo RDC et de reportages vidéo RDC récents
    pick(images);
    pick(videos);
    pick(images);
    pick(videos);

    for (const item of uniqueSorted) {
      if (curated.length >= 16) break;
      if (!curated.some((c) => c.id === item.id)) {
        curated.push(item);
      }
    }

    return curated;
  }

  async function refreshNewsCache(): Promise<NewsCacheEntry | null> {
    if (activeNewsRefreshPromise) {
      return activeNewsRefreshPromise;
    }

    activeNewsRefreshPromise = (async () => {
      try {
        const items = await fetchLiveNewsItems();
        if (items.length === 0) return null;
        const entry: NewsCacheEntry = {
          updatedAt: Date.now(),
          dayKey: getKinshasaDayKey(),
          items,
        };
        newsMemoryCache = entry;
        try {
          await fs.mkdir(path.dirname(NEWS_DISK_CACHE_FILE), { recursive: true });
          await fs.writeFile(NEWS_DISK_CACHE_FILE, JSON.stringify(entry), 'utf8');
        } catch {
          // ignore disk cache error
        }
        return entry;
      } catch (err) {
        console.warn(
          '[/api/news refresh error]:',
          err instanceof Error ? err.message : String(err)
        );
        return null;
      } finally {
        activeNewsRefreshPromise = null;
      }
    })();

    return activeNewsRefreshPromise;
  }

  app.get('/api/news', async (req, res) => {
    const forceRefresh = req.query.refresh === '1';
    if (forceRefresh) {
      const rl = checkRateLimit('news-refresh', getClientIp(req), 10, 5 * 60 * 1000);
      if (!rl.allowed) {
        res.status(429).json({
          error: `Actualisation manuelle limitée. Patientez ${rl.retryAfterSec} secondes.`,
        });
        return;
      }
    }
    const currentDayKey = getKinshasaDayKey();

    if (
      !forceRefresh &&
      newsMemoryCache &&
      newsMemoryCache.dayKey === currentDayKey &&
      Date.now() - newsMemoryCache.updatedAt < NEWS_CACHE_TTL_MS
    ) {
      res.json({
        items: newsMemoryCache.items,
        dayKey: newsMemoryCache.dayKey,
        updatedAt: new Date(newsMemoryCache.updatedAt).toISOString(),
        cached: true,
      });
      return;
    }

    if (!forceRefresh && (!newsMemoryCache || newsMemoryCache.dayKey !== currentDayKey)) {
      try {
        const rawDisk = await fs.readFile(NEWS_DISK_CACHE_FILE, 'utf8');
        const parsedDisk = JSON.parse(rawDisk) as NewsCacheEntry;
        if (
          parsedDisk?.items?.length &&
          parsedDisk.dayKey === currentDayKey &&
          Date.now() - parsedDisk.updatedAt < NEWS_CACHE_TTL_MS
        ) {
          newsMemoryCache = parsedDisk;
          res.json({
            items: parsedDisk.items,
            dayKey: parsedDisk.dayKey,
            updatedAt: new Date(parsedDisk.updatedAt).toISOString(),
            cached: true,
          });
          return;
        }
      } catch {
        // cache miss
      }
    }

    const freshEntry = await refreshNewsCache();
    if (freshEntry) {
      res.json({
        items: freshEntry.items,
        dayKey: freshEntry.dayKey,
        updatedAt: new Date(freshEntry.updatedAt).toISOString(),
        cached: false,
      });
      return;
    }

    if (newsMemoryCache?.items?.length) {
      res.json({
        items: newsMemoryCache.items,
        dayKey: newsMemoryCache.dayKey,
        updatedAt: new Date(newsMemoryCache.updatedAt).toISOString(),
        cached: true,
      });
      return;
    }

    res.json({
      items: [],
      dayKey: currentDayKey,
      updatedAt: new Date().toISOString(),
      cached: false,
    });
  });

  // ===================== TARIFS, MOBILE MONEY & CODES ÉCOLE =====================
  type ServerPlanId = 'mensuel' | 'trimestriel' | 'annuel';
  type ServerProvider = 'mpesa' | 'airtel' | 'orange' | 'afrimoney' | 'code';

  interface ServerPaymentReceipt {
    id: string;
    reference: string;
    studentId: string;
    phone: string;
    provider: ServerProvider;
    kind: 'plan' | 'course';
    planId?: ServerPlanId;
    courseId?: string;
    courseTitle?: string;
    amountCdf: number;
    amountUsd: number;
    status: 'paye';
    createdAt: string;
    expiresAt?: string;
    signature?: string;
  }

  function signReceipt(receipt: Omit<ServerPaymentReceipt, 'signature'>): string {
    const payload = [
      receipt.id,
      receipt.reference,
      receipt.studentId,
      receipt.kind,
      receipt.planId ?? '',
      receipt.courseId ?? '',
      receipt.expiresAt ?? '',
    ].join('|');
    return crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(payload)
      .digest('hex')
      .slice(0, 32);
  }

  interface ServerAccessCode {
    code: string;
    planId: ServerPlanId;
    label: string;
    maxUses: number;
    usedCount: number;
    active: boolean;
    createdAt: string;
  }

  interface BillingLedger {
    receipts: ServerPaymentReceipt[];
    codes: ServerAccessCode[];
  }

  const BILLING_LEDGER_FILE = '/tmp/elikia-billing-v1/ledger.json';
  const AUTHORITATIVE_PLANS: Record<
    ServerPlanId,
    { durationDays: number; priceCdf: number; priceUsd: number; label: string }
  > = {
    mensuel: { durationDays: 30, priceCdf: 5000, priceUsd: 2, label: 'Pass Mensuel' },
    trimestriel: {
      durationDays: 90,
      priceCdf: 12000,
      priceUsd: 4.5,
      label: 'Pass Trimestriel École',
    },
    annuel: { durationDays: 365, priceCdf: 35000, priceUsd: 13, label: 'Pass Annuel' },
  };

  function defaultBillingLedger(): BillingLedger {
    return {
      receipts: [],
      codes: [
        {
          code: 'ELIKIA-ECOLE-2026',
          planId: 'mensuel',
          label: 'Code découverte Établissement (30 jours)',
          maxUses: 500,
          usedCount: 0,
          active: true,
          createdAt: new Date().toISOString(),
        },
        {
          code: 'ELIKIA-KIVU-2026',
          planId: 'trimestriel',
          label: 'Partenariat Scolaire Trimestriel (90 jours)',
          maxUses: 200,
          usedCount: 0,
          active: true,
          createdAt: new Date().toISOString(),
        },
      ],
    };
  }

  async function readBillingLedger(): Promise<BillingLedger> {
    try {
      const raw = await fs.readFile(BILLING_LEDGER_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<BillingLedger>;
      if (Array.isArray(parsed.receipts) && Array.isArray(parsed.codes)) {
        return { receipts: parsed.receipts, codes: parsed.codes };
      }
    } catch {
      // first run
    }
    const seed = defaultBillingLedger();
    await writeBillingLedger(seed);
    return seed;
  }

  async function writeBillingLedger(ledger: BillingLedger): Promise<void> {
    await fs.mkdir(path.dirname(BILLING_LEDGER_FILE), { recursive: true });
    await fs.writeFile(BILLING_LEDGER_FILE, JSON.stringify(ledger, null, 2), 'utf8');
  }

  function normalizeDrcPhoneServer(raw: string): string | null {
    const digits = raw.replace(/\D/g, '');
    if (digits.startsWith('243') && digits.length === 12) return `+${digits}`;
    if (digits.startsWith('0') && digits.length === 10) return `+243${digits.slice(1)}`;
    if (digits.length === 9) return `+243${digits}`;
    return null;
  }

  app.get('/api/billing/plans', (_req, res) => {
    res.json({
      plans: AUTHORITATIVE_PLANS,
      singleCourse: { priceCdf: 2500, priceUsd: 1, advancedPriceCdf: 3500, advancedPriceUsd: 1.5 },
    });
  });

  app.post('/api/billing/checkout', (_req, res) => {
    res.status(403).json({
      error:
        'L’activation directe sans validation est désactivée. Payez via WhatsApp (099 543 5780) puis activez votre code reçu.',
    });
  });

  app.post('/api/billing/redeem', async (req, res) => {
    const rl = checkRateLimit('billing-redeem', getClientIp(req), 8, 10 * 60 * 1000);
    if (!rl.allowed) {
      res.status(429).json({
        error: `Trop d’essais de code. Patientez ${rl.retryAfterSec} secondes.`,
      });
      return;
    }

    const body = (req.body || {}) as {
      studentId?: string;
      phone?: string;
      code?: string;
    };

    const rawCode = sanitizeSingleLineInput(String(body.code || ''), 40).toUpperCase();
    if (!rawCode || rawCode.length < 4) {
      res.status(400).json({ error: 'Entrez un code d’activation école valide.' });
      return;
    }

    const ledger = await readBillingLedger();
    const codeItem = ledger.codes.find(
      (c) => c.code.toUpperCase() === rawCode && c.active
    );
    if (!codeItem) {
      res.status(404).json({ error: 'Code introuvable ou désactivé.' });
      return;
    }
    if (codeItem.usedCount >= codeItem.maxUses) {
      res.status(400).json({ error: 'Ce code a déjà atteint sa limite d’utilisation.' });
      return;
    }

    const planSpec = AUTHORITATIVE_PLANS[codeItem.planId] || AUTHORITATIVE_PLANS.mensuel;
    codeItem.usedCount += 1;

    const phoneNorm =
      normalizeDrcPhoneServer(String(body.phone || '')) || 'Code École';
    const studentId = sanitizeSingleLineInput(String(body.studentId || 'guest'), 64) || 'guest';
    const expiresAt = new Date(
      Date.now() + planSpec.durationDays * 86400 * 1000
    ).toISOString();

    const baseReceipt: Omit<ServerPaymentReceipt, 'signature'> = {
      id: `rcpt_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`,
      reference: `CODE-${codeItem.code}`,
      studentId,
      phone: phoneNorm,
      provider: 'code',
      kind: 'plan',
      planId: codeItem.planId,
      amountCdf: 0,
      amountUsd: 0,
      status: 'paye',
      createdAt: new Date().toISOString(),
      expiresAt,
    };
    const receipt: ServerPaymentReceipt = {
      ...baseReceipt,
      signature: signReceipt(baseReceipt),
    };

    ledger.receipts.unshift(receipt);
    ledger.receipts = ledger.receipts.slice(0, 500);
    await writeBillingLedger(ledger);

    res.json({ ok: true, receipt, label: codeItem.label });
  });

  app.get('/api/billing/admin/summary', requireAdminAuth, async (_req, res) => {
    const ledger = await readBillingLedger();
    const paidReceipts = ledger.receipts.filter((r) => r.amountCdf > 0);
    const totalRevenueCdf = paidReceipts.reduce((s, r) => s + r.amountCdf, 0);
    const totalRevenueUsd = Number(
      paidReceipts.reduce((s, r) => s + r.amountUsd, 0).toFixed(2)
    );
    const now = Date.now();
    const activePassCount = ledger.receipts.filter(
      (r) => r.kind === 'plan' && r.expiresAt && Date.parse(r.expiresAt) > now
    ).length;

    res.json({
      totalRevenueCdf,
      totalRevenueUsd,
      paidTransactionsCount: paidReceipts.length,
      activePassCount,
      receipts: ledger.receipts.slice(0, 50),
      codes: ledger.codes,
    });
  });

  app.post('/api/billing/admin/codes', requireAdminAuth, async (req, res) => {
    const body = (req.body || {}) as {
      planId?: string;
      label?: string;
      maxUses?: number;
    };
    const pid = (body.planId as ServerPlanId) || 'mensuel';
    if (!AUTHORITATIVE_PLANS[pid]) {
      res.status(400).json({ error: 'Formule invalide.' });
      return;
    }
    const label =
      sanitizeSingleLineInput(
        String(body.label || `Code ${AUTHORITATIVE_PLANS[pid].label}`),
        80
      ) || `Code ${AUTHORITATIVE_PLANS[pid].label}`;
    const rawMax = Number(body.maxUses || 25);
    const maxUses = Number.isFinite(rawMax)
      ? Math.min(5000, Math.max(1, Math.round(rawMax)))
      : 25;
    const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
    const code = `ELIKIA-${pid.slice(0, 3).toUpperCase()}-${suffix}`;

    const ledger = await readBillingLedger();
    const codeItem: ServerAccessCode = {
      code,
      planId: pid,
      label,
      maxUses,
      usedCount: 0,
      active: true,
      createdAt: new Date().toISOString(),
    };
    ledger.codes.unshift(codeItem);
    await writeBillingLedger(ledger);

    res.json({ ok: true, codeItem });
  });

  app.post('/api/billing/admin/codes/toggle', requireAdminAuth, async (req, res) => {
    const rawCode = sanitizeSingleLineInput(String(req.body?.code || ''), 40).toUpperCase();
    if (!rawCode) {
      res.status(400).json({ error: 'Code manquant.' });
      return;
    }
    const ledger = await readBillingLedger();
    const target = ledger.codes.find((c) => c.code.toUpperCase() === rawCode);
    if (!target) {
      res.status(404).json({ error: 'Code introuvable.' });
      return;
    }
    target.active = !target.active;
    await writeBillingLedger(ledger);
    res.json({ ok: true, codeItem: target });
  });

  return { app, refreshNewsCache };
}
