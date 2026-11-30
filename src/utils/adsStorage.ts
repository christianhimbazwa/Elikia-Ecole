import adCliniqueImg from '../assets/images/ad_clinique_sante_1794746317878.jpg';
import adAtelierImg from '../assets/images/ad_atelier_tech_1794746318276.jpg';
import { AdCategory, AdItem, AdStatus, AdTargetSection, SectionId } from '../types/education';
import { safeExternalHref } from './urlSafety';

const ADS_KEY = 'elikia_ads_v1';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDaysIso(days: number): string {
  const date = new Date(Date.now() + days * 86400000);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DEFAULT_ADS: AdItem[] = [
  {
    id: 'ad-atelier-solaire',
    advertiser: 'Atelier Solaire Kivu Tech',
    title: 'Formation pratique en réparation de smartphones',
    shortText:
      'Sessions intensives de 3 semaines à Goma et Bukavu, avec matériel solaire fourni sur place.',
    imageUrl: adAtelierImg,
    contactType: 'whatsapp',
    contactValue: '+243812345670',
    category: 'technologie',
    targetSection: 'all',
    startDate: addDaysIso(-7),
    endDate: addDaysIso(45),
    status: 'approuvee',
    impressions: 342,
    clicks: 29,
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    approvedAt: new Date(Date.now() - 6 * 86400000).toISOString(),
  },
  {
    id: 'ad-librairie-kin',
    advertiser: 'Éditions & Cahiers Mboka',
    title: 'Manuels bilingues français-lingala et swahili à prix étudiant',
    shortText:
      'Livraison rapide à Kinshasa, Lubumbashi et Kisangani ou retrait en librairie partenaire.',
    contactType: 'url',
    contactValue: 'https://example.org/manuels-rdc',
    category: 'education',
    targetSection: 'langue',
    startDate: addDaysIso(-3),
    endDate: addDaysIso(30),
    status: 'approuvee',
    impressions: 185,
    clicks: 17,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    approvedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 'ad-clinique-attente',
    advertiser: 'Centre Médical Elonga',
    title: 'Campagne de dépistage gratuit du paludisme ce samedi',
    shortText:
      'Accueil des familles de 8h à 15h avec conseils de prévention maternelle et infantile.',
    imageUrl: adCliniqueImg,
    contactType: 'whatsapp',
    contactValue: '+243991122334',
    category: 'sante',
    targetSection: 'sante',
    startDate: getTodayIso(),
    endDate: addDaysIso(20),
    status: 'en_attente',
    impressions: 0,
    clicks: 0,
    createdAt: new Date().toISOString(),
  },
];

export function getAds(): AdItem[] {
  try {
    const raw = localStorage.getItem(ADS_KEY);
    if (!raw) {
      localStorage.setItem(ADS_KEY, JSON.stringify(DEFAULT_ADS));
      return DEFAULT_ADS;
    }
    return JSON.parse(raw) as AdItem[];
  } catch {
    return DEFAULT_ADS;
  }
}

function persistAds(ads: AdItem[]): void {
  try {
    localStorage.setItem(ADS_KEY, JSON.stringify(ads));
  } catch {
    // ignore storage limits safely
  }
}

export function createOrUpdateAd(
  input: Omit<AdItem, 'id' | 'impressions' | 'clicks' | 'createdAt' | 'status' | 'approvedAt'> & {
    id?: string;
    requestedStatus?: AdStatus;
  }
): AdItem[] {
  const ads = getAds();
  const isHealth = input.category === 'sante';

  if (input.id) {
    const updated = ads.map((item) => {
      if (item.id !== input.id) return item;
      // Règle stricte : si la pub devient de catégorie santé ou était modifiée en santé,
      // elle repasse en attente d'approbation manuelle sauf si explicitement approuvée via bouton d'approbation.
      const nextStatus: AdStatus =
        isHealth && item.category !== 'sante'
          ? 'en_attente'
          : input.requestedStatus ?? item.status;

      return {
        ...item,
        advertiser: input.advertiser.trim(),
        title: input.title.trim(),
        shortText: input.shortText.trim(),
        imageUrl: input.imageUrl,
        contactType: input.contactType,
        contactValue: input.contactValue.trim(),
        category: input.category,
        targetSection: input.targetSection,
        startDate: input.startDate,
        endDate: input.endDate,
        status: nextStatus,
      };
    });
    persistAds(updated);
    return updated;
  }

  // Nouvelle publicité : une pub santé démarre TOUJOURS en attente d'approbation manuelle
  const initialStatus: AdStatus = isHealth
    ? 'en_attente'
    : input.requestedStatus ?? 'en_attente';

  const newAd: AdItem = {
    id: `ad_${Date.now()}`,
    advertiser: input.advertiser.trim(),
    title: input.title.trim(),
    shortText: input.shortText.trim(),
    imageUrl: input.imageUrl,
    contactType: input.contactType,
    contactValue: input.contactValue.trim(),
    category: input.category,
    targetSection: input.targetSection,
    startDate: input.startDate,
    endDate: input.endDate,
    status: initialStatus,
    impressions: 0,
    clicks: 0,
    createdAt: new Date().toISOString(),
    approvedAt: initialStatus === 'approuvee' ? new Date().toISOString() : undefined,
  };

  const next = [newAd, ...ads];
  persistAds(next);
  return next;
}

export function setAdStatus(adId: string, status: AdStatus): AdItem[] {
  const ads = getAds();
  const next = ads.map((ad) => {
    if (ad.id !== adId) return ad;
    return {
      ...ad,
      status,
      approvedAt: status === 'approuvee' ? new Date().toISOString() : ad.approvedAt,
    };
  });
  persistAds(next);
  return next;
}

export function deleteAd(adId: string): AdItem[] {
  const next = getAds().filter((ad) => ad.id !== adId);
  persistAds(next);
  return next;
}

export function isAdActiveToday(ad: AdItem): boolean {
  if (ad.status !== 'approuvee') return false;
  const today = getTodayIso();
  if (ad.startDate && today < ad.startDate) return false;
  if (ad.endDate && today > ad.endDate) return false;
  return true;
}

export function getEligibleAds(params: {
  targetSection?: SectionId | 'all';
  isOnline: boolean;
}): AdItem[] {
  // Hors-ligne : aucune publicité affichée, l'application reste 100 % utilisable
  if (!params.isOnline) return [];

  const ads = getAds();
  return ads.filter((ad) => {
    if (!isAdActiveToday(ad)) return false;
    if (!params.targetSection || params.targetSection === 'all') {
      return true;
    }
    return ad.targetSection === 'all' || ad.targetSection === params.targetSection;
  });
}

// Déduplication en mémoire pour éviter de gonfler les vues sur simple re-render
const countedImpressionsThisView = new Set<string>();

export function recordAdImpression(adId: string, placementKey: string): void {
  const dedupKey = `${adId}::${placementKey}`;
  if (countedImpressionsThisView.has(dedupKey)) return;
  countedImpressionsThisView.add(dedupKey);

  const ads = getAds();
  const next = ads.map((ad) =>
    ad.id === adId ? { ...ad, impressions: ad.impressions + 1 } : ad
  );
  persistAds(next);
}

export function recordAdClick(adId: string): void {
  const ads = getAds();
  const next = ads.map((ad) =>
    ad.id === adId ? { ...ad, clicks: ad.clicks + 1 } : ad
  );
  persistAds(next);
}

export function getAdActionHref(ad: AdItem): string {
  if (ad.contactType === 'whatsapp') {
    const digits = ad.contactValue.replace(/\D/g, '');
    if (digits.length < 8) return '#';
    const intl = digits.startsWith('0') ? `243${digits.slice(1)}` : digits;
    return `https://wa.me/${intl}`;
  }
  return safeExternalHref(ad.contactValue) ?? '#';
}

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);
const MAX_AD_IMAGE_BYTES = 5 * 1024 * 1024;

