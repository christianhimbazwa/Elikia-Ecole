import {
  AccessCodeItem,
  Course,
  PaymentProvider,
  PaymentReceipt,
  StudentEntitlement,
  SubscriptionPlan,
  SubscriptionPlanId,
} from '../types/education';

const ENTITLEMENT_PREFIX = 'elikia_entitlement_v1_';

export type PaymentCurrency = 'USD' | 'CDF';

export const ADMIN_WHATSAPP_LOCAL = '0995435780';
export const ADMIN_WHATSAPP_DISPLAY = '099 543 5780';
export const ADMIN_WHATSAPP_E164 = '243995435780';

export const SINGLE_COURSE_PRICE_CDF = 2500;
export const SINGLE_COURSE_PRICE_USD = 1;

export function buildPaymentWhatsAppUrl(params: {
  itemLabel: string;
  amountCdf: number;
  amountUsd: number;
  currency?: PaymentCurrency;
  providerLabel?: string;
  studentName?: string;
  studentPhone?: string;
}): string {
  const cur = params.currency ?? 'USD';
  const primaryPrice =
    cur === 'USD'
      ? `${amountLabelUsd(params.amountUsd)} (ou ${amountLabelCdf(params.amountCdf)})`
      : `${amountLabelCdf(params.amountCdf)} (ou ${amountLabelUsd(params.amountUsd)})`;

  const lines = [
    'Bonjour Elikia École,',
    `Je souhaite payer et activer : ${params.itemLabel} — ${primaryPrice}.`,
    `Devise choisie : ${cur === 'USD' ? 'Dollars américains (USD $)' : 'Francs congolais (CDF)'}`,
  ];
  if (params.providerLabel) {
    lines.push(`Moyen de paiement : ${params.providerLabel}`);
  }
  if (params.studentName) {
    lines.push(`Nom : ${params.studentName}`);
  }
  if (params.studentPhone) {
    lines.push(`Téléphone : ${params.studentPhone}`);
  }
  lines.push('Merci de m’indiquer les instructions ou mon code d’activation.');
  return `https://wa.me/${ADMIN_WHATSAPP_E164}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function amountLabelCdf(amount: number): string {
  return `${amount.toLocaleString('fr-FR')} FC`;
}

function amountLabelUsd(amount: number): string {
  return Number.isInteger(amount)
    ? `${amount} $`
    : `${amount.toFixed(2).replace('.', ',')} $`;
}

export function formatPriceDual(cdf: number, usd: number): string {
  return `${amountLabelUsd(usd)} · ${amountLabelCdf(cdf)}`;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'mensuel',
    name: 'Pass Mensuel',
    durationDays: 30,
    priceCdf: 5000,
    priceUsd: 2,
    description: 'Accès illimité à tous les cours payants pendant 30 jours.',
    features: [
      'Tous les cours Premium débloqués',
      'Téléchargement hors-ligne illimité',
      'Quiz complets et suivi détaillé',
    ],
  },
  {
    id: 'trimestriel',
    name: 'Pass Trimestriel École',
    durationDays: 90,
    priceCdf: 12000,
    priceUsd: 4.5,
    badge: 'Populaire (-20%)',
    description: 'Un trimestre scolaire complet pour progresser sans coupure.',
    features: [
      'Tous les cours Premium pendant 3 mois',
      'Mode hors-ligne complet sur tous les cours',
      'Idéal pour la période scolaire',
    ],
  },
  {
    id: 'annuel',
    name: 'Pass Annuel',
    durationDays: 365,
    priceCdf: 35000,
    priceUsd: 13,
    description: 'Toute l’année scolaire avec l’ensemble du programme Elikia.',
    features: [
      'Accès intégral pendant 12 mois',
      'Mises à jour et nouveaux cours inclus',
      'Meilleur tarif annuel pour élèves et familles',
    ],
  },
];

export const PAYMENT_PROVIDERS: Array<{
  id: PaymentProvider;
  label: string;
  hint: string;
}> = [
  { id: 'mpesa', label: 'M-Pesa (Vodacom)', hint: 'Ex. 081 / 082 / 083' },
  { id: 'airtel', label: 'Airtel Money', hint: 'Ex. 099 / 097 / 098' },
  { id: 'orange', label: 'Orange Money', hint: 'Ex. 084 / 085 / 089' },
  { id: 'afrimoney', label: 'Afrimoney', hint: 'Ex. 090 / 091' },
];

export function formatCdf(amount: number): string {
  return `${amount.toLocaleString('fr-FR')} FC`;
}

export function formatUsd(amount: number): string {
  return Number.isInteger(amount)
    ? `${amount} $`
    : `${amount.toFixed(2).replace('.', ',')} $`;
}

export function getCoursePriceCdf(course: Course): number {
  if (course.isFree) return 0;
  return course.level === 'Avancé' ? 3500 : SINGLE_COURSE_PRICE_CDF;
}

export function getCoursePriceUsd(course: Course): number {
  if (course.isFree) return 0;
  return course.level === 'Avancé' ? 1.5 : SINGLE_COURSE_PRICE_USD;
}

const DEFAULT_ENTITLEMENT: StudentEntitlement = {
  activePlanId: null,
  planExpiresAt: null,
  unlockedCourseIds: [],
  receipts: [],
};

export function getStudentEntitlement(studentId: string | null): StudentEntitlement {
  const key = ENTITLEMENT_PREFIX + (studentId || 'guest');
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return { ...DEFAULT_ENTITLEMENT, unlockedCourseIds: [], receipts: [] };
    }
    const parsed = JSON.parse(raw) as Partial<StudentEntitlement>;
    return {
      activePlanId: parsed.activePlanId ?? null,
      planExpiresAt: parsed.planExpiresAt ?? null,
      unlockedCourseIds: Array.isArray(parsed.unlockedCourseIds)
        ? parsed.unlockedCourseIds
        : [],
      receipts: Array.isArray(parsed.receipts) ? parsed.receipts : [],
    };
  } catch {
    return { ...DEFAULT_ENTITLEMENT, unlockedCourseIds: [], receipts: [] };
  }
}

export function saveStudentEntitlement(
  studentId: string | null,
  entitlement: StudentEntitlement
): void {
  const key = ENTITLEMENT_PREFIX + (studentId || 'guest');
  try {
    localStorage.setItem(key, JSON.stringify(entitlement));
  } catch {
    // ignore storage quota errors
  }
}

export function hasActivePass(entitlement: StudentEntitlement): boolean {
  if (!entitlement.activePlanId || !entitlement.planExpiresAt) return false;
  const expMs = Date.parse(entitlement.planExpiresAt);
  return Number.isFinite(expMs) && expMs > Date.now();
}

export function hasCourseAccess(
  entitlement: StudentEntitlement,
  course: Course
): boolean {
  if (course.isFree) return true;
  if (hasActivePass(entitlement)) return true;
  return entitlement.unlockedCourseIds.includes(course.id);
}

export function hasLessonAccess(
  entitlement: StudentEntitlement,
  course: Course,
  lessonIndex: number
): boolean {
  if (course.isFree) return true;
  // Leçon 1 (index 0) toujours ouverte en aperçu gratuit
  if (lessonIndex === 0) return true;
  return hasCourseAccess(entitlement, course);
}

function applyReceiptToEntitlement(
  studentId: string | null,
  receipt: PaymentReceipt
): StudentEntitlement {
  const current = getStudentEntitlement(studentId);
  const nextUnlocked = new Set(current.unlockedCourseIds);

  let nextPlanId = current.activePlanId;
  let nextExpiresAt = current.planExpiresAt;

  if (receipt.kind === 'course' && receipt.courseId) {
    nextUnlocked.add(receipt.courseId);
  }
  if (receipt.kind === 'plan' && receipt.planId && receipt.expiresAt) {
    nextPlanId = receipt.planId;
    nextExpiresAt = receipt.expiresAt;
  }

  const next: StudentEntitlement = {
    activePlanId: nextPlanId,
    planExpiresAt: nextExpiresAt,
    unlockedCourseIds: Array.from(nextUnlocked),
    receipts: [receipt, ...current.receipts.filter((r) => r.id !== receipt.id)].slice(
      0,
      20
    ),
  };

  saveStudentEntitlement(studentId, next);
  return next;
}

export type AdminAuthMode = 'env' | 'claimed' | 'unclaimed';

let inMemoryAdminToken: string | null = null;

export function hasAdminSessionToken(): boolean {
  return Boolean(inMemoryAdminToken);
}

export async function fetchAdminAuthStatus(): Promise<{
  mode: AdminAuthMode;
  authenticated: boolean;
}> {
  try {
    const headers: Record<string, string> = {};
    if (inMemoryAdminToken) {
      headers.Authorization = `Bearer ${inMemoryAdminToken}`;
    }
    const resp = await fetch('/api/admin/status', { headers });
    if (!resp.ok) {
      return { mode: 'claimed', authenticated: false };
    }
    const data = (await resp.json()) as {
      mode?: AdminAuthMode;
      authenticated?: boolean;
    };
    if (!data.authenticated) {
      inMemoryAdminToken = null;
    }
    return {
      mode: data.mode ?? 'claimed',
      authenticated: Boolean(data.authenticated),
    };
  } catch {
    return { mode: 'claimed', authenticated: Boolean(inMemoryAdminToken) };
  }
}

export async function claimInitialAdminPasscode(
  password: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const resp = await fetch('/api/admin/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await resp.json()) as { token?: string; error?: string };
    if (!resp.ok || !data.token) {
      return {
        ok: false,
        error: data.error || 'Configuration impossible.',
      };
    }
    inMemoryAdminToken = data.token;
    return { ok: true };
  } catch {
    return { ok: false, error: 'Serveur indisponible.' };
  }
}

export async function loginAdminPasscode(
  password: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const resp = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = (await resp.json()) as { token?: string; error?: string };
    if (!resp.ok || !data.token) {
      return {
        ok: false,
        error: data.error || 'Mot de passe incorrect.',
      };
    }
    inMemoryAdminToken = data.token;
    return { ok: true };
  } catch {
    return { ok: false, error: 'Serveur indisponible.' };
  }
}

export async function logoutAdminSession(): Promise<void> {
  const token = inMemoryAdminToken;
  inMemoryAdminToken = null;
  if (!token) return;
  try {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // ignore network errors on logout
  }
}

export async function redeemSchoolCode(params: {
  studentId: string | null;
  phone: string;
  code: string;
}): Promise<
  | { ok: true; receipt: PaymentReceipt; entitlement: StudentEntitlement }
  | { ok: false; error: string }
> {
  try {
    const resp = await fetch('/api/billing/redeem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = (await resp.json()) as {
      receipt?: PaymentReceipt;
      error?: string;
    };
    if (!resp.ok || !data.receipt) {
      return {
        ok: false,
        error: data.error || 'Code d’activation invalide ou expiré.',
      };
    }
    const entitlement = applyReceiptToEntitlement(params.studentId, data.receipt);
    return { ok: true, receipt: data.receipt, entitlement };
  } catch {
    return {
      ok: false,
      error: 'Connexion requise pour vérifier le code école.',
    };
  }
}

export interface AdminBillingSummary {
  totalRevenueCdf: number;
  totalRevenueUsd: number;
  paidTransactionsCount: number;
  activePassCount: number;
  receipts: PaymentReceipt[];
  codes: AccessCodeItem[];
}

export async function getAdminBillingSummary(
  onUnauthorized?: () => void
): Promise<AdminBillingSummary | null> {
  if (!inMemoryAdminToken) {
    onUnauthorized?.();
    return null;
  }
  try {
    const resp = await fetch('/api/billing/admin/summary', {
      headers: { Authorization: `Bearer ${inMemoryAdminToken}` },
    });
    if (resp.status === 401) {
      inMemoryAdminToken = null;
      onUnauthorized?.();
      return null;
    }
    if (!resp.ok) return null;
    return (await resp.json()) as AdminBillingSummary;
  } catch {
    return null;
  }
}

export async function createAdminAccessCode(
  params: {
    planId: SubscriptionPlanId;
    label: string;
    maxUses: number;
  },
  onUnauthorized?: () => void
): Promise<{ ok: true; codeItem: AccessCodeItem } | { ok: false; error: string }> {
  if (!inMemoryAdminToken) {
    onUnauthorized?.();
    return { ok: false, error: 'Session administrateur expirée.' };
  }
  try {
    const resp = await fetch('/api/billing/admin/codes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${inMemoryAdminToken}`,
      },
      body: JSON.stringify(params),
    });
    if (resp.status === 401) {
      inMemoryAdminToken = null;
      onUnauthorized?.();
      return { ok: false, error: 'Session administrateur expirée.' };
    }
    const data = (await resp.json()) as {
      codeItem?: AccessCodeItem;
      error?: string;
    };
    if (!resp.ok || !data.codeItem) {
      return { ok: false, error: data.error || 'Création impossible.' };
    }
    return { ok: true, codeItem: data.codeItem };
  } catch {
    return { ok: false, error: 'Serveur indisponible.' };
  }
}

export async function toggleAdminAccessCode(
  code: string,
  onUnauthorized?: () => void
): Promise<{ ok: true; codeItem: AccessCodeItem } | { ok: false; error: string }> {
  if (!inMemoryAdminToken) {
    onUnauthorized?.();
    return { ok: false, error: 'Session administrateur expirée.' };
  }
  try {
    const resp = await fetch('/api/billing/admin/codes/toggle', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${inMemoryAdminToken}`,
      },
      body: JSON.stringify({ code }),
    });
    if (resp.status === 401) {
      inMemoryAdminToken = null;
      onUnauthorized?.();
      return { ok: false, error: 'Session administrateur expirée.' };
    }
    const data = (await resp.json()) as {
      codeItem?: AccessCodeItem;
      error?: string;
    };
    if (!resp.ok || !data.codeItem) {
      return { ok: false, error: data.error || 'Modification impossible.' };
    }
    return { ok: true, codeItem: data.codeItem };
  } catch {
    return { ok: false, error: 'Serveur indisponible.' };
  }
}
