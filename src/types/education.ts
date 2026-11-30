export type SectionId = 'sante' | 'langue' | 'culture' | 'technologie';

export type CourseLevel = 'Débutant' | 'Intermédiaire' | 'Avancé';

export type AppView =
  | 'home'
  | 'catalog'
  | 'pathways'
  | 'dictionary'
  | 'conjugation'
  | 'atlas'
  | 'news'
  | 'pricing'
  | 'course'
  | 'lesson'
  | 'dashboard'
  | 'auth'
  | 'admin';

export interface SectionInfo {
  id: SectionId;
  title: string;
  tagline: string;
  description: string;
  topics: string[];
  accentHex: string;
  surfaceTint: string;
  textAccentClass: string;
  bgAccentClass: string;
  borderAccentClass: string;
  imagePath: string;
  imageAlt: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  durationMin: number;
  summary: string;
  paragraphs: string[];
  keyPoints: string[];
  audioText: string;
  audioLang: string;
  quiz: QuizQuestion[];
}

export interface Course {
  id: string;
  sectionId: SectionId;
  title: string;
  subtitle: string;
  level: CourseLevel;
  pathwayId: string;
  estimatedMinutes: number;
  isFree: boolean;
  lessons: Lesson[];
}

export interface Pathway {
  id: string;
  sectionId: SectionId;
  title: string;
  progressionLabel: string;
  goal: string;
  courseIds: string[];
}

export interface StudentProfile {
  id: string;
  phone: string;
  fullName: string;
  province: string;
  educationLevel: string;
  createdAt: string;
}

export interface LessonCompletion {
  lessonId: string;
  courseId: string;
  sectionId: SectionId;
  score: number;
  total: number;
  completedAt: string;
}

export interface StudentProgress {
  completedLessons: Record<string, LessonCompletion>;
  streakDays: number;
  lastStudyDate: string | null;
  savedOfflineCourseIds: string[];
}

// ======================== PUBLICITÉS & ACTUALITÉ ========================

export type AdCategory = 'sante' | 'technologie' | 'education' | 'autre';
export type AdStatus = 'en_attente' | 'approuvee' | 'masquee';
export type AdTargetSection = 'all' | SectionId;

export interface AdItem {
  id: string;
  advertiser: string;
  title: string;
  shortText: string;
  imageUrl?: string;
  contactType: 'url' | 'whatsapp';
  contactValue: string;
  category: AdCategory;
  targetSection: AdTargetSection;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  status: AdStatus;
  impressions: number;
  clicks: number;
  createdAt: string;
  approvedAt?: string;
}

export interface NewsArticle {
  id: string;
  sectionId: SectionId;
  title: string;
  summary: string;
  sourceName: string;
  sourceUrl: string;
  publishedLabel: string;
  publishedAt?: string;
  imageUrl?: string;
  videoEmbedUrl?: string;
  mediaType?: 'image' | 'video';
  isLive?: boolean;
}

// ======================== DICTIONNAIRE DES LANGUES LOCALES ========================

export type DictionaryLanguage =
  | 'swahili'
  | 'kinyarwanda'
  | 'mashi'
  | 'kihavu'
  | 'kibembe'
  | 'kivira'
  | 'kifuliiru'
  | 'kinande'
  | 'kitembo'
  | 'kirega'
  | 'kihunde'
  | 'kinyanga'
  | 'kinyindu'
  | 'lingala'
  | 'kikongo'
  | 'tshiluba'
  | 'kibemba'
  | 'kiluba'
  | 'kitetela'
  | 'kisongye'
  | 'tshokwe'
  | 'kilunda'
  | 'kitabwa'
  | 'lomongo'
  | 'kiyaka'
  | 'kipende'
  | 'kiteke'
  | 'lokele'
  | 'mangbetu'
  | 'lugbara'
  | 'lendu'
  | 'pazande'
  | 'alur'
  | 'ngbandi'
  | 'ngbaka'
  | 'anglais';