export async function compressAdImage(
  file: File
): Promise<{ dataUrl: string; sizeKb: number }> {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    throw new Error('Format non autorisé. Choisissez une image JPEG, PNG ou WebP.');
  }
  if (file.size > MAX_AD_IMAGE_BYTES) {
    throw new Error('Image trop volumineuse (maximum 5 Mo avant compression).');
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Lecture du fichier impossible.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format d’image non pris en charge.'));
      img.onload = () => {
        const maxW = 480;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Compression indisponible.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        const approxBytes = Math.round((dataUrl.length * 3) / 4);
        resolve({
          dataUrl,
          sizeKb: Math.max(1, Math.round(approxBytes / 1024)),
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const AD_CATEGORY_LABELS: Record<AdCategory, string> = {
  sante: 'Santé',
  technologie: 'Technologie',
  education: 'Éducation',
  autre: 'Autre',
};

export const AD_STATUS_LABELS: Record<AdStatus, string> = {
  en_attente: 'En attente',
  approuvee: 'Approuvée',
  masquee: 'Masquée',
};

export const AD_TARGET_LABELS: Record<AdTargetSection, string> = {
  all: 'Toutes les sections',
  sante: 'Section Santé',
  langue: 'Section Langue',
  culture: 'Section Culture',
  technologie: 'Section Technologie',
};

export function buildAdsCsv(ads: AdItem[]): string {
  const headers = [
    'Annonceur',
    'Titre',
    'Categorie',
    'Section ciblee',
    'Statut',
    'Date debut',
    'Date fin',
    'Affichages',
    'Clics',
    'Taux de clic (%)',
  ];
  const escape = (val: string | number) => {
    const raw = String(val);
    const safeCell = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
    return `"${safeCell.replace(/"/g, '""')}"`;
  };

  const rows = ads.map((ad) => {
    const ctr =
      ad.impressions > 0
        ? ((ad.clicks / ad.impressions) * 100).toFixed(1)
        : '0.0';
    return [
      escape(ad.advertiser),
      escape(ad.title),
      escape(AD_CATEGORY_LABELS[ad.category]),
      escape(AD_TARGET_LABELS[ad.targetSection]),
      escape(AD_STATUS_LABELS[ad.status]),
      escape(ad.startDate),
      escape(ad.endDate),
      ad.impressions,
      ad.clicks,
      ctr,
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

export function downloadCsvFile(filename: string, csvContent: string): void {
  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function buildAdvertiserTextReport(ad: AdItem): string {
  const ctr =
    ad.impressions > 0 ? ((ad.clicks / ad.impressions) * 100).toFixed(1) : '0.0';
  return [
    `Rapport Publicité — ${ad.advertiser}`,
    `Annonce : ${ad.title}`,
    `Période : du ${ad.startDate} au ${ad.endDate}`,
    `Statut : ${AD_STATUS_LABELS[ad.status]}`,
    `Affichages : ${ad.impressions}`,
    `Clics : ${ad.clicks} (taux : ${ctr} %)`,
  ].join('\n');
}
