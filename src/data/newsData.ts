import santeImg from '../assets/images/section_sante_1794742376989.jpg';
import langueImg from '../assets/images/section_langue_1794742377374.jpg';
import cultureImg from '../assets/images/section_culture_1794742378309.jpg';
import techImg from '../assets/images/section_technologie_1794742377885.jpg';
import { NewsArticle } from '../types/education';

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    sectionId: 'sante',
    title: 'Prévention du paludisme en RDC : renforcer l’usage des moustiquaires',
    summary:
      'Les campagnes communautaires en RDC rappellent l’importance de dormir sous moustiquaire imprégnée et d’éliminer les eaux stagnantes autour des parcelles en saison des pluies.',
    sourceName: 'Radio Okapi · Santé',
    sourceUrl: 'https://www.radiookapi.net',
    publishedLabel: 'Édition RDC · Santé',
    imageUrl: santeImg,
    mediaType: 'image',
  },
  {
    id: 'news-2',
    sectionId: 'technologie',
    title: 'Mobile Money en RDC : les bons réflexes contre les faux SMS',
    summary:
      'Les opérateurs télécoms sensibilisent les utilisateurs à vérifier leur solde réel par USSD et à ne jamais communiquer leur code PIN à un appelant inconnu.',
    sourceName: 'Actualité Numérique RDC',
    sourceUrl: 'https://www.radiookapi.net',
    publishedLabel: 'Édition RDC · Numérique',
    imageUrl: techImg,
    mediaType: 'image',
  },
  {
    id: 'news-3',
    sectionId: 'langue',
    title: 'Multilinguisme scolaire en RDC : lingala, swahili, kikongo, tshiluba et français',
    summary:
      'Plusieurs ateliers pédagogiques encouragent l’apprentissage progressif des langues nationales aux côtés du français et de l’anglais pour faciliter l’accès aux métiers.',
    sourceName: 'Éducation & Langues Congo',
    sourceUrl: 'https://www.unesco.org',
    publishedLabel: 'Édition RDC · Éducation',
    imageUrl: langueImg,
    mediaType: 'image',
  },
  {
    id: 'news-4',
    sectionId: 'culture',
    title: 'La rumba congolaise et les arts du raphia transmis aux jeunes générations',
    summary:
      'Des centres culturels de Kinshasa, Lubumbashi et Kananga organisent des rencontres autour du patrimoine musical et des motifs géométriques kuba.',
    sourceName: 'Patrimoine Culturel Congo',
    sourceUrl: 'https://www.unesco.org',
    publishedLabel: 'Édition RDC · Culture',
    imageUrl: cultureImg,
    mediaType: 'image',
  },
  {
    id: 'news-5',
    sectionId: 'sante',
    title: 'Eau potable et hygiène scolaire dans les provinces de la RDC',
    summary:
      'Les points de lavage des mains et la chloration de l’eau restent les gestes les plus efficaces pour protéger les élèves contre les maladies hydriques.',
    sourceName: 'Santé Publique RDC',
    sourceUrl: 'https://www.radiookapi.net',
    publishedLabel: 'Édition RDC · Santé',
    imageUrl: santeImg,
    mediaType: 'image',
  },
  {
    id: 'news-6',
    sectionId: 'culture',
    title: 'Bukavu, Goma et Uvira : valoriser les littératures orales de l’Est',
    summary:
      'Des cercles de lecture recueillent proverbes mashi, kibembe, kihavu et kifuliiru pour les transmettre aux collégiens et lycéens.',
    sourceName: 'Patrimoine Est RDC',
    sourceUrl: 'https://www.unesco.org',
    publishedLabel: 'Édition RDC · Culture',
    imageUrl: cultureImg,
    mediaType: 'image',
  },
  {
    id: 'news-7',
    sectionId: 'technologie',
    title: 'Économiser ses mégas et apprendre hors-ligne en RDC',
    summary:
      'Télécharger ses cours en mode léger permet aux étudiants de Kinshasa jusqu’aux territoires ruraux de réviser sans consommer de forfait mobile.',
    sourceName: 'Numérique Éducatif RDC',
    sourceUrl: 'https://www.radiookapi.net',
    publishedLabel: 'Édition RDC · Numérique',
    imageUrl: techImg,
    mediaType: 'image',
  },
  {
    id: 'news-8',
    sectionId: 'langue',
    title: 'Lecture et rédaction en français professionnel pour les jeunes diplômés',
    summary:
      'Rédiger un CV clair et maîtriser la conjugaison ouvrent davantage d’opportunités dans les entreprises et ONG en RDC.',
    sourceName: 'Éducation RDC',
    sourceUrl: 'https://www.unesco.org',
    publishedLabel: 'Édition RDC · Langues',
    imageUrl: langueImg,
    mediaType: 'image',
  },
];

export function getDailyOfflineNewsArticles(): NewsArticle[] {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor(
    (now.getTime() - startOfYear.getTime()) / (24 * 60 * 60 * 1000)
  );
  const shift = dayOfYear % NEWS_ARTICLES.length;
  return [...NEWS_ARTICLES.slice(shift), ...NEWS_ARTICLES.slice(0, shift)];
}