export type DictionaryCategory =
  | 'salutations'
  | 'sante'
  | 'marche'
  | 'famille'
  | 'quotidien';

export type DictionaryStatus = 'en_attente' | 'valide';

export interface DictionaryEntry {
  id: string;
  frenchWord: string;
  meanings?: string[];
  sources?: Array<{ title: string; uri: string }>;
  language: DictionaryLanguage;
  translation: string;
  exampleSentence: string;
  category: DictionaryCategory;
  status: DictionaryStatus;
  proposedBy?: string;
  createdAt: string;
}

// ======================== CONJUGAISON DES VERBES ========================

export type ConjugationLanguage =
  | 'fr'
  | 'en'
  | 'swahili'
  | 'lingala'
  | 'kinyarwanda'
  | 'mashi'
  | 'kihavu'
  | 'kibembe'
  | 'kivira'
  | 'kifuliiru'
  | 'kinande'
  | 'kitembo'
  | 'kirega'
  | 'kihunde'
  | 'kinyanga'
  | 'kinyindu'
  | 'kikongo'
  | 'tshiluba'
  | 'kibemba'
  | 'kiluba'
  | 'kitetela'
  | 'kisongye'
  | 'tshokwe'
  | 'kilunda'
  | 'kitabwa'
  | 'lomongo'
  | 'kiyaka'
  | 'kipende'
  | 'kiteke'
  | 'lokele'
  | 'mangbetu'
  | 'lugbara'
  | 'lendu'
  | 'pazande'
  | 'alur'
  | 'ngbandi'
  | 'ngbaka';

export type FrenchMoodId =
  | 'indicatif'
  | 'subjonctif'
  | 'conditionnel'
  | 'imperatif'
  | 'infinitif'
  | 'participe'
  | 'gerondif';

export type EnglishMoodId =
  | 'indicative'
  | 'conditional'
  | 'subjunctive'
  | 'imperative'
  | 'non_finite';

export interface ConjugatedForm {
  pronoun: string;
  form: string;
  fullText: string;
}

export interface ConjugatedTense {
  id: string;
  name: string;
  category: 'simple' | 'compose';
  usageRule: string;
  example: string;
  forms: ConjugatedForm[];
}

export interface ConjugatedMood {
  id: string;
  name: string;
  description: string;
  tenses: ConjugatedTense[];
}

export interface VerbConjugationResult {
  infinitive: string;
  language: ConjugationLanguage;
  groupLabel: string;
  auxiliary?: 'avoir' | 'être';
  isPronominal?: boolean;
  isImpersonal?: boolean;
  translationEn?: string;
  translationFr?: string;
  notes: string[];
  moods: ConjugatedMood[];
  source: 'local' | 'online';
}

// ======================== TARIFS, ABONNEMENTS & PAIEMENTS ========================

export type SubscriptionPlanId = 'mensuel' | 'trimestriel' | 'annuel';
export type PaymentProvider = 'mpesa' | 'airtel' | 'orange' | 'afrimoney' | 'code';

export interface SubscriptionPlan {
  id: SubscriptionPlanId;
  name: string;
  durationDays: number;
  priceCdf: number;
  priceUsd: number;
  badge?: string;
  description: string;
  features: string[];
}

export interface PaymentReceipt {
  id: string;
  reference: string;
  studentId: string;
  phone: string;
  provider: PaymentProvider;
  kind: 'plan' | 'course';
  planId?: SubscriptionPlanId;
  courseId?: string;
  courseTitle?: string;
  amountCdf: number;
  amountUsd: number;
  status: 'paye';
  createdAt: string;
  expiresAt?: string;
  signature?: string;
}

export interface StudentEntitlement {
  activePlanId: SubscriptionPlanId | null;
  planExpiresAt: string | null;
  unlockedCourseIds: string[];
  receipts: PaymentReceipt[];
}

export interface AccessCodeItem {
  code: string;
  planId: SubscriptionPlanId;
  label: string;
  maxUses: number;
  usedCount: number;
  active: boolean;
  createdAt: string;
}
