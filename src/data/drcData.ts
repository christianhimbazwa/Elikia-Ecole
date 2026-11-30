import santeImg from '../assets/images/section_sante_1794742376989.jpg';
import langueImg from '../assets/images/section_langue_1794742377374.jpg';
import cultureImg from '../assets/images/section_culture_1794742378309.jpg';
import techImg from '../assets/images/section_technologie_1794742377885.jpg';
import { Course, Pathway, SectionId, SectionInfo } from '../types/education';

export const DRC_PROVINCES: string[] = [
  'Kinshasa',
  'Kongo-Central',
  'Nord-Kivu',
  'Sud-Kivu',
  'Haut-Katanga',
  'Lualaba',
  'Tshopo',
  'Ituri',
  'Kasaï',
  'Kasaï-Central',
  'Kasaï-Oriental',
  'Maniema',
  'Équateur',
  'Tanganyika',
  'Haut-Lomami',
  'Lomami',
  'Sankuru',
  'Kwango',
  'Kwilu',
  'Mai-Ndombe',
  'Mongala',
  'Nord-Ubangi',
  'Sud-Ubangi',
  'Tshuapa',
  'Bas-Uele',
  'Haut-Uele',
];

export const EDUCATION_LEVELS: string[] = [
  'Primaire',
  'Secondaire',
  'Humanités / Diplôme d’État',
  'Université / Supérieur',
  'Formation professionnelle / Autodidacte',
];

export const SECTIONS: SectionInfo[] = [
  {
    id: 'sante',
    title: 'Santé',
    tagline: 'Prévention, soins et vie familiale',
    description:
      'Premiers soins, hygiène de l’eau, nutrition, lutte contre le paludisme et santé de la mère et de l’enfant.',
    topics: [
      'Premiers soins',
      'Hygiène',
      'Nutrition',
      'Paludisme',
      'Mère et enfant',
      'Prévention',
    ],
    accentHex: '#157A52',
    surfaceTint: '#EAF4EE',
    textAccentClass: 'text-[#157A52]',
    bgAccentClass: 'bg-[#157A52]',
    borderAccentClass: 'border-[#157A52]',
    imagePath: santeImg,
    imageAlt:
      'Illustration d’une agente de santé congolaise présentant l’hygiène de l’eau et l’usage de la moustiquaire imprégnée',
  },
  {
    id: 'langue',
    title: 'Langue',
    tagline: 'Français, anglais et langues locales',
    description:
      'Maîtrisez le français, l’anglais et les langues des 26 provinces de la RDC (swahili, lingala, kikongo, tshiluba, kibembe, kivira, kifuliiru, kinyarwanda, mashi, kihavu, kinande, kibemba, kiluba, lomongo, pazande, alur…) avec leurs verbes dans tous les temps et modes.',
    topics: [
      'Français & Anglais',
      'Conjugaison & verbes',
      '26 Provinces (RDC)',
      'Kibembe & Kivira',
      'Swahili & Lingala',
    ],
    accentHex: '#B86B00',
    surfaceTint: '#FBF2E3',
    textAccentClass: 'text-[#9A5800]',
    bgAccentClass: 'bg-[#B86B00]',
    borderAccentClass: 'border-[#B86B00]',
    imagePath: langueImg,
    imageAlt:
      'Illustration d’apprenants congolais pratiquant le lingala, le swahili, le français et l’anglais ensemble',
  },
  {
    id: 'culture',
    title: 'Culture',
    tagline: '26 provinces, peuples, arts et citoyenneté',
    description:
      'Découvrez l’histoire de la RDC, ses 26 provinces, tous les peuples et ethnies correspondantes, les royaumes et traditions culturelles, la culture générale et la vie citoyenne.',
    topics: [
      '26 provinces',
      'Peuples & ethnies',
      'Arts & traditions',
      'Royaumes',
      'Citoyenneté',
    ],
    accentHex: '#A83B24',
    surfaceTint: '#FAECE9',
    textAccentClass: 'text-[#A83B24]',
    bgAccentClass: 'bg-[#A83B24]',
    borderAccentClass: 'border-[#A83B24]',
    imagePath: cultureImg,
    imageAlt:
      'Illustration du fleuve Congo au coucher du soleil avec une pirogue et des motifs géométriques kuba',
  },
  {
    id: 'technologie',
    title: 'Technologie',
    tagline: 'Numérique, Mobile Money et IA',
    description:
      'Bases du smartphone, sécurité en ligne, usage sûr de Mobile Money, outils d’IA et premiers pas en programmation.',
    topics: [
      'Bases du numérique',
      'Sécurité en ligne',
      'Outils IA',
      'Mobile Money',
      'Programmation débutant',
    ],
    accentHex: '#0B5CAD',
    surfaceTint: '#E9F2FB',
    textAccentClass: 'text-[#0B5CAD]',
    bgAccentClass: 'bg-[#0B5CAD]',
    borderAccentClass: 'border-[#0B5CAD]',
    imagePath: techImg,
    imageAlt:
      'Illustration de jeunes Congolais apprenant les compétences numériques sur téléphone et ordinateur',
  },
];

export const SECTION_MAP: Record<SectionId, SectionInfo> = {
  sante: SECTIONS[0],
  langue: SECTIONS[1],
  culture: SECTIONS[2],
  technologie: SECTIONS[3],
};

export const PATHWAYS: Pathway[] = [
  {
    id: 'path-sante',
    sectionId: 'sante',
    title: 'Parcours Protection Familiale',
    progressionLabel: 'Débutant → Compétent',
    goal: 'Savoir réagir aux urgences courantes, prévenir le paludisme et accompagner la santé maternelle et infantile.',
    courseIds: [
      'sante-premiers-soins',
      'sante-paludisme-hygiene',
      'sante-mere-enfant',
    ],
  },
  {
    id: 'path-langue',
    sectionId: 'langue',
    title: 'Parcours Langues de la RDC et des Échanges',
    progressionLabel: 'Débutant → Compétent',
    goal: 'Tenir une conversation courante en lingala et en swahili, et rédiger clairement en français et anglais.',
    courseIds: [
      'langue-lingala-quotidien',
      'langue-swahili-pratique',
      'langue-anglais-pratique',
      'langue-francais-anglais',
      'langue-conjugaison-complete',
      'langue-conjugaison-langues-locales',
      'langue-26-provinces-rdc',
    ],
  },
  {
    id: 'path-culture',
    sectionId: 'culture',
    title: 'Parcours Mémoire, Peuples et Citoyenneté Congolaise',
    progressionLabel: 'Débutant → Avancé',
    goal: 'Comprendre la géographie et l’histoire des 26 provinces, découvrir chaque peuple et ses traditions culturelles, et exercer sa citoyenneté.',
    courseIds: [
      'culture-histoire-geo',
      'culture-traditions-patrimoine',
      'culture-peuples-ouest-centre',
      'culture-peuples-nord-est-kivu',
      'culture-peuples-kasai-katanga',
      'culture-citoyennete',
    ],
  },
  {
    id: 'path-tech',
    sectionId: 'technologie',
    title: 'Parcours Autonomie Numérique',
    progressionLabel: 'Débutant → Compétent',
    goal: 'Maîtriser son téléphone sans gaspiller ses mégas, sécuriser Mobile Money, utiliser l’IA et coder ses premières lignes.',
    courseIds: [
      'tech-bases-securite',
      'tech-mobile-money',
      'tech-ia-programmation',
    ],
  },
];

export const COURSES: Course[] = [
  // ======================== SANTÉ ========================
  {
    id: 'sante-premiers-soins',
    sectionId: 'sante',
    title: 'Premiers soins et urgences domestiques',
    subtitle: 'Les bons gestes en attendant le centre de santé le plus proche.',
    level: 'Débutant',
    pathwayId: 'path-sante',
    estimatedMinutes: 12,
    isFree: true,
    lessons: [
      {
        id: 'sante-1-l1',
        title: 'Nettoyer une plaie et arrêter un saignement',
        durationMin: 4,
        summary: 'Éviter les infections grâce à des gestes simples avec de l’eau propre et du savon.',
        paragraphs: [
          'En cas de coupure ou d’écorchure à la maison, la première étape est de se laver soigneusement les mains avec de l’eau propre et du savon pendant au moins 20 secondes.',
          'Si la plaie saigne, appuyez fermement dessus avec un linge propre ou une compresse pendant 5 à 10 minutes sans retirer le linge trop tôt. Nettoyez ensuite avec de l’eau bouillie refroidie et du savon doux, puis couvrez avec un pansement propre.',
          'Évitez absolument d’appliquer de la terre, du dentifrice, de la cendre ou des poudres inconnues sur une plaie ouverte : cela favorise le tétanos et des infections graves.',
        ],
        keyPoints: [
          'Toujours laver ses mains avant de toucher une plaie.',
          'Comprimer fermement avec un tissu propre pour stopper le saignement.',
          'Ne jamais poser de terre, de cendre ou de dentifrice sur une blessure.',
        ],
        audioText:
          'Pour soigner une coupure, lavez d’abord vos mains à l’eau propre et au savon. Appuyez ensuite avec un linge propre pour arrêter le saignement, nettoyez doucement la plaie et protégez-la. Consultez un centre de santé si la plaie est profonde.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s1-1-1',
            question: 'Quel est le tout premier réflexe avant de soigner une plaie ?',
            options: [
              'Se laver les mains à l’eau propre et au savon',
              'Mettre un peu de cendre pour sécher le sang',
              'Attendre que le sang sèche tout seul',
            ],
            correctIndex: 0,
            explanation:
              'Des mains propres évitent d’introduire des microbes dangereux dans la plaie ouverte.',
          },
          {
            id: 'q-s1-1-2',
            question: 'Que faire si la blessure saigne abondamment ?',
            options: [
              'Passer de la pommade directement dessus',
              'Appuyer fermement avec un tissu propre pendant plusieurs minutes',
              'Verser de l’alcool brûlant sans arrêt',
            ],
            correctIndex: 1,
            explanation:
              'La compression directe avec un linge propre permet au sang de coaguler et d’arrêter l’hémorragie.',
          },
          {
            id: 'q-s1-1-3',
            question: 'Pourquoi faut-il éviter de mettre de la terre sur une coupure ?',
            options: [
              'Parce que cela tache les vêtements',
              'Parce que la terre contient des microbes pouvant causer le tétanos',
              'Parce que cela refroidit la peau',
            ],
            correctIndex: 1,
            explanation:
              'La terre et les poussières hébergent souvent la bactérie responsable du tétanos.',
          },
        ],
      },
      {
        id: 'sante-1-l2',
        title: 'Réagir face à une brûlure légère',
        durationMin: 4,
        summary: 'Refroidir immédiatement avec de l’eau et reconnaître quand consulter.',
        paragraphs: [
          'Face à une brûlure par eau chaude, huile de cuisson ou brasero (mbabula), le seul geste immédiat efficace est de faire couler de l’eau fraîche (non glacée) sur la zone brûlée pendant 15 minutes.',
          'Retirez doucement les bagues, bracelets ou vêtements qui ne collent pas à la peau avant que la zone ne gonfle. Ne percez jamais les cloques : la cloque protège la nouvelle peau en dessous.',
          'Consultez rapidement un centre de santé si la brûlure touche le visage, les mains, un jeune enfant ou dépasse la taille de la paume de la main.',
        ],
        keyPoints: [
          'Refroidir à l’eau propre pendant 15 minutes dès l’accident.',
          'Ne jamais percer les cloques ni appliquer d’huile ou de beurre.',
          'Consulter si la brûlure est étendue ou touche un enfant.',
        ],
        audioText:
          'En cas de brûlure, refroidissez immédiatement la peau sous l’eau fraîche pendant quinze minutes. Ne percez jamais les cloques et n’appliquez ni huile ni dentifrice.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s1-2-1',
            question: 'Combien de temps faut-il refroidir une brûlure avec de l’eau fraîche ?',
            options: ['30 secondes', 'Environ 15 minutes', 'Une nuit entière'],
            correctIndex: 1,
            explanation:
              'Refroidir 15 minutes permet de stopper la chaleur en profondeur et de limiter la douleur.',
          },
          {
            id: 'q-s1-2-2',
            question: 'Que faut-il faire si une cloque apparaît après une brûlure ?',
            options: [
              'La laisser intacte pour protéger la peau',
              'La percer avec une aiguille',
              'La frotter avec du sel',
            ],
            correctIndex: 0,
            explanation:
              'La cloque agit comme un pansement naturel stérile contre les infections.',
          },
          {
            id: 'q-s1-2-3',
            question: 'Quel produit est fortement déconseillé sur une brûlure fraîche ?',
            options: ['De l’eau propre tempérée', 'De l’huile de palme ou du beurre', 'Un linge propre après refroidissement'],
            correctIndex: 1,
            explanation:
              'Les corps gras retiennent la chaleur dans la peau et augmentent le risque d’infection.',
          },
        ],
      },
      {
        id: 'sante-1-l3',
        title: 'Fièvre et déshydratation : préparer la solution SRO',
        durationMin: 4,
        summary: 'Réhydrater rapidement un enfant ou un adulte en cas de diarrhée.',
        paragraphs: [
          'La diarrhée et les fortes fièvres font perdre beaucoup d’eau et de sels minéraux. Chez les jeunes enfants, la déshydratation peut devenir grave en quelques heures.',
          'Le meilleur traitement est le Sachet de Réhydratation Orale (SRO) disponible en pharmacie et dans les centres de santé : diluez 1 sachet dans exactement 1 litre d’eau potable ou bouillie refroidie.',
          'Donnez la solution par petites gorgées fréquentes à la tasse ou à la cuillère. Si l’enfant vomit tout, a les yeux très enfoncés ou ne réagit plus, rendez-vous immédiatement au centre de santé.',
        ],
        keyPoints: [
          'Un sachet de SRO se dilue toujours dans 1 litre d’eau potable.',
          'Donner à boire souvent, par petites quantités.',
          'Continuer l’allaitement maternel pour les nourrissons.',
        ],
        audioText:
          'La solution de réhydratation orale sauve des vies. Diluez un sachet dans un litre d’eau propre et donnez de petites gorgées régulières. Consultez vite si les signes s’aggravent.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s1-3-1',
            question: 'Dans quelle quantité d’eau potable faut-il diluer un sachet standard de SRO ?',
            options: ['Un demi-verre', '1 litre d’eau propre', '5 litres d’eau'],
            correctIndex: 1,
            explanation:
              'Un sachet standard est dosé précisément pour 1 litre d’eau potable.',
          },
          {
            id: 'q-s1-3-2',
            question: 'Comment administrer la solution SRO à un enfant qui a soif ?',
            options: [
              'Par petites gorgées ou cuillerées fréquentes',
              'Tout le litre en une seule fois',
              'Uniquement le soir',
            ],
            correctIndex: 0,
            explanation:
              'Les petites gorgées régulières évitent les vomissements et favorisent l’absorption.',
          },
          {
            id: 'q-s1-3-3',
            question: 'Quel signe doit amener immédiatement au centre de santé ?',
            options: [
              'L’enfant demande à jouer',
              'L’enfant vomit tout et semble très abattu',
              'L’enfant boit bien sa solution',
            ],
            correctIndex: 1,
            explanation:
              'Des vomissements répétés ou une grande fatigue sont des signes d’alerte nécessitant des soins médicaux urgents.',
          },
        ],
      },
    ],
  },
  {
    id: 'sante-paludisme-hygiene',
    sectionId: 'sante',
    title: 'Prévention du paludisme et hygiène de l’eau',
    subtitle: 'Protéger son foyer chaque nuit et rendre l’eau sûre à boire.',
    level: 'Débutant',
    pathwayId: 'path-sante',
    estimatedMinutes: 12,
    isFree: true,
    lessons: [
      {
        id: 'sante-2-l1',
        title: 'Bien utiliser la moustiquaire imprégnée (MILD)',
        durationMin: 4,
        summary: 'Comment installer et entretenir la moustiquaire contre le paludisme.',
        paragraphs: [
          'En RDC, le paludisme est transmis par la piqûre de moustiques femelles (Anophèles) qui piquent surtout la nuit. Dormir chaque nuit sous une Moustiquaire Imprégnée d’Insecticide à Longue Durée (MILD) réduit fortement les cas graves.',
          'Pour qu’elle soit efficace, bordez soigneusement les bords de la moustiquaire sous le matelas ou la natte avant de dormir, et vérifiez qu’il n’y a aucun trou.',
          'Lavez la moustiquaire doucement au savon simple (pas d’eau de Javel) et faites-la sécher à l’ombre, car le soleil direct dégrade l’insecticide protecteur.',
        ],
        keyPoints: [
          'Dormir sous moustiquaire toute l’année, surtout les femmes enceintes et les enfants.',
          'Bien border la moustiquaire et réparer les déchirures.',
          'Sécher la moustiquaire à l’ombre après lavage doux.',
        ],
        audioText:
          'La moustiquaire imprégnée protège toute la famille pendant la nuit. Bordez-la sous le matelas, réparez les petits trous et faites-la sécher à l’ombre après le lavage.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s2-1-1',
            question: 'À quel moment les moustiques qui transmettent le paludisme piquent-ils le plus ?',
            options: ['Uniquement à midi', 'Surtout la nuit', 'Seulement quand il pleut'],
            correctIndex: 1,
            explanation:
              'Les anophèles sont actifs principalement du coucher au lever du soleil.',
          },
          {
            id: 'q-s2-1-2',
            question: 'Où faut-il faire sécher une moustiquaire imprégnée après lavage ?',
            options: [
              'En plein soleil sur un fil métallique',
              'À l’ombre pour préserver l’insecticide',
              'Au-dessus du feu',
            ],
            correctIndex: 1,
            explanation:
              'Les rayons directs du soleil diminuent l’efficacité du produit imprégné.',
          },
          {
            id: 'q-s2-1-3',
            question: 'En cas de fièvre suspecte de paludisme, que faut-il faire avant de prendre des médicaments ?',
            options: [
              'Faire un test de dépistage (TDR ou goutte épaisse) au centre de santé',
              'Prendre un antibiotique au hasard',
              'Attendre une semaine sans rien faire',
            ],
            correctIndex: 0,
            explanation:
              'Seul un test confirme le paludisme et permet d’adapter le traitement.',
          },
        ],
      },
      {
        id: 'sante-2-l2',
        title: 'Assainir sa parcelle et éliminer les gîtes à moustiques',
        durationMin: 4,
        summary: 'Empêcher la reproduction des moustiques autour de la maison.',
        paragraphs: [
          'Les moustiques pondent leurs œufs dans les eaux stagnantes, même dans de tout petits récipients : vieux pneus, boîtes de conserve, flaques d’eau ou fûts non couverts.',
          'Une fois par semaine, inspectez votre parcelle avec la famille ou les voisins : videz ou retournez les récipients inutiles, couvrez hermétiquement les bidons d’eau et débouchez les caniveaux.',
          'Couper les hautes herbes autour des habitations réduit également les endroits humides où les moustiques se reposent pendant la journée.',
        ],
        keyPoints: [
          'Couvrir tous les réservoirs et bidons d’eau potable.',
          'Vider chaque semaine les objets qui retiennent l’eau de pluie.',
          'Entretenir les caniveaux et tailler les herbes autour de la maison.',
        ],
        audioText:
          'Moins d’eaux stagnantes autour de la maison signifie moins de moustiques. Couvrez les réserves d’eau et retournez les vieux récipients chaque semaine.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s2-2-1',
            question: 'Où les moustiques pondent-ils leurs œufs ?',
            options: [
              'Dans le sable sec',
              'Dans les eaux stagnantes (flaques, pneus, bidons ouverts)',
              'Dans les armoires fermées',
            ],
            correctIndex: 1,
            explanation:
              'Les larves de moustiques ont besoin d’eau calme pour se développer.',
          },
          {
            id: 'q-s2-2-2',
            question: 'Quel geste simple protège l’eau stockée dans la parcelle ?',
            options: [
              'Laisser le bidon ouvert la nuit',
              'Couvrir hermétiquement les bidons et fûts',
              'Placer les bidons sous la pluie',
            ],
            correctIndex: 1,
            explanation:
              'Un couvercle bien fermé empêche la ponte et garde l’eau propre.',
          },
          {
            id: 'q-s2-2-3',
            question: 'À quelle fréquence vérifier la parcelle contre les eaux stagnantes ?',
            options: ['Une fois par an', 'Chaque semaine', 'Jamais en saison sèche'],
            correctIndex: 1,
            explanation:
              'Le cycle de développement d’une larve dure environ une semaine.',
          },
        ],
      },
      {
        id: 'sante-2-l3',
        title: 'Rendre l’eau potable à la maison',
        durationMin: 4,
        summary: 'Ébullition, chloration et stockage sûr pour éviter les maladies hydriques.',
        paragraphs: [
          'Une eau claire en apparence peut contenir des microbes invisibles responsables du choléra, de la typhoïde ou des diarrhées. Avant de boire l’eau d’un puits, d’une source non protégée ou d’un réseau douteux, il faut la traiter.',
          'Deux méthodes fiables à la maison : faire bouillir l’eau jusqu’à gros bouillons pendant au moins 1 minute (puis la laisser refroidir couverte), ou utiliser des comprimés/solutions de chlore (type Aquatabs ou Sur’Eau) selon le dosage indiqué.',
          'Conservez ensuite l’eau traitée dans un bidon propre muni d’un couvercle et ne plongez jamais un gobelet tenu avec des mains non lavées directement dedans.',
        ],
        keyPoints: [
          'Une eau limpide n’est pas toujours potable.',
          'Bouillir à gros bouillons (1 min) ou chlorer selon le mode d’emploi.',
          'Verser l’eau avec un robinet ou une louche à long manche propre.',
        ],
        audioText:
          'Pour boire une eau sans danger, faites-la bouillir ou utilisez un désinfectant adapté. Conservez-la dans un récipient propre et fermé.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s2-3-1',
            question: 'Une eau transparente tirée d’un puits est-elle automatiquement potable ?',
            options: [
              'Oui, si elle n’a pas d’odeur',
              'Non, elle peut contenir des microbes invisibles',
              'Oui, le matin uniquement',
            ],
            correctIndex: 1,
            explanation:
              'Les bactéries et virus responsables des diarrhées ne sont pas visibles à l’œil nu.',
          },
          {
            id: 'q-s2-3-2',
            question: 'Quelle pratique contamine souvent l’eau déjà traitée ?',
            options: [
              'Fermer le bidon avec son bouchon',
              'Plonger un gobelet avec des doigts sales dans le seau',
              'Utiliser un bidon équipé d’un robinet',
            ],
            correctIndex: 1,
            explanation:
              'Les mains peuvent réintroduire des microbes dans l’eau propre.',
          },
          {
            id: 'q-s2-3-3',
            question: 'Quelle maladie évite-t-on en buvant de l’eau traitée et en se lavant les mains ?',
            options: ['Le choléra et la typhoïde', 'Les fractures', 'La myopie'],
            correctIndex: 0,
            explanation:
              'Les maladies hydriques se transmettent principalement par l’eau et les mains souillées.',
          },
        ],
      },
    ],
  },
  {
    id: 'sante-mere-enfant',
    sectionId: 'sante',
    title: 'Nutrition, santé de la mère et de l’enfant',
    subtitle: 'Suivi de grossesse, allaitement et alimentation équilibrée locale.',
    level: 'Intermédiaire',
    pathwayId: 'path-sante',
    estimatedMinutes: 14,
    isFree: false,
    lessons: [
      {
        id: 'sante-3-l1',
        title: 'Les consultations prénatales (CPN) pendant la grossesse',
        durationMin: 5,
        summary: 'Pourquoi réaliser au moins 4 visites prénatales au centre de santé.',
        paragraphs: [
          'Dès les premiers mois de grossesse, la consultation prénatale (CPN) permet de vérifier la santé de la maman et la bonne croissance du bébé. Il est recommandé d’effectuer au moins 4 CPN (voire davantage selon le suivi).',
          'Lors de ces visites, le personnel soignant contrôle la tension artérielle, donne du fer et de l’acide folique contre l’anémie, propose le traitement préventif contre le paludisme et vérifie la vaccination.',
          'Signes d’alerte à ne jamais attendre : saignements, maux de tête violents, gonflement soudain du visage et des mains, fièvre ou absence de mouvements du bébé.',
        ],
        keyPoints: [
          'Commencer les CPN dès le premier trimestre.',
          'Dormir sous moustiquaire et prendre les suppléments prescrits.',
          'Consulter en urgence face à tout signe de danger.',
        ],
        audioText:
          'Les visites prénatales protègent la maman et le bébé. Elles permettent de prévenir l’anémie, le paludisme et les complications à l’accouchement.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s3-1-1',
            question: 'Pourquoi prescrit-on du fer et de l’acide folique pendant la grossesse ?',
            options: [
              'Pour prévenir l’anémie et soutenir la croissance du bébé',
              'Pour faire dormir plus longtemps',
              'Pour remplacer les repas',
            ],
            correctIndex: 0,
            explanation:
              'Les besoins en fer augmentent fortement pendant la grossesse.',
          },
          {
            id: 'q-s3-1-2',
            question: 'Quel signe nécessite une consultation urgente chez une femme enceinte ?',
            options: [
              'Un léger appétit le matin',
              'Des saignements ou de violents maux de tête avec gonflements',
              'Une envie de boire de l’eau',
            ],
            correctIndex: 1,
            explanation:
              'Ces symptômes peuvent indiquer une complication sérieuse comme la pré-éclampsie.',
          },
          {
            id: 'q-s3-1-3',
            question: 'Où est-il le plus sûr d’accoucher ?',
            options: [
              'Dans une structure de santé avec du personnel qualifié',
              'Seule à la maison sans préparation',
              'En voyage sans dossier médical',
            ],
            correctIndex: 0,
            explanation:
              'La présence de personnel qualifié permet d’intervenir rapidement en cas d’urgence.',
          },
        ],
      },
      {
        id: 'sante-3-l2',
        title: 'L’allaitement maternel exclusif jusqu’à 6 mois',
        durationMin: 4,
        summary: 'Le lait maternel couvre tous les besoins en eau et nutriments du nourrisson.',
        paragraphs: [
          'Dès la première heure suivant la naissance, le premier lait épais et jaunâtre appelé colostrum est précieux : il transmet les premiers anticorps qui protègent le nouveau-né contre les infections.',
          'De la naissance à 6 mois révolus, le lait maternel seul suffit : il contient déjà plus de 80 % d’eau. Donner de l’eau non bouillie ou des bouillies trop tôt expose le bébé aux diarrhées et réduit sa prise de poids.',
          'À partir de 6 mois, on introduit progressivement des bouillies enrichies (farine de maïs/soja, purée de courge, haricots écrasés, fruits mûrs) tout en poursuivant l’allaitement.',
        ],
        keyPoints: [
          'Donner le colostrum dès la première heure de vie.',
          'Allaitement exclusif (sans eau ni tisane) de 0 à 6 mois.',
          'Diversification progressive et variée à partir de 6 mois.',
        ],
        audioText:
          'Jusqu’à six mois, le lait maternel suffit entièrement à nourrir et hydrater le bébé. Le premier lait, le colostrum, renforce ses défenses naturelles.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s3-2-1',
            question: 'Qu’est-ce que le colostrum ?',
            options: [
              'Une eau sucrée préparée après la naissance',
              'Le premier lait maternel riche en anticorps protecteurs',
              'Un médicament acheté en pharmacie',
            ],
            correctIndex: 1,
            explanation:
              'Le colostrum protège immédiatement le nouveau-né contre de nombreuses infections.',
          },
          {
            id: 'q-s3-2-2',
            question: 'Faut-il donner de l’eau supplémentaire à un bébé de 3 mois nourri au sein ?',
            options: [
              'Non, le lait maternel hydrate déjà complètement le bébé',
              'Oui, après chaque tétée',
              'Oui, avec du sucre',
            ],
            correctIndex: 0,
            explanation:
              'Le lait maternel contient toute l’eau nécessaire au nourrisson jusqu’à 6 mois.',
          },
          {
            id: 'q-s3-2-3',
            question: 'À quel âge commence-t-on les aliments solides en complément du lait ?',
            options: ['À 2 mois', 'À 6 mois', 'À 2 ans'],
            correctIndex: 1,
            explanation:
              'À 6 mois, le système digestif du bébé est prêt pour des purées et bouillies enrichies.',
          },
        ],
      },
      {
        id: 'sante-3-l3',
        title: 'Composer des repas équilibrés avec les aliments locaux',
        durationMin: 5,
        summary: 'Associer énergie, construction et protection à partir des marchés congolais.',
        paragraphs: [
          'Bien manger ne signifie pas acheter des produits importés chers. Les marchés de la RDC offrent tous les aliments nécessaires si l’on associe 3 familles dans l’assiette :',
          '1) Les aliments d’énergie : manioc (fufu, chikwangue), maïs, riz, banane plantain, patate douce. 2) Les aliments de construction (protéines) : haricots (madesu), soja, arachides, poisson (thomson, makayabu, fretins ndakala), œufs ou viande. 3) Les aliments de protection (vitamines) : feuilles vertes (pondu, bitekuteku, lenga-lenga), tomates, mangues, papayes, oranges.',
          'Pour les enfants en croissance, ajouter une cuillerée d’huile de palme rouge ou de pâte d’arachide dans la bouillie augmente fortement l’apport énergétique et en vitamine A.',
        ],
        keyPoints: [
          'Associer féculent + protéine (haricots, poisson, soja) + légumes/fruits.',
          'Les feuilles vertes locales (pondu, bitekuteku) sont riches en fer et vitamines.',
          'Varier les couleurs dans l’assiette protège toute la famille.',
        ],
        audioText:
          'Une assiette équilibrée associe trois forces : énergie avec le manioc ou le maïs, construction avec les haricots, le soja ou le poisson, et protection avec le pondu, le lenga-lenga et les fruits.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-s3-3-1',
            question: 'Lequel de ces aliments apporte surtout des protéines de construction ?',
            options: ['Les haricots (madesu) et le poisson', 'Le sucre blanc', 'L’eau gazeuse'],
            correctIndex: 0,
            explanation:
              'Les légumineuses (haricots, soja, arachides) et le poisson sont d’excellentes sources de protéines.',
          },
          {
            id: 'q-s3-3-2',
            question: 'Pourquoi les légumes feuilles comme le bitekuteku ou le pondu sont-ils précieux ?',
            options: [
              'Ils apportent vitamines et minéraux protecteurs',
              'Ils remplacent l’eau potable',
              'Ils servent uniquement à décorer le plat',
            ],
            correctIndex: 0,
            explanation:
              'Les légumes-feuilles apportent vitamines, fibres et minéraux essentiels à l’immunité.',
          },
          {
            id: 'q-s3-3-3',
            question: 'Comment enrichir simplement la bouillie d’un jeune enfant ?',
            options: [
              'Avec de la farine de soja ou de la pâte d’arachide',
              'Avec uniquement de l’eau chaude',
              'Avec beaucoup de piment',
            ],
            correctIndex: 0,
            explanation:
              'Le soja et l’arachide ajoutent protéines et énergie indispensables à la croissance.',
          },
        ],
      },
    ],
  },

  // ======================== LANGUE ========================
  {
    id: 'langue-lingala-quotidien',
    sectionId: 'langue',
    title: 'Lingala du quotidien et des échanges',
    subtitle: 'Saluer, se présenter, compter et négocier au marché avec assurance.',
    level: 'Débutant',
    pathwayId: 'path-langue',
    estimatedMinutes: 12,
    isFree: true,
    lessons: [
      {
        id: 'langue-1-l1',
        title: 'Saluer et prendre des nouvelles en lingala',
        durationMin: 4,
        summary: 'Les formules essentielles de politesse à Kinshasa et le long du fleuve.',
        paragraphs: [
          'En lingala, la salutation la plus courante et chaleureuse est « Mbote ! » (Bonjour / Salut). Pour demander « Comment vas-tu ? », on dit « Ozali malamu ? » (ou simplement « Sango nini ? » = Quelles nouvelles ?).',
          'Pour répondre positivement, on dit : « Nazali malamu, matondo » (Je vais bien, merci) ou « Malamu mingi » (Très bien). Pour dire au revoir, on utilise « Kende malamu » (Bon retour / Va bien) ou « Tokomona na sima » (À tout à l’heure).',
          'Parler avec respect à un aîné inclut souvent le titre « Tata » (Monsieur / Papa) ou « Mama » (Madame / Maman) : « Mbote Mama », « Matondo mingi Tata ».',
        ],
        keyPoints: [
          'Mbote = Bonjour / Salut.',
          'Ozali malamu ? = Comment vas-tu ? · Nazali malamu = Je vais bien.',
          'Matondo / Matondo mingi = Merci / Merci beaucoup.',
        ],
        audioText:
          'Mbote ! Ozali malamu ? Nazali malamu, matondo mingi. Sango nini ? Kende malamu, tokomona lobi.',
        audioLang: 'lingala',
        quiz: [
          {
            id: 'q-l1-1-1',
            question: 'Que signifie « Matondo mingi » en lingala ?',
            options: ['Bonjour à tous', 'Merci beaucoup', 'Quel est ton nom ?'],
            correctIndex: 1,
            explanation: '« Matondo » veut dire merci et « mingi » signifie beaucoup.',
          },
          {
            id: 'q-l1-1-2',
            question: 'Comment demander « Comment vas-tu ? » en lingala ?',
            options: ['Ozali malamu ?', 'Kombo na yo nani ?', 'Talo boni ?'],
            correctIndex: 0,
            explanation: '« Ozali malamu ? » demande littéralement si la personne va bien.',
          },
          {
            id: 'q-l1-1-3',
            question: 'Quelle réponse convient après « Ozali malamu ? »',
            options: [
              'Nazali malamu, matondo',
              'Nafandi na Goma',
              'Oyo ezali mayi',
            ],
            correctIndex: 0,
            explanation: '« Nazali malamu, matondo » signifie « Je vais bien, merci ».',
          },
        ],
      },
      {
        id: 'langue-1-l2',
        title: 'Se présenter et parler de sa ville',
        durationMin: 4,
        summary: 'Dire son nom, sa provenance et poser des questions simples.',
        paragraphs: [
          'Pour dire votre nom en lingala : « Kombo na ngai ezali… » (Mon nom est…). Pour demander le nom de quelqu’un : « Kombo na yo nani ? ».',
          'Pour parler d’où l’on habite : « Nafandi na Kinshasa » (J’habite à Kinshasa) ou « Nauti na Kisangani » (Je viens de Kisangani).',
          'Deux mots très utiles pour continuer l’échange : « Nalingi koyekola » (Je veux apprendre) et « Loba malembe » (Parle lentement, s’il te plaît).',
        ],
        keyPoints: [
          'Kombo na ngai ezali… = Mon nom est…',
          'Nafandi na… = J’habite à…',
          'Loba malembe = Parle doucement / lentement.',
        ],
        audioText:
          'Mbote, kombo na ngai ezali Amani. Nafandi na Kinshasa. Kombo na yo nani ? Nalingi koyekola lingala.',
        audioLang: 'lingala',
        quiz: [
          {
            id: 'q-l1-2-1',
            question: 'Comment dit-on « Mon nom est… » en lingala ?',
            options: [
              'Kombo na ngai ezali…',
              'Nafandi na…',
              'Sango nini…',
            ],
            correctIndex: 0,
            explanation: '« Kombo » = nom, « na ngai » = mon/à moi, « ezali » = est.',
          },
          {
            id: 'q-l1-2-2',
            question: 'Que demande-t-on avec « Kombo na yo nani ? »',
            options: [
              'Où habites-tu ?',
              'Comment t’appelles-tu ?',
              'Quel âge as-tu ?',
            ],
            correctIndex: 1,
            explanation: '« Na yo » signifie « ton/à toi » et « nani » signifie « qui/quel ».',
          },
          {
            id: 'q-l1-2-3',
            question: 'Si votre interlocuteur parle trop vite, que pouvez-vous dire ?',
            options: ['Loba malembe', 'Kende malamu', 'Malamu mingi'],
            correctIndex: 0,
            explanation: '« Loba » = parle, « malembe » = doucement/lentement.',
          },
        ],
      },
      {
        id: 'langue-1-l3',
        title: 'Acheter au marché (zando) : prix et quantités',
        durationMin: 4,
        summary: 'Demander le prix, compter et remercier un commerçant.',
        paragraphs: [
          'Au marché (« zando »), pour demander « C’est combien ? », on dit : « Ezali talo boni ? » ou simplement « Boni ? ». Si c’est un peu cher, on peut dire avec le sourire : « Talo ezali makasi, kitisa mwa moke » (Le prix est élevé, baisse un peu).',
          'Les premiers nombres en lingala : 1 = moko, 2 = mibale, 3 = misato, 4 = minei, 5 = mitano, 10 = zomi.',
          'Pour dire « Je veux acheter du pain / de l’eau » : « Nalingi kosomba mapa / mayi ».',
        ],
        keyPoints: [
          'Zando = marché · Talo boni ? = Combien ça coûte ?',
          'Moko (1), mibale (2), misato (3), minei (4), mitano (5).',
          'Kitisa mwa moke = Baisse un peu le prix.',
        ],
        audioText:
          'Mbote Mama, oyo ezali talo boni ? Nalingi kosomba mapa mibale na mayi moko. Matondo mingi.',
        audioLang: 'lingala',
        quiz: [
          {
            id: 'q-l1-3-1',
            question: 'Que signifie « Ezali talo boni ? » au marché ?',
            options: ['C’est combien ?', 'Où est la sortie ?', 'Quelle heure est-il ?'],
            correctIndex: 0,
            explanation: '« Talo » signifie prix/valeur et « boni » signifie combien.',
          },
          {
            id: 'q-l1-3-2',
            question: 'Comment dit-on le chiffre 3 en lingala ?',
            options: ['Mibale', 'Misato', 'Mitano'],
            correctIndex: 1,
            explanation: '1 = moko, 2 = mibale, 3 = misato, 4 = minei, 5 = mitano.',
          },
          {
            id: 'q-l1-3-3',
            question: 'Que veut dire « Nalingi kosomba mayi » ?',
            options: [
              'Je veux vendre des fruits',
              'Je veux acheter de l’eau',
              'Je cherche le marché',
            ],
            correctIndex: 1,
            explanation: '« Kosomba » = acheter et « mayi » = eau.',
          },
        ],
      },
    ],
  },
  {
    id: 'langue-swahili-pratique',
    sectionId: 'langue',
    title: 'Swahili pratique pour l’Est et les affaires',
    subtitle: 'Maîtriser les bases du kiswahili parlé au Kivu, en Ituri et au Katanga.',
    level: 'Débutant',
    pathwayId: 'path-langue',
    estimatedMinutes: 12,
    isFree: true,
    lessons: [
      {
        id: 'langue-2-l1',
        title: 'Salutations respectueuses en kiswahili',
        durationMin: 4,
        summary: 'Habari, jambo et shikamoo pour échanger avec respect.',
        paragraphs: [
          'Le swahili est parlé de Goma à Bukavu, Bunia, Kisangani jusqu’à Lubumbashi. La salutation universelle amicale est « Jambo ! » ou « Habari ? » (Quelles nouvelles ?). On répond : « Nzuri ! » (Bien !) ou « Salama » (En paix).',
          'Pour demander « Comment vas-tu ? » : « Habari yako ? » (ou « Hujambo ? » -> réponse « Sijambo ! »). Avec une personne âgée ou un parent, on utilise la marque de grand respect : « Shikamoo » -> réponse « Marahaba ».',
          'Pour dire merci : « Asante » ou « Asante sana » (Merci beaucoup). Au revoir : « Kwaheri ».',
        ],
        keyPoints: [
          'Habari yako ? = Comment vas-tu ? · Nzuri sana = Très bien.',
          'Shikamoo / Marahaba = Salutation respectueuse aux aînés.',
          'Asante sana = Merci beaucoup · Kwaheri = Au revoir.',
        ],
        audioText:
          'Jambo ! Habari yako ? Nzuri sana, asante. Karibu nyumbani. Kwaheri, tutaonana kesho.',
        audioLang: 'swahili',
        quiz: [
          {
            id: 'q-l2-1-1',
            question: 'Quelle réponse simple donne-t-on à « Habari yako ? » quand tout va bien ?',
            options: ['Nzuri, asante', 'Kwaheri', 'Shikamoo'],
            correctIndex: 0,
            explanation: '« Nzuri » signifie bien/bon et « asante » signifie merci.',
          },
          {
            id: 'q-l2-1-2',
            question: 'Que répond une personne aînée lorsqu’on lui dit « Shikamoo » ?',
            options: ['Karibu', 'Marahaba', 'Hapana'],
            correctIndex: 1,
            explanation: '« Marahaba » est la réponse traditionnelle de bénédiction à « Shikamoo ».',
          },
          {
            id: 'q-l2-1-3',
            question: 'Que signifie « Asante sana » ?',
            options: ['Excusez-moi', 'Merci beaucoup', 'À bientôt'],
            correctIndex: 1,
            explanation: '« Sana » renforce le mot précédent : merci beaucoup.',
          },
        ],
      },
      {
        id: 'langue-2-l2',
        title: 'Se présenter et dire bienvenue (Karibu)',
        durationMin: 4,
        summary: 'Créer le lien dès la première rencontre.',
        paragraphs: [
          'Pour accueillir quelqu’un chaleureusement en swahili, on dit « Karibu ! » (Bienvenue / Entre). Si plusieurs personnes arrivent : « Karibuni ! ».',
          'Pour se présenter : « Jina langu ni… » (Mon nom est…). Pour demander le nom : « Jina lako ni nani ? ». Pour dire où l’on habite : « Ninaishi Goma » ou « Ninatoka Lubumbashi » (Je viens de Lubumbashi).',
          'En cas de besoin : « Tafadhali » signifie « S’il vous plaît » et « Samahani » signifie « Pardon / Excusez-moi ».',
        ],
        keyPoints: [
          'Karibu = Bienvenue · Tafadhali = S’il vous plaît.',
          'Jina langu ni… = Je m’appelle…',
          'Samahani = Excusez-moi / Pardon.',
        ],
        audioText:
          'Karibu ! Jina langu ni Chantal. Ninaishi Bukavu. Jina lako ni nani ? Tafadhali, sema polepole.',
        audioLang: 'swahili',
        quiz: [
          {
            id: 'q-l2-2-1',
            question: 'Que veut dire le mot « Karibu » ?',
            options: ['Au revoir', 'Bienvenue', 'Attention'],
            correctIndex: 1,
            explanation: '« Karibu » est le mot d’accueil chaleureux par excellence en swahili.',
          },
          {
            id: 'q-l2-2-2',
            question: 'Comment dit-on « S’il vous plaît » en swahili ?',
            options: ['Tafadhali', 'Kwaheri', 'Sawa'],
            correctIndex: 0,
            explanation: '« Tafadhali » exprime une demande polie.',
          },
          {
            id: 'q-l2-2-3',
            question: 'Comment traduire « Jina langu ni Patrick » ?',
            options: [
              'Mon frère s’appelle Patrick',
              'Mon nom est Patrick',
              'J’habite chez Patrick',
            ],
            correctIndex: 1,
            explanation: '« Jina » = nom, « langu » = mon, « ni » = est.',
          },
        ],
      },
      {
        id: 'langue-2-l3',
        title: 'Chiffres et échanges commerciaux (Soko)',
        durationMin: 4,
        summary: 'Compter de 1 à 10 et demander un prix au marché.',
        paragraphs: [
          'Les chiffres de 1 à 5 en swahili : 1 = moja, 2 = mbili, 3 = tatu, 4 = nne, 5 = tano. Et 10 = kumi.',
          'Au marché (« sokoni »), pour demander le prix : « Ni bei gani ? » ou « Pesa ngapi ? » (Combien d’argent ?).',
          'Pour accepter un accord : « Sawa » (D’accord) ou « Ndiyo » (Oui). Pour refuser poliment : « Hapana, asante » (Non, merci).',
        ],
        keyPoints: [
          'Moja (1), mbili (2), tatu (3), nne (4), tano (5), kumi (10).',
          'Ni bei gani ? = Quel est le prix ?',
          'Sawa = D’accord · Hapana = Non.',
        ],
        audioText:
          'Samahani mama, hii ni bei gani ? Ninataka vitabu viwili. Sawa, asante sana.',
        audioLang: 'swahili',
        quiz: [
          {
            id: 'q-l2-3-1',
            question: 'Comment dit-on le nombre 5 en swahili ?',
            options: ['Tatu', 'Nne', 'Tano'],
            correctIndex: 2,
            explanation: 'Moja (1), mbili (2), tatu (3), nne (4), tano (5).',
          },
          {
            id: 'q-l2-3-2',
            question: 'Quelle question pose-t-on pour connaître le prix d’un article ?',
            options: ['Ni bei gani ?', 'Unaenda wapi ?', 'Saa ngapi ?'],
            correctIndex: 0,
            explanation: '« Bei » signifie prix et « gani » signifie quel.',
          },
          {
            id: 'q-l2-3-3',
            question: 'Que signifie « Sawa » dans une conversation ?',
            options: ['Jamais', 'D’accord / C’est bon', 'Trop cher'],
            correctIndex: 1,
            explanation: '« Sawa » confirme un accord ou indique que tout va bien.',
          },
        ],
      },
    ],
  },
  {
    id: 'langue-francais-anglais',
    sectionId: 'langue',
    title: 'Français professionnel et bases d’anglais',
    subtitle: 'Rédiger un message clair et maîtriser les bases de l’anglais professionnel.',
    level: 'Intermédiaire',
    pathwayId: 'path-langue',
    estimatedMinutes: 14,
    isFree: false,
    lessons: [
      {
        id: 'langue-3-l1',
        title: 'Écrire un message ou un e-mail professionnel en français',
        durationMin: 5,
        summary: 'Structure claire pour postuler, contacter un partenaire ou un client.',
        paragraphs: [
          'Un message professionnel efficace sur WhatsApp ou par e-mail va droit au but en restant poli. Il suit 4 étapes : 1) Objet ou formule d’appel (« Bonjour Madame / Monsieur »), 2) Raison du message en une phrase claire, 3) Détails essentiels (dates, lieu, montant ou disponibilité), 4) Formule de politesse (« Cordialement », suivi de votre nom complet et numéro).',
          'Évitez les abréviations familières (« bjr », « slt », « cv ») dans un cadre professionnel ou académique : écrire les mots en entier inspire immédiatement confiance.',
          'Relisez toujours les noms propres, les chiffres et la date avant d’appuyer sur Envoyer.',
        ],
        keyPoints: [
          'Toujours commencer par une salutation complète.',
          'Énoncer l’objectif dès la première phrase.',
          'Signer avec son nom complet et son contact.',
        ],
        audioText:
          'Un bon message professionnel commence par une salutation polie, explique son objectif dès la première phrase, reste court sans abréviations et se termine par votre nom.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-l3-1-1',
            question: 'Quelle formulation est la plus adaptée pour contacter un employeur ?',
            options: [
              'Slt boss cv ? g un dossier',
              'Bonjour Madame, je vous écris au sujet de l’offre de stage.',
              'Réponds vite svp',
            ],
            correctIndex: 1,
            explanation:
              'Un ton poli sans abréviations montre votre sérieux et votre respect.',
          },
          {
            id: 'q-l3-1-2',
            question: 'Que faut-il vérifier en priorité avant d’envoyer un message important ?',
            options: [
              'L’orthographe des noms, les dates et les chiffres',
              'Le nombre d’émojis ajoutés',
              'La couleur du téléphone',
            ],
            correctIndex: 0,
            explanation:
              'Une erreur de date, de numéro ou de nom peut faire manquer une opportunité.',
          },
          {
            id: 'q-l3-1-3',
            question: 'Pourquoi signer son message avec son nom complet ?',
            options: [
              'Pour que le destinataire sache immédiatement qui écrit',
              'Pour allonger le texte inutilement',
              'C’est réservé aux lettres papier',
            ],
            correctIndex: 0,
            explanation:
              'Beaucoup de contacts ne connaissent pas encore votre numéro ou adresse.',
          },
        ],
      },
      {
        id: 'langue-3-l2',
        title: 'Premiers dialogues en anglais utile',
        durationMin: 4,
        summary: 'Se présenter et poser des questions simples en anglais.',
        paragraphs: [
          'L’anglais ouvre de nombreuses portes dans le commerce transfrontalier (avec l’Ouganda, le Rwanda, la Zambie ou le Kenya) et dans la technologie.',
          'Formules de base : « Good morning » (Bonjour le matin), « Good afternoon » (Bonjour l’après-midi), « My name is… » (Je m’appelle…), « I live in Democratic Republic of Congo » (J’habite en RDC).',
          'Questions utiles : « How can I help you ? » (Comment puis-je vous aider ?), « How much is this ? » (Combien coûte ceci ?), « Please, speak slowly » (Parlez lentement, s’il vous plaît).',
        ],
        keyPoints: [
          'Good morning / Good afternoon = Bonjour.',
          'My name is… = Je m’appelle… · Nice to meet you = Enchanté.',
          'How much is this ? = Combien coûte ceci ?',
        ],
        audioText:
          'Good morning! My name is Amani. Nice to meet you. How much is this book? Thank you very much.',
        audioLang: 'en-US',
        quiz: [
          {
            id: 'q-l3-2-1',
            question: 'Que signifie « Nice to meet you » en anglais ?',
            options: ['À demain', 'Enchanté(e) de faire votre connaissance', 'Combien ça coûte ?'],
            correctIndex: 1,
            explanation: 'On emploie « Nice to meet you » lors d’une première rencontre.',
          },
          {
            id: 'q-l3-2-2',
            question: 'Comment demander le prix d’un objet en anglais ?',
            options: ['Where are you from ?', 'How much is this ?', 'What time is it ?'],
            correctIndex: 1,
            explanation: '« How much » sert à demander un prix ou une quantité.',
          },
          {
            id: 'q-l3-2-3',
            question: 'Comment demander à quelqu’un de parler plus lentement ?',
            options: [
              'Please, speak slowly',
              'Good evening',
              'See you soon',
            ],
            correctIndex: 0,
            explanation: '« Speak » = parler, « slowly » = lentement.',
          },
        ],
      },
      {
        id: 'langue-3-l3',
        title: 'Comprendre les annonces et consignes bilingues',
        durationMin: 5,
        summary: 'Mots-clés fréquents sur les applications, logiciels et documents.',
        paragraphs: [
          'Sur Internet et dans les applications numériques, beaucoup de boutons sont parfois en anglais. En connaître une dizaine facilite la vie.',
          'Repères essentiels : « Sign up » = S’inscrire, « Log in » = Se connecter, « Settings » = Paramètres, « Download » = Télécharger, « Save » = Enregistrer, « Search » = Rechercher, « Submit » = Envoyer / Valider.',
          'Pour le travail collaboratif : « Deadline » = Date limite, « Meeting » = Réunion, « Attachment » = Pièce jointe.',
        ],
        keyPoints: [
          'Sign up (S’inscrire) ≠ Log in (Se connecter).',
          'Download (Télécharger) · Save (Enregistrer) · Settings (Paramètres).',
          'Deadline = Date limite de remise.',
        ],
        audioText:
          'Retenez ces mots utiles sur les logiciels : Sign up pour s’inscrire, Log in pour se connecter, Download pour télécharger et Save pour enregistrer.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-l3-3-1',
            question: 'Que signifie le bouton « Download » sur une page web ?',
            options: ['Supprimer', 'Télécharger', 'Fermer la session'],
            correctIndex: 1,
            explanation: '« Download » permet d’enregistrer un fichier sur votre appareil.',
          },
          {
            id: 'q-l3-3-2',
            question: 'Quelle différence entre « Sign up » et « Log in » ?',
            options: [
              'Sign up crée un nouveau compte ; Log in ouvre un compte existant',
              'C’est exactement la même chose',
              'Log in sert à effacer son compte',
            ],
            correctIndex: 0,
            explanation:
              '« Sign up » correspond à l’inscription initiale et « Log in » à la connexion.',
          },
          {
            id: 'q-l3-3-3',
            question: 'Dans un projet, qu’est-ce qu’une « Deadline » ?',
            options: [
              'Une pause café',
              'La date limite à respecter',
              'Un mot de passe',
            ],
            correctIndex: 1,
            explanation: '« Deadline » désigne l’échéance finale pour rendre un travail.',
          },
        ],
      },
    ],
  },
  {
    id: 'langue-anglais-pratique',
    sectionId: 'langue',
    title: 'Anglais pratique pour débutants',
    subtitle: 'Se présenter, compter, acheter au marché, parler santé et travail en anglais.',
    level: 'Débutant',
    pathwayId: 'path-langue',
    estimatedMinutes: 18,
    isFree: true,
    lessons: [
      {
        id: 'langue-en-l1',
        title: 'Salutations et présentations (Greetings)',
        durationMin: 4,
        summary: 'Dire bonjour selon le moment de la journée, se présenter et remercier.',
        paragraphs: [
          'En anglais, la salutation change selon l’heure : « Good morning » (du matin jusqu’à midi), « Good afternoon » (l’après-midi) et « Good evening » (le soir). Entre amis, on dit simplement « Hello » ou « Hi ».',
          'Pour vous présenter : « My name is… » (Je m’appelle…), « I come from Congo » (Je viens du Congo), « Nice to meet you » (Enchanté de faire votre connaissance).',
          'Mots de politesse indispensables : « Please » (S’il vous plaît), « Thank you very much » (Merci beaucoup), « You are welcome » (De rien) et « Excuse me » (Excusez-moi).',
        ],
        keyPoints: [
          'Good morning (matin) · Good afternoon (après-midi) · Good evening (soir).',
          'My name is… = Je m’appelle… · How are you? = Comment allez-vous ?',
          'Please = S’il vous plaît · Thank you = Merci.',
        ],
        audioText:
          'Good morning! Hello, my name is Amani. I am fine, thank you. Nice to meet you. Please, speak slowly. Thank you very much.',
        audioLang: 'en-US',
        quiz: [
          {
            id: 'q-en-1-1',
            question: 'Quelle salutation utilise-t-on le matin en anglais ?',
            options: ['Good night', 'Good morning', 'Good evening'],
            correctIndex: 1,
            explanation: '« Good morning » s’emploie le matin ; « Good night » sert à dire bonne nuit avant de dormir.',
          },
          {
            id: 'q-en-1-2',
            question: 'Comment dit-on « Je m’appelle… » en anglais ?',
            options: ['My name is…', 'How are you?', 'You are welcome'],
            correctIndex: 0,
            explanation: '« My name is » signifie littéralement « Mon nom est ».',
          },
          {
            id: 'q-en-1-3',
            question: 'Que répond-on à quelqu’un qui vous dit « Thank you » ?',
            options: ['Excuse me', 'I am sorry', 'You are welcome'],
            correctIndex: 2,
            explanation: '« You are welcome » veut dire « De rien / Je vous en prie ».',
          },
        ],
      },
      {
        id: 'langue-en-l2',
        title: 'Nombres, prix et achats au marché',
        durationMin: 5,
        summary: 'Compter de 1 à 10, demander un prix et payer en anglais.',
        paragraphs: [
          'Les chiffres de base en anglais : 1 = One, 2 = Two, 3 = Three, 4 = Four, 5 = Five, 6 = Six, 7 = Seven, 8 = Eight, 9 = Nine, 10 = Ten.',
          'Au marché ou dans une boutique : « How much is this? » (Combien coûte ceci ?), « I want to buy… » (Je veux acheter…), « It is expensive » (C’est cher), « Do you have change? » (Avez-vous la monnaie ?).',
          'Pour conclure un achat poliment : « Can I pay now? » (Puis-je payer maintenant ?) et « Thank you, goodbye! ».',
        ],
        keyPoints: [
          '1 One · 2 Two · 3 Three · 4 Four · 5 Five · 10 Ten.',
          'How much is this? = Combien coûte ceci ?',
          'Buy = Acheter · Sell = Vendre · Price = Prix.',
        ],
        audioText:
          'One, two, three, four, five, ten. Excuse me, how much is this book? I want to buy two notebooks, please. Here is your change.',
        audioLang: 'en-US',
        quiz: [
          {
            id: 'q-en-2-1',
            question: 'Comment demande-t-on « Combien coûte ceci ? » en anglais ?',
            options: ['Where is the school?', 'How much is this?', 'What is your name?'],
            correctIndex: 1,
            explanation: '« How much is this? » permet de demander le prix d’un article.',
          },
          {
            id: 'q-en-2-2',
            question: 'Que signifie le verbe « to buy » ?',
            options: ['Vendre', 'Acheter', 'Attendre'],
            correctIndex: 1,
            explanation: '« Buy » signifie acheter, tandis que « Sell » signifie vendre.',
          },
          {
            id: 'q-en-2-3',
            question: 'Comment dit-on les nombres 3 et 5 en anglais ?',
            options: ['Two and Four', 'Three and Five', 'One and Ten'],
            correctIndex: 1,
            explanation: '3 se dit « Three » et 5 se dit « Five ».',
          },
        ],
      },
      {
        id: 'langue-en-l3',
        title: 'Santé, famille et vie quotidienne',
        durationMin: 4,
        summary: 'Exprimer un besoin de santé, parler de sa famille et demander son chemin.',
        paragraphs: [
          'En cas de besoin médical : « I need a doctor » (J’ai besoin d’un médecin), « I have a fever » (J’ai de la fièvre), « Where is the hospital? » (Où est l’hôpital ?), « Clean water and soap » (Eau propre et savon).',
          'La famille en anglais : Mother (mère), Father (père), Brother (frère), Sister (sœur), Child (enfant), Friend (ami).',
          'Phrases utiles chaque jour : « I understand » (Je comprends), « I do not understand » (Je ne comprends pas), « Can you help me? » (Pouvez-vous m’aider ?).',
        ],
        keyPoints: [
          'Where is the hospital? = Où est l’hôpital ?',
          'Mother, Father, Brother, Sister, Child, Friend.',
          'Can you help me? = Pouvez-vous m’aider ?',
        ],
        audioText:
          'My family lives in Bukavu. Can you help me, please? Where is the clinic? Drink clean water and wash your hands with soap.',
        audioLang: 'en-US',
        quiz: [
          {
            id: 'q-en-3-1',
            question: 'Que signifie « I have a fever » ?',
            options: ['J’ai faim', 'J’ai de la fièvre', 'Je vais à l’école'],
            correctIndex: 1,
            explanation: '« Fever » signifie fièvre en anglais.',
          },
          {
            id: 'q-en-3-2',
            question: 'Comment dit-on « Sœur » et « Frère » en anglais ?',
            options: ['Mother and Father', 'Sister and Brother', 'Aunt and Uncle'],
            correctIndex: 1,
            explanation: '« Sister » = sœur et « Brother » = frère.',
          },
          {
            id: 'q-en-3-3',
            question: 'Que veut dire « Can you help me? » ?',
            options: ['Quelle heure est-il ?', 'Pouvez-vous m’aider ?', 'Où habitez-vous ?'],
            correctIndex: 1,
            explanation: '« Help » signifie aider ; cette question est très utile au quotidien.',
          },
        ],
      },
      {
        id: 'langue-en-l4',
        title: 'Études, travail et échanges numériques',
        durationMin: 5,
        summary: 'Vocabulaire simple pour apprendre, travailler et lire des écrans en anglais.',
        paragraphs: [
          'À l’école et au travail : « School » (école), « Student » (élève/étudiant), « Teacher » (enseignant), « Book » (livre), « Work / Job » (travail), « Meeting » (réunion).',
          'Repères sur téléphone et ordinateur : « Search » (rechercher), « Save » (enregistrer), « Download » (télécharger), « Settings » (paramètres), « Message » (message).',
          'Pour progresser vite en anglais : écoutez la prononciation chaque jour, répétez à voix haute et cherchez chaque nouveau mot dans le dictionnaire intégré.',
        ],
        keyPoints: [
          'School (école) · Teacher (enseignant) · Book (livre) · Work (travail).',
          'Search (rechercher) · Save (enregistrer) · Download (télécharger).',
          'Répéter 10 minutes par jour consolide la mémoire.',
        ],
        audioText:
          'Every student can learn English step by step. Open your book, listen carefully, and practice speaking every morning. Good luck!',
        audioLang: 'en-US',
        quiz: [
          {
            id: 'q-en-4-1',
            question: 'Que signifie « Teacher » en français ?',
            options: ['Cahier', 'Enseignant / Professeur', 'Directeur'],
            correctIndex: 1,
            explanation: '« Teacher » désigne la personne qui enseigne (« to teach » = enseigner).',
          },
          {
            id: 'q-en-4-2',
            question: 'Quel mot anglais correspond à « Enregistrer » sur une application ?',
            options: ['Save', 'Delete', 'Close'],
            correctIndex: 0,
            explanation: '« Save » permet d’enregistrer votre travail ou un fichier.',
          },
          {
            id: 'q-en-4-3',
            question: 'Comment encourage-t-on quelqu’un avant un examen en anglais ?',
            options: ['Good luck!', 'Yesterday', 'Expensive'],
            correctIndex: 0,
            explanation: '« Good luck! » signifie « Bonne chance ! ».',
          },
        ],
      },
    ],
  },
  {
    id: 'langue-conjugaison-complete',
    sectionId: 'langue',
    title: 'Conjugaison complète : verbes, temps et modes',
    subtitle: 'Maîtriser les 3 groupes, les 7 modes (indicatif, subjonctif, conditionnel, impératif, infinitif, participe, gérondif) et tous les temps.',
    level: 'Intermédiaire',
    pathwayId: 'path-langue',
    estimatedMinutes: 25,
    isFree: false,
    lessons: [
      {
        id: 'langue-conj-l1',
        title: 'Les 3 groupes de verbes et les auxiliaires être & avoir',
        durationMin: 4,
        summary: 'Identifier la famille d’un verbe et choisir le bon auxiliaire pour les temps composés.',
        paragraphs: [
          'En français, tous les verbes se classent en 3 groupes selon leur terminaison à l’infinitif et leur conjugaison. Les verbes « être » et « avoir » sont des auxiliaires indispensables : ils servent à construire tous les temps composés.',
          'Le 1er groupe rassemble tous les verbes réguliers en -er (parler, travailler, étudier), sauf « aller ». Le 2e groupe rassemble les verbes en -ir dont le participe présent finit en -issant et le pluriel en -issons (finir → nous finissons, réussir → nous réussissons).',
          'Le 3e groupe regroupe tous les autres verbes, souvent irréguliers : aller, faire, dire, pouvoir, vouloir, prendre, partir, voir, connaître, rendre. Aux temps composés, la majorité prend « avoir », tandis que les verbes pronominaux (se lever) et les verbes de mouvement/changement d’état (aller, venir, partir, arriver, naître, mourir) prennent « être ».',
        ],
        keyPoints: [
          '1er groupe : infinitif en -er (sauf aller) · Radical + terminaisons régulières.',
          '2e groupe : infinitif en -ir et « nous -issons » au présent (finir, choisir, agir).',
          '3e groupe : aller + verbes irréguliers en -ir, -oir, -re.',
          'Temps composés : auxiliaire être/avoir + participe passé.',
        ],
        audioText:
          'En français, les verbes se répartissent en trois groupes. Le premier groupe comprend les verbes en E R comme parler, sauf aller. Le deuxième groupe regroupe les verbes en I R qui font issons à la première personne du pluriel, comme finir, nous finissons. Le troisième groupe rassemble les verbes irréguliers et ceux en oir ou re. Les auxiliaires être et avoir permettent de former tous les temps composés.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-conj-1-1',
            question: 'À quel groupe appartient le verbe « aller » ?',
            options: [
              '1er groupe parce qu’il se termine en -er',
              '3e groupe parce que sa conjugaison est irrégulière',
              '2e groupe',
            ],
            correctIndex: 1,
            explanation: 'Bien que terminé en -er, « aller » (je vais, j’irai) est le seul verbe en -er du 3e groupe.',
          },
          {
            id: 'q-conj-1-2',
            question: 'Comment reconnaître un verbe du 2e groupe comme « choisir » ?',
            options: [
              'Il se termine en -issons avec « nous » (nous choisissons)',
              'Il se termine en -ons (nous partons)',
              'Il se conjugue toujours avec être',
            ],
            correctIndex: 0,
            explanation: 'Les verbes du 2e groupe prennent le suffixe -iss- au pluriel et à l’imparfait (nous choisissons, je choisissais).',
          },
          {
            id: 'q-conj-1-3',
            question: 'Quel auxiliaire utilise-t-on avec un verbe pronominal comme « se souvenir » ?',
            options: ['Avoir', 'Être', 'Faire'],
            correctIndex: 1,
            explanation: 'Tous les verbes pronominaux utilisent toujours l’auxiliaire « être » aux temps composés (je me suis souvenu).',
          },
        ],
      },
      {
        id: 'langue-conj-l2',
        title: 'L’Indicatif : les 4 temps simples et les 4 temps composés',
        durationMin: 5,
        summary: 'Exprimer le présent, le passé et le futur dans le mode de la réalité.',
        paragraphs: [
          'L’indicatif est le mode des faits réels, certains ou datés dans le temps. Il comporte exactement 8 temps : 4 temps simples (un seul mot) et 4 temps composés (auxiliaire + participe passé).',
          'Les 4 temps simples sont : le présent (action actuelle ou vérité générale : je parle), l’imparfait (habitude ou description dans le passé : je parlais), le passé simple (action ponctuelle dans un récit : je parlai) et le futur simple (action à venir : je parlerai).',
          'À chaque temps simple correspond un temps composé qui marque une action achevée avant lui : passé composé (j’ai parlé), plus-que-parfait (j’avais parlé), passé antérieur (j’eus parlé) et futur antérieur (j’aurai parlé).',
        ],
        keyPoints: [
          'Présent ↔ Passé composé · Imparfait ↔ Plus-que-parfait.',
          'Passé simple ↔ Passé antérieur · Futur simple ↔ Futur antérieur.',
          'Imparfait = radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient.',
          'Futur simple = infinitif (ou radical futur) + -ai, -as, -a, -ons, -ez, -ont.',
        ],
        audioText:
          'Le mode indicatif exprime les faits réels et compte huit temps. Quatre temps simples : le présent, l’imparfait, le passé simple et le futur simple. À chacun correspond un temps composé : le passé composé, le plus-que-parfait, le passé antérieur et le futur antérieur.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-conj-2-1',
            question: 'Quel temps composé correspond au plus-que-parfait pour l’imparfait ?',
            options: [
              'L’auxiliaire est conjugué à l’imparfait (j’avais fini / j’étais parti)',
              'L’auxiliaire est conjugué au futur simple',
              'Le verbe n’a pas d’auxiliaire',
            ],
            correctIndex: 0,
            explanation: 'Le plus-que-parfait se forme avec l’auxiliaire à l’imparfait suivi du participe passé.',
          },
          {
            id: 'q-conj-2-2',
            question: 'Comment écrit-on « pouvoir » à la 1re personne du singulier au futur simple ?',
            options: ['Je pourai', 'Je pourrai', 'Je pourrais'],
            correctIndex: 1,
            explanation: 'Au futur simple, « pouvoir » prend deux r et la terminaison -ai (sans -s) : « je pourrai ».',
          },
          {
            id: 'q-conj-2-3',
            question: 'Quel temps indique une action future achevée avant une autre action future ?',
            options: ['Le futur antérieur', 'L’imparfait', 'Le passé simple'],
            correctIndex: 0,
            explanation: 'Exemple : « Quand j’aurai terminé mon devoir, je sortirai » (futur antérieur avant le futur simple).',
          },
        ],
      },
      {
        id: 'langue-conj-l3',
        title: 'Le Subjonctif : ses 4 temps et leurs emplois',
        durationMin: 4,
        summary: 'Exprimer le souhait, le doute, l’obligation et maîtriser la concordance des temps.',
        paragraphs: [
          'Le subjonctif est le mode de l’intention, du souhait, du doute, de l’émotion ou de la nécessité (« Il faut que… », « Je souhaite que… », « Bien que… »). Il possède 4 temps : présent, passé, imparfait et plus-que-parfait.',
          'Pour former le subjonctif présent régulier : on prend le radical de « ils » au présent de l’indicatif pour je, tu, il, ils (que je prenne, qu’ils prennent) et celui de « nous » pour nous et vous (que nous prenions, que vous preniez). Quelques verbes clés sont irréguliers : que je sois, que j’aie, que j’aille, que je fasse, que je puisse, que je sache.',
          'Le subjonctif passé (que j’aie compris, que tu sois venu) indique une action accomplie. Le subjonctif imparfait (qu’il parlât, qu’il fût) et le plus-que-parfait (qu’il eût parlé) relèvent du style littéraire ou soutenu.',
        ],
        keyPoints: [
          'Terminaisons du subjonctif présent : -e, -es, -e, -ions, -iez, -ent (sauf être et avoir).',
          'Subjonctif passé = auxiliaire au subjonctif présent + participe passé.',
          'Subjonctif imparfait = dérivé du passé simple (3e sg avec accent circonflexe : qu’il finît).',
        ],
        audioText:
          'Le subjonctif exprime la nécessité, le doute ou le souhait après des expressions comme il faut que ou bien que. Il comprend quatre temps : le subjonctif présent, le subjonctif passé, ainsi que l’imparfait et le plus-que-parfait du subjonctif employés dans les textes littéraires.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-conj-3-1',
            question: 'Quelle forme est correcte après « Il faut que nous… » pour le verbe « faire » ?',
            options: ['faisons', 'fassions', 'ferions'],
            correctIndex: 1,
            explanation: 'Le subjonctif présent de « faire » se forme sur le radical « fass- » : que nous fassions.',
          },
          {
            id: 'q-conj-3-2',
            question: 'Comment conjugue-t-on « savoir » au subjonctif présent avec « je » ?',
            options: ['que je saie', 'que je sache', 'que je sais'],
            correctIndex: 1,
            explanation: '« Que je sache, que tu saches, qu’il sache, que nous sachions… ».',
          },
          {
            id: 'q-conj-3-3',
            question: 'Quelle marque distingue la 3e personne du singulier à l’imparfait du subjonctif (« qu’il… ») du passé simple (« il… ») ?',
            options: [
              'Un accent circonflexe sur la voyelle avant le -t (qu’il parlât / qu’il fût)',
              'Un -s final',
              'Un trait d’union',
            ],
            correctIndex: 0,
            explanation: 'On écrit « il parla » au passé simple, mais « qu’il parlât » au subjonctif imparfait.',
          },
        ],
      },
      {
        id: 'langue-conj-l4',
        title: 'Le Conditionnel et l’Impératif dans tous leurs temps',
        durationMin: 4,
        summary: 'Formuler une hypothèse, une politesse, un regret ou une consigne directe.',
        paragraphs: [
          'Le conditionnel exprime une condition, une hypothèse, un souhait poli (« Je voudrais… ») ou une information non confirmée. Il possède 3 temps : le conditionnel présent (radical du futur + terminaisons de l’imparfait : je parlerais), le conditionnel passé 1re forme (j’aurais parlé / je serais parti) et le conditionnel passé 2e forme littéraire (j’eusse parlé / je fusse parti).',
          'Attention à une règle d’or : après « si » d’hypothèse, on n’emploie jamais le futur ni le conditionnel ! On dit « Si j’avais le temps, je viendrais » (et non *si j’aurais).',
          'L’impératif sert à donner un conseil, un ordre ou une invitation à 3 personnes seulement : (tu), (nous), (vous), sans pronom sujet. Au présent du 1er groupe, il n’y a pas de -s à la 2e personne du singulier : « Parle ! », « Va ! » (sauf devant « y » ou « en » : Vas-y ! Parles-en !). L’impératif passé existe aussi : « Aie fini avant soir ! ».',
        ],
        keyPoints: [
          'Conditionnel présent = radical du futur + -ais, -ais, -ait, -ions, -iez, -aient.',
          'Conditionnel passé 1re forme = aurais/serais + participe passé.',
          'Impératif : 3 personnes (tu, nous, vous) sans pronom ; pas de -s final au 1er groupe (Chante !).',
        ],
        audioText:
          'Le conditionnel permet d’exprimer une hypothèse ou une demande polie. Il se forme avec le radical du futur et les terminaisons de l’imparfait. L’impératif sert à conseiller ou ordonner avec trois personnes seulement : tu, nous et vous, sans pronom sujet.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-conj-4-1',
            question: 'Quelle phrase respecte la règle de concordance avec « si » ?',
            options: [
              'Si j’aurais su, je serais venu',
              'Si j’avais su, je serais venu',
              'Si je saurais, je viendrais',
            ],
            correctIndex: 1,
            explanation: 'Pas de conditionnel juste après « si » : on utilise l’imparfait ou le plus-que-parfait dans la proposition avec « si ».',
          },
          {
            id: 'q-conj-4-2',
            question: 'Comment écrit-on l’impératif présent du verbe « parler » à la 2e personne du singulier ?',
            options: ['Parles !', 'Parle !', 'Tu parle !'],
            correctIndex: 1,
            explanation: 'Les verbes en -er (et « aller ») ne prennent pas de -s à l’impératif présent (2e sg), sauf devant en/y.',
          },
          {
            id: 'q-conj-4-3',
            question: 'Quel est l’impératif de politesse du verbe « vouloir » ?',
            options: ['Voulez', 'Veuillez', 'Voulons'],
            correctIndex: 1,
            explanation: 'On utilise « Veuillez » (ex. Veuillez patienter un instant).',
          },
        ],
      },
      {
        id: 'langue-conj-l5',
        title: 'Les modes impersonnels : Infinitif, Participe et Gérondif',
        durationMin: 4,
        summary: 'Comprendre les 3 modes sans pronoms personnels (formes simples et composées).',
        paragraphs: [
          'En plus des 4 modes personnels (indicatif, subjonctif, conditionnel, impératif), le français comporte 3 modes impersonnels qui ne varient pas selon je, tu, il… : l’infinitif, le participe et le gérondif.',
          'L’infinitif présente l’action à l’état brut au présent (apprendre, réussir) ou au passé pour marquer l’antériorité (avoir appris, être arrivé). Après une préposition (pour, sans, avant de, après), le verbe est toujours à l’infinitif.',
          'Le participe comprend le participe présent invariable en -ant (en travaillant / sachant la vérité) et le participe passé (travaillé, compris, parti) utilisé dans les temps composés. Le gérondif se construit avec « en + participe présent » (en étudiant) ou au passé (en ayant étudié) pour indiquer la simultanéité ou la manière.',
        ],
        keyPoints: [
          'Infinitif présent (parler) et infinitif passé (avoir parlé / être parti).',
          'Participe présent invariable (-ant) et participe passé (base des temps composés).',
          'Gérondif présent (« en parlant ») et gérondif passé (« en ayant parlé »).',
        ],
        audioText:
          'Les modes impersonnels ne se conjuguent pas avec les pronoms personnels. L’infinitif nomme l’action au présent ou au passé. Le participe présent en A N T est invariable, tandis que le participe passé forme les temps composés. Le gérondif, introduit par en, exprime la manière ou la simultanéité.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-conj-5-1',
            question: 'Comment construit-on le gérondif présent d’un verbe ?',
            options: [
              'en + participe présent (ex. en étudiant)',
              'pour + infinitif (ex. pour étudier)',
              'avoir + participe passé (ex. ayant étudié)',
            ],
            correctIndex: 0,
            explanation: 'Le gérondif présent se forme toujours avec « en » suivi du participe présent invariable.',
          },
          {
            id: 'q-conj-5-2',
            question: 'Quelle forme est un infinitif passé ?',
            options: ['Après avoir mangé', 'En mangeant', 'Je mangeais'],
            correctIndex: 0,
            explanation: '« Avoir mangé » (ou « être parti ») est l’infinitif passé.',
          },
          {
            id: 'q-conj-5-3',
            question: 'Comment reconnaître le participe présent du verbe « savoir » ?',
            options: ['savant (verbe)', 'sachant', 'su'],
            correctIndex: 1,
            explanation: 'Le participe présent verbal est « sachant » (alors que « savant » est un nom ou adjectif).',
          },
        ],
      },
      {
        id: 'langue-conj-l6',
        title: 'Pièges orthographiques et correspondance avec l’anglais',
        durationMin: 4,
        summary: 'Maîtriser -cer, -ger, -yer, e/é → è et comparer les temps français et anglais.',
        paragraphs: [
          'Même dans le 1er groupe régulier, certaines terminaisons demandent de l’attention : les verbes en -cer prennent une cédille devant a et o (nous commençons, je commençais), et ceux en -ger ajoutent un e muet (nous mangeons, je mangeais).',
          'Les verbes en -oyer et -uyer changent y en i devant un e muet (j’emploie, j’essuierai). Certains verbes comme « appeler » et « jeter » doublent la consonne (j’appelle, je jette), tandis qu’« acheter » ou « lever » prennent un accent grave (j’achète, je lève).',
          'En anglais, il n’y a que peu de terminaisons par personne (ajout de -s à he/she/it au Simple Present), mais on distingue l’aspect simple (I work = je travaille en général) de l’aspect continu (I am working = je suis en train de travailler) et du Present Perfect (I have worked). Utilisez l’Atelier de Conjugaison pour pratiquer tous ces verbes en français et en anglais !',
        ],
        keyPoints: [
          '-cer → ç devant a/o · -ger → ge devant a/o.',
          '-oyer / -uyer → y devient i devant e muet (j’envoie, je nettoierai).',
          'En anglais : Simple (habitude), Continuous (be + -ing = en cours), Perfect (have + PP).',
        ],
        audioText:
          'Pensez aux règles orthographiques essentielles : on écrit nous commençons avec une cédille et nous mangeons avec un E après le G pour conserver le bon son. Dans notre atelier de conjugaison, vous pouvez aussi comparer les temps du français avec ceux de l’anglais.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-conj-6-1',
            question: 'Pourquoi écrit-on « nous mangeons » avec un e après le g ?',
            options: [
              'Pour garder le son doux /ʒ/ devant le o',
              'Parce que c’est un verbe du 3e groupe',
              'Pour marquer le pluriel féminin',
            ],
            correctIndex: 0,
            explanation: 'Sans le e, « mangons » se prononcerait avec un g dur comme dans « garçon ».',
          },
          {
            id: 'q-conj-6-2',
            question: 'Comment conjugue-t-on « nettoyer » au futur simple avec « je » ?',
            options: ['Je nettoyerai', 'Je nettoierai', 'Je nettoyais'],
            correctIndex: 1,
            explanation: 'Les verbes en -oyer et -uyer changent le y en i devant un e muet : je nettoierai.',
          },
          {
            id: 'q-conj-6-3',
            question: 'En anglais, quel temps exprime une action en train de se dérouler maintenant ?',
            options: [
              'Present Continuous (I am speaking)',
              'Simple Past (I spoke)',
              'Simple Future (I will speak)',
            ],
            correctIndex: 0,
            explanation: 'Le Present Continuous (am / is / are + verbe en -ing) décrit une action en cours au moment présent.',
          },
        ],
      },
    ],
  },
  {
    id: 'langue-conjugaison-langues-locales',
    sectionId: 'langue',
    title: 'Conjugaison des langues locales : verbes, temps et modes',
    subtitle: 'Maîtriser les verbes en kiswahili, lingala, kinyarwanda, mashi, kihavu, kikongo et tshiluba dans tous leurs temps et modes.',
    level: 'Intermédiaire',
    pathwayId: 'path-langue',
    estimatedMinutes: 24,
    isFree: false,
    lessons: [
      {
        id: 'langue-loc-conj-l1',
        title: 'Logique des verbes bantous : préfixes, temps et modes',
        durationMin: 4,
        summary: 'Comprendre comment les langues de la RDC et des Grands Lacs construisent tous les temps à partir du radical.',
        paragraphs: [
          'Contrairement au français qui change surtout la fin du verbe, nos langues nationales et régionales (kiswahili, lingala, kinyarwanda, mashi, kihavu, kikongo, tshiluba) fonctionnent par agglutination : elles assemblent dans un ordre précis un préfixe sujet, une marque de temps ou d’aspect, le radical verbal et parfois une voyelle finale de mode.',
          'À l’infinitif, la quasi-totalité des verbes commencent par « ku- » (kiswahili, kikongo, tshiluba, kinyarwanda — qui devient gu- par la loi de Dahl), « ko- » (lingala) ou « oku- » (mashi, kihavu). En retirant ce préfixe, on obtient le radical verbal.',
          'On retrouve bien tous les modes : l’Indicatif (présent actuel, présent habituel, passés récent et lointain, futur, formes négatives), le Subjonctif (demande polie ou souhait, marqué le plus souvent par la finale -e), le Conditionnel (hypothèse), l’Impératif (ordre au singulier et au pluriel) et l’Infinitif / Gérondif.',
        ],
        keyPoints: [
          'Ordre bantou classique : Préfixe sujet + Marque de temps/aspect + Radical + Finale de mode.',
          'Préfixes d’infinitif : ku- (swahili, kikongo, tshiluba), ku-/gu-/kw- (kinyarwanda), ko- (lingala), oku- (mashi, kihavu).',
          'Subjonctif : la terminaison finale -a passe généralement à -e pour exprimer le souhait ou le but.',
        ],
        audioText:
          'Dans nos langues bantoues, le verbe s’assemble comme une chaîne ordonnée : d’abord le préfixe sujet pour la personne, ensuite la marque du temps ou du mode, puis le radical du verbe. Ouvrez ensuite le conjugueur interactif pour pratiquer chaque langue avec sa vraie prononciation.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-loc-1-1',
            question: 'Quel est l’ordre habituel d’un verbe conjugué en kiswahili ou en kinyarwanda ?',
            options: [
              'Radical + auxiliaire après le mot',
              'Préfixe sujet + Marque de temps/aspect + Radical + Finale',
              'Toujours un mot invariable sans préfixe',
            ],
            correctIndex: 1,
            explanation: 'Ces langues assemblent le préfixe de personne, l’infixe temporel, le radical et la voyelle finale.',
          },
          {
            id: 'q-loc-1-2',
            question: 'À quoi sert le préfixe « ko- » en lingala ou « oku- » en mashi/kihavu ?',
            options: [
              'À former l’infinitif du verbe (ex. koloba, okudera)',
              'À marquer uniquement le passé lointain',
              'À poser une question',
            ],
            correctIndex: 0,
            explanation: '« ko- » en lingala, « ku- » en swahili/kikongo/tshiluba et « oku- » en mashi/kihavu marquent l’infinitif.',
          },
          {
            id: 'q-loc-1-3',
            question: 'Comment marque-t-on le plus souvent le subjonctif dans les verbes bantous en -a ?',
            options: [
              'En changeant la voyelle finale -a en -e (ex. tuseme, tugende, mvuge)',
              'En ajoutant -ing à la fin',
              'En doublant le premier mot',
            ],
            correctIndex: 0,
            explanation: 'Le passage de la finale -a à -e est la marque classique du subjonctif et de l’invitation polie.',
          },
        ],
      },
      {
        id: 'langue-loc-conj-l2',
        title: 'Kiswahili : tous les temps, modes et négations',
        durationMin: 5,
        summary: 'Maîtriser -na-, hu-, -me-, -li-, -ta-, le subjonctif -e, le conditionnel -nge-/-ngali- et les négations.',
        paragraphs: [
          'En kiswahili, les préfixes sujets personnels sont : ni- (je), u- (tu), a- (il/elle), tu- (nous), m- (vous), wa- (ils/elles). Devant le radical (ex. -sema = parler), on insère l’infixe temporel : -na- pour le présent actuel (ninasema), -me- pour le parfait accompli (nimesema), -li- pour le passé (nilisema), -ta- pour le futur (nitasema) et l’invariable hu- pour l’habitude (husema).',
          'Aux autres modes : le Subjonctif supprime la marque temporelle et change -a en -e (niseme, tuseme = parlons) ; le Conditionnel utilise -nge- au présent (ningesema = je parlerais) et -ngali- au passé (ningalisema = j’aurais parlé) ; l’Impératif fait sema! (singulier) et semeni! (pluriel).',
          'Attention à la négation : au présent, le préfixe devient si-, hu-, ha-, hatu-, ham-, hawa- et le -a final devient -i (sisemi = je ne parle pas). Au passé négatif, on emploie -ku- (sikusema) ; au futur négatif, -ta- (sitasema) ; au subjonctif négatif, -si- (usiseme = ne parle pas). Les verbes monosyllabiques (kula, kunywa, kuja, kuwa) conservent leur « ku- » après -na-, -me-, -li-, -ta-, -nge-.',
        ],
        keyPoints: [
          'Indicatif : -na- (présent), hu- (habitude), -me- (parfait), -li- (passé), -ta- (futur).',
          'Négatif présent : si-/hu-/ha-/hatu-/ham-/hawa- + radical terminé par -i (ex. sisemi).',
          'Subjonctif en -e (tuseme) · Conditionnel -nge- (présent) et -ngali- (passé) · Impératif -eni au pluriel.',
        ],
        audioText:
          'Mimi ninasema kiswahili. Kila siku mimi husema vizuri. Jana nilisema, tayari nimesema, na kesho nitasema. Tafadhali tuseme kwa amani, wala usiseme uwongo.',
        audioLang: 'swahili',
        quiz: [
          {
            id: 'q-loc-2-1',
            question: 'Que signifie l’infixe « -me- » dans « nimesema » ou « tumekula » ?',
            options: [
              'Le futur lointain',
              'Le passé récent / parfait dont le résultat est accompli',
              'La défense à l’impératif',
            ],
            correctIndex: 1,
            explanation: '« -me- » indique une action déjà accomplie (équivalent de « j’ai déjà parlé / mangé »).',
          },
          {
            id: 'q-loc-2-2',
            question: 'Comment dit-on « Je ne parle pas » (présent négatif de kusema) en kiswahili ?',
            options: ['Sinisema', 'Sisemi', 'Hausemi'],
            correctIndex: 1,
            explanation: 'À la 1re personne du singulier, le préfixe négatif est si- et le -a final devient -i : sisemi.',
          },
          {
            id: 'q-loc-2-3',
            question: 'Quel infixe forme le conditionnel présent (« je parlerais ») en kiswahili ?',
            options: ['-nge- (ningesema)', '-li- (nilisema)', '-ku- (sikusema)'],
            correctIndex: 0,
            explanation: 'L’infixe « -nge- » exprime le conditionnel présent et « -ngali- » le conditionnel passé.',
          },
        ],
      },
      {
        id: 'langue-loc-conj-l3',
        title: 'Lingala : tous les temps, modes et négation en « te »',
        durationMin: 5,
        summary: 'Présent immédiat (-i), progressif (-zali ko-), habituel (-aka), passé (-aki), futur (ko-), subjonctif et conditionnel.',
        paragraphs: [
          'En lingala, les préfixes sujets sont : na- (je), o- (tu), a- (il/elle), to- (nous), bo- (vous), ba- (ils/elles). À partir d’un verbe comme koloba (parler), on obtient facilement tous les temps de l’Indicatif : présent immédiat nalobi (-i), présent en train de se dérouler nazali koloba (-zali + infinitif), présent habituel nalobaka (-aka), passé nalobaki (-aki) et futur nakoloba (préfixe + infinitif).',
          'Aux autres modes : le Subjonctif garde la voyelle finale du radical sans marque temporelle (Esengeli aloba = Il faut qu’il parle) ; le Conditionnel s’exprime avec « soki… mbele… » (Soki nazalaki na ntango, mbele nakosalisa = Si j’avais le temps, j’aiderais) ; l’Impératif fait Loba! (tu) et Boloba! (vous).',
          'Grande clarté du lingala : pour former le négatif à tous les temps et modes, il suffit de placer « te » à la fin de la proposition : nalobi te (je n’ai pas parlé / je ne parle pas), nakoloba te (je ne parlerai pas), koloba te! (ne parle pas!).',
        ],
        keyPoints: [
          'Indicatif : -i (immédiat), -zali ko- (en cours), -aka (habituel), -aki (passé), ko- (futur).',
          'Négation universelle avec « te » en fin de proposition.',
          'Subjonctif sans -i/-ko- (toloba) · Impératif pluriel avec bo- (boloba!).',
        ],
        audioText:
          'Ngai nalobi lingala. Sikoyo nazali koloba na bino. Mikolo nyonso tolobaka malamu, lobi tolobaki, mpe lobi oyo ekoya tokoloba lisusu. Esengeli toloba solo, tokomisa te.',
        audioLang: 'lingala',
        quiz: [
          {
            id: 'q-loc-3-1',
            question: 'Quelle terminaison indique une action habituelle ou répétée en lingala ?',
            options: ['-aki', '-aka (ex. tolobaka)', '-i'],
            correctIndex: 1,
            explanation: 'Le suffixe « -aka » exprime l’habitude (mikolo nyonso tolobaka = nous parlons tous les jours).',
          },
          {
            id: 'q-loc-3-2',
            question: 'Comment dit-on « Nous sommes en train de travailler » (kosala) en lingala ?',
            options: ['Tozali kosala', 'Tosalaki', 'Tokosala te'],
            correctIndex: 0,
            explanation: 'L’auxiliaire « kozala » au présent + l’infinitif (tozali kosala) exprime l’action en cours.',
          },
          {
            id: 'q-loc-3-3',
            question: 'Comment forme-t-on l’impératif pluriel (« Parlez ! ») de koloba ?',
            options: ['Baloba !', 'Boloba !', 'Koloba !'],
            correctIndex: 1,
            explanation: 'Le préfixe « bo- » (vous) + le thème verbal forme l’impératif pluriel : Boloba !',
          },
        ],
      },
      {
        id: 'langue-loc-conj-l4',
        title: 'Kinyarwanda : temps, modes et loi de Dahl',
        durationMin: 5,
        summary: 'Présent disjoint (-ra-) vs conjoint, passés (-ye), futur (-za-), subjonctif (-e), négation (si-/nti-) et alternance ku-/gu-.',
        paragraphs: [
          'En kinyarwanda, le préfixe d’infinitif « ku- » devient « gu- » devant les consonnes sourdes (k, t, p, f, s, c, sh) : on dit kuvuga (parler), kugenda (aller), mais gukora (travailler), gusoma (lire), gufasha (aider) et kwiga (étudier) devant une voyelle. C’est la célèbre loi de Dahl (dissimilation consonantique), qui s’applique aussi au préfixe « tu- → du- » (dukora = nous travaillons).',
          'À l’Indicatif, on distingue le présent actuel autonome avec -ra- (ndavuga = je suis en train de parler / je parle) et la forme conjointe sans -ra- devant un complément (mvuga ikinyarwanda). Les passés modifient la terminaison en -ye selon le radical (nakoze pour gukora, navuze pour kuvuga, nagiye pour kugenda), avec une nuance entre passé récent d’aujourd’hui (-a-...-ye) et passé lointain (-ara-...-ye). Le futur s’exprime avec -za- (nzavuga).',
          'Au Subjonctif et à l’Impératif pluriel, la finale devient -e (tuvuge = parlons ; mukore = travaillez). La négation emploie « si- » à la 1re personne du singulier (simvuga, sinkora) et « nti- » aux autres personnes (ntuvuga, ntavuga, ntitukora…).',
        ],
        keyPoints: [
          'Loi de Dahl : ku- → gu- et tu- → du- devant k, t, p, f, s, c, sh (gukora, dukora).',
          'Présent -ra- (ndavuga), futur -za- (nzavuga), passé avec finale -ye (navuze, nakoze).',
          'Négation : si- pour « je » (simvuga) et nti- pour les autres personnes (ntavuga).',
        ],
        audioText:
          'Ubu ndavuga ikinyarwanda neza. Buri munsi dukora cyane. Ejo hashize narakoze, kandi ejo nzakora. Reka tuvuge ukuri kandi dufashanye.',
        audioLang: 'kinyarwanda',
        quiz: [
          {
            id: 'q-loc-4-1',
            question: 'Pourquoi dit-on « gukora » et « gusoma » au lieu de *kukora et *kusoma ?',
            options: [
              'À cause de la loi de Dahl : ku- devient gu- devant une consonne sourde',
              'Parce que ce sont des verbes au futur',
              'C’est une faute d’orthographe courante',
            ],
            correctIndex: 0,
            explanation: 'La loi de Dahl transforme k/t en g/d devant une syllabe contenant une consonne sourde.',
          },
          {
            id: 'q-loc-4-2',
            question: 'Quel infixe marque le futur simple en kinyarwanda (ex. nzavuga, azagenda) ?',
            options: ['-ra-', '-za-', '-ye'],
            correctIndex: 1,
            explanation: 'L’infixe « -za- » placé après le préfixe sujet marque le futur simple.',
          },
          {
            id: 'q-loc-4-3',
            question: 'Quel préfixe négatif emploie-t-on à la 1re personne du singulier (« je ne… pas ») ?',
            options: ['si- (ex. simvuga, sinkora)', 'ntu-', 'ku-'],
            correctIndex: 0,
            explanation: 'On utilise « si- » pour la 1re personne du singulier et « nti- » pour les autres personnes.',
          },
        ],
      },
      {
        id: 'langue-loc-conj-l5',
        title: 'Mashi, Kihavu, Kikongo et Tshiluba : comparatif des temps et modes',
        durationMin: 5,
        summary: 'Repérer les marques clés du Sud-Kivu, du Kongo-Central et du Kasaï dans le conjugueur interactif.',
        paragraphs: [
          'En Mashi (Bushi, Sud-Kivu) et en Kihavu (Idjwi / Kalehe), les verbes commencent par « oku- » (okudera = parler, okukola = travailler, okuyiga = étudier). Les temps reposent sur les préfixes sujets (n-, o-, a-, rhu- en mashi / tu- en kihavu, mu-, ba-), un passé en -ire/-ere (nakozire = j’ai travaillé), un futur en -na- (onakola = tu travailleras), un négatif en nta-/nt- et un subjonctif en -e (rhudere, tudere).',
          'En Kikongo (kituba / kikongo véhiculaire), la conjugaison analytique est très régulière : le pronom (mono, nge, yandi, beto, beno, bau) est suivi de « ke » au présent (mono ke tuba = je parle), du suffixe « -ka » au passé (mono tubaka = j’ai parlé) et de « ta » au futur (mono ta tuba = je parlerai), avec « ve » ou « ko » en fin de phrase pour la négation.',
          'En Tshiluba (Kasaï), l’auxiliaire présent (ndi, udi, tudi, nudi, badi) s’associe au radical verbal (ndi ngakula = je parle, tudi tuenza = nous faisons), le passé utilise les marques nak-/wak-/tuak- (nakakule), le futur utilise ne- (nengakula) et la négation encadre le verbe par « tshiena / kuena / kena… to ». Entraînez-vous sur toutes ces langues dans l’Atelier de Conjugaison !',
        ],
        keyPoints: [
          'Mashi & Kihavu : infinitif oku-, futur -na-, passé -ire/-ere ; « nous » = rhu- (mashi) / tu- (kihavu).',
          'Kikongo : pronom + ke (présent), -ka (passé), ta (futur), ve (négation).',
          'Tshiluba : ndi/udi/tudi (présent), nak-/tuak- (passé), ne- (futur), tshiena… to (négation).',
        ],
        audioText:
          'Du Sud-Kivu au Kongo-Central et au Kasaï, chaque langue conjugue avec précision le présent, le passé, le futur, le subjonctif, l’impératif et la négation. Utilisez notre atelier de conjugaison pour écouter et pratiquer toutes les langues des 26 provinces.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-loc-5-1',
            question: 'En kikongo (kituba), quels mots marquent respectivement le présent et le futur dans « mono … tuba » ?',
            options: [
              'ke (présent) et ta (futur)',
              'ndi (présent) et ne- (futur)',
              '-na- (présent) et -aki (futur)',
            ],
            correctIndex: 0,
            explanation: 'En kikongo véhiculaire, « mono ke tuba » exprime le présent et « mono ta tuba » le futur.',
          },
          {
            id: 'q-loc-5-2',
            question: 'Quel préfixe de 1re personne du pluriel (« nous ») distingue le mashi du kihavu ?',
            options: [
              'rhu- en mashi (rhudera) et tu- en kihavu (tudera)',
              'ba- dans les deux langues',
              'mono dans les deux langues',
            ],
            correctIndex: 0,
            explanation: 'Le préfixe « rhu- » est caractéristique du mashi, tandis que le kihavu emploie « tu- ».',
          },
          {
            id: 'q-loc-5-3',
            question: 'En tshiluba, comment se forme la négation au présent (ex. « je ne parle pas ») ?',
            options: [
              'Avec « tshiena ngakula to » (encadrement tshiena… to)',
              'Avec « sikusema »',
              'Avec « nalobi te »',
            ],
            correctIndex: 0,
            explanation: 'Le tshiluba utilise tshiena / kuena / kena / katuena… suivi du particule finale « to ».',
          },
        ],
      },
    ],
  },
  {
    id: 'langue-26-provinces-rdc',
    sectionId: 'langue',
    title: 'Langues des 26 provinces : Kibembe, Kivira et patrimoine national',
    subtitle: 'Explorer les salutations, le vocabulaire et la grammaire des parlers de toute la RDC.',
    level: 'Intermédiaire',
    pathwayId: 'path-langue',
    estimatedMinutes: 18,
    isFree: false,
    lessons: [
      {
        id: 'langue-26p-l1',
        title: 'Sud-Kivu & Grands Lacs : Kibembe, Kivira, Kifuliiru et Kitembo',
        durationMin: 5,
        summary: 'De Fizi et Baraka à Uvira, Lemera et Bunyakiri : salutations et verbes usuels.',
        paragraphs: [
          'Dans le Sud-Kivu et jusqu’au Tanganyika, le kibembe (ebembe, parlé à Fizi, Baraka et Mwenga) privilégie la formule de paix « Bule ! » ou « Wabuka bule ? » (Comment vas-tu ?) et « Akye sana » (Merci beaucoup). Ses verbes à l’infinitif commencent typiquement par « u- » : ubila (parler), uhola (travailler), ugenda (aller), ulanga (aimer).',
          'À Uvira et dans la plaine de la Ruzizi, le kivira (Bavira) et le kifuliiru (Lemera et plateaux) partagent des racines bantoues des Grands Lacs : « Mirembe ! » ou « Bwakeye ! » pour saluer, « Wakoze / Murakoze » pour remercier, « Amazi » (l’eau), « kudeta » (parler) et « kukola » (travailler).',
          'Vers Bunyakiri et Walikale (Nord-Kivu), le kitembo emploie « Buholo ! » (paix/bonjour), « Amashi » (eau) et « kubuga » (parler). Toutes ces langues se retrouvent dans notre dictionnaire et notre atelier de conjugaison avec audio natif.',
        ],
        keyPoints: [
          'Kibembe (Fizi / Baraka) : Bule = Bonjour / Paix · Akye = Merci · ubila = parler.',
          'Kivira & Kifuliiru (Uvira / Lemera) : Mirembe / Bwakeye = Bonjour · kudeta = parler.',
          'Kitembo (Bunyakiri / Walikale) : Buholo = Paix / Bonjour · kubuga = parler.',
        ],
        audioText:
          'Bule mwanetu! Wabuka bule e Fizi na Baraka? Ndi bule sana, akye kuli uwe. Tuhole mukolo witu mu bule.',
        audioLang: 'kibembe',
        quiz: [
          {
            id: 'q-26p-1-1',
            question: 'Comment dit-on « Merci » et « Bonjour / Paix » en kibembe ?',
            options: [
              'Akye (merci) et Bule (bonjour / paix)',
              'Matondo et Mbote',
              'Afoyo et Kopango',
            ],
            correctIndex: 0,
            explanation: 'En kibembe, « Bule » exprime la paix/salutation et « Akye » signifie merci.',
          },
          {
            id: 'q-26p-1-2',
            question: 'Où parle-t-on principalement le kivira et le kifuliiru en RDC ?',
            options: [
              'Au Kongo-Central',
              'À Uvira, dans la plaine de la Ruzizi et à Lemera (Sud-Kivu)',
              'Dans le Nord-Ubangi',
            ],
            correctIndex: 1,
            explanation: 'Le kivira et le kifuliiru sont des langues majeures du territoire et de la ville d’Uvira (Sud-Kivu).',
          },
          {
            id: 'q-26p-1-3',
            question: 'Que signifie le verbe « kudeta » en kivira et en kifuliiru ?',
            options: ['Dormir', 'Parler / dire', 'Nager'],
            correctIndex: 1,
            explanation: '« Kudeta » signifie parler/dire en kivira, kifuliiru et en mashi.',
          },
        ],
      },
      {
        id: 'langue-26p-l2',
        title: 'Nord-Kivu, Maniema & Ituri : Kinande, Kirega et Alur',
        durationMin: 4,
        summary: 'Des monts du Rwenzori à Shabunda et au lac Albert : trois grandes familles de l’Est.',
        paragraphs: [
          'Dans le Grand Nord-Kivu (Beni, Butembo, Lubero), le kinande se reconnaît à son préfixe d’infinitif « eri- » (eribuga = parler, erikola = travailler, erigenda = aller). On salue par « Bwake ! » ou « Ndi buholo » (je suis en paix) et on remercie par « Wasingya ! ».',
          'Dans le Maniema (Shabunda, Pangi) et jusqu’à Mwenga, le kirega (kilega) est parlé par la communauté Lega : « Moyo ! » ou « Bule-bule » pour saluer, « kutenda » (parler) et « kukita » (travailler/faire).',
          'En Ituri (Mahagi, Aru, Djugu), l’alur (dho alur) représente les langues nilotiques occidentales de la RDC : « Kopango ? » (Comment ça va ?), « Aber » (Bien), « Afoyo » (Merci), « Pii » (Eau) et « weco » (parler).',
        ],
        keyPoints: [
          'Kinande (Beni / Butembo / Lubero) : infinitif en eri-, Wasingya = Merci.',
          'Kirega (Maniema / Shabunda) : Moyo / Bule-bule = Bonjour · kutenda = parler.',
          'Alur (Ituri : Mahagi / Aru) : langue nilotique · Kopango ? = Bonjour · Afoyo = Merci.',
        ],
        audioText:
          'Bwake mukulu! Ndi buholo kutsibu e Beni na Butembo. Wasingya kutsibu. Itwe tukabuga ekinande obwino.',
        audioLang: 'kinande',
        quiz: [
          {
            id: 'q-26p-2-1',
            question: 'Quel préfixe caractérise l’infinitif des verbes en kinande (ex. eribuga, erikola) ?',
            options: ['eri-', 'uku-', 'bo-'],
            correctIndex: 0,
            explanation: 'Le préfixe « eri- » (classe 5) est typique de l’infinitif en kinande.',
          },
          {
            id: 'q-26p-2-2',
            question: 'Quelle langue nilotique majeure est parlée à Mahagi, Aru et Djugu en Ituri ?',
            options: ['Lomongo', 'Alur (dho alur)', 'Kikongo'],
            correctIndex: 1,
            explanation: 'L’alur est une langue nilotique parlée dans le nord-est de l’Ituri.',
          },
          {
            id: 'q-26p-2-3',
            question: 'Que signifie « Wasingya » en kinande et en kirega ?',
            options: ['Merci', 'Au revoir', 'Eau'],
            correctIndex: 0,
            explanation: '« Wasingya » est la formule courante pour dire merci.',
          },
        ],
      },
      {
        id: 'langue-26p-l3',
        title: 'Grand Katanga & Grand Kasaï : Kibemba, Kiluba et Kitetela',
        durationMin: 4,
        summary: 'Haut-Katanga, Lualaba, Haut-Lomami, Tanganyika, Sankuru et Lomami.',
        paragraphs: [
          'Dans l’espace du Grand Katanga (Haut-Katanga, Lualaba, Haut-Lomami, Tanganyika), le kibemba (icibemba) utilise l’augment « uku- » à l’infinitif (ukulanda = parler, ukubomba = travailler). On salue par « Mulishani ? » ou « Mwapoleni ! » et on répond « Ndi bwino, natotela » (Je vais bien, merci).',
          'Le kiluba (kiluba kya Katanga), parlé à Kamina (Haut-Lomami) et dans le Tanganyika, se distingue par « Wajimuka ? » (Bonjour), « Biyampe » (Très bien), « Wafwa ko » (Merci) et « Mema » (Eau).',
          'Au Sankuru (Lodja, Lusambo, Katako-Kombe) et dans le nord de la Lomami et du Maniema, le kitetela (otetela) salue avec chaleur par « Moyo ! » ou le proverbe d’accueil « Losako ! », remercie par « Wambola » et dit « Ashi » pour l’eau.',
        ],
        keyPoints: [
          'Kibemba (Haut-Katanga / Lualaba) : Mulishani ? = Comment allez-vous ? · Natotela = Merci.',
          'Kiluba (Haut-Lomami / Tanganyika) : Wajimuka ? = Bonjour · Wafwa ko = Merci.',
          'Kitetela (Sankuru / Lodja) : Losako / Moyo = Salut · Wambola = Merci.',
        ],
        audioText:
          'Mulishani mukwai! Mwapoleni ku Lubumbashi. Ndi bwino sana, natotela. Tulebomba umulimo wesu mu mutende.',
        audioLang: 'kibemba',
        quiz: [
          {
            id: 'q-26p-3-1',
            question: 'Comment dit-on « Merci » en kibemba (Haut-Katanga / Lualaba) ?',
            options: ['Natotela', 'Wambola', 'Botondi'],
            correctIndex: 0,
            explanation: '« Natotela » (ou « Twatotela » au pluriel) signifie merci en kibemba.',
          },
          {
            id: 'q-26p-3-2',
            question: 'Dans quelle province le kitetela (otetela) est-il principalement parlé ?',
            options: ['Sankuru (Lodja, Lusambo)', 'Kongo-Central', 'Nord-Ubangi'],
            correctIndex: 0,
            explanation: 'Le kitetela est la langue principale de la province du Sankuru.',
          },
          {
            id: 'q-26p-3-3',
            question: 'Que signifie « Wafwa ko » en kiluba ?',
            options: ['Au revoir', 'Merci', 'À demain'],
            correctIndex: 1,
            explanation: '« Wafwa ko » (ou « Mwafwa ko ») signifie merci en kiluba.',
          },
        ],
      },
      {
        id: 'langue-26p-l4',
        title: 'Grand Équateur, Kwango & Uélés : Lomongo, Kiyaka, Pazande et Ngbandi',
        durationMin: 5,
        summary: 'Relier l’Ouest, la cuvette centrale et le grand Nord à travers les 26 provinces.',
        paragraphs: [
          'Dans la cuvette centrale (Équateur, Tshuapa, Mongala, Mai-Ndombe), le lomongo est célèbre pour son salut « Losako ! », son mot « Botondi » (Merci) et son préfixe verbal « bo- » (boloba = parler, bokamba = travailler). Dans le Kwango (Kenge, Popokabaka) et à Kinshasa, le kiyaka partage la racine Kongo : « Mbote ! », « Kikuma ? » (Comment vas-tu ?), « Matondo » (Merci) et « Mamba » (Eau).',
          'Au grand Nord, on découvre deux langues oubanguiennes non bantoues fascinantes : le pazande dans le Haut-Uélé et le Bas-Uélé (Isiro, Dungu, Buta, Bondo) avec « Boro ! », « Tambuahe » (Merci) et « Ime » (Eau) ; et le ngbandi dans le Nord-Ubangi (Gbadolite) et le Sud-Ubangi (Gemena) avec « Bala o ! », « Singila » (Merci) et « Ngu » (Eau).',
          'Ensemble, avec le lingala, le swahili, le kikongo, le tshiluba, le mashi, le kihavu et le kinyarwanda, ces langues couvrent l’ensemble des 26 provinces de la République Démocratique du Congo.',
        ],
        keyPoints: [
          'Lomongo (Équateur / Tshuapa) : Losako = Salut · Botondi = Merci · boloba = parler.',
          'Kiyaka (Kwango) : Kikuma ? = Comment vas-tu ? · Matondo = Merci.',
          'Pazande (Uélés) & Ngbandi (Ubangi) : Tambuahe / Singila = Merci · verbes à radical invariable.',
        ],
        audioText:
          'Losako la bino e Mbandaka na Boende! Botondi mingi mpoya lisalisi. Tolangana na bofuto mpe bondeko.',
        audioLang: 'lomongo',
        quiz: [
          {
            id: 'q-26p-4-1',
            question: 'Dans quelles provinces parle-t-on principalement le pazande ?',
            options: [
              'Haut-Uélé et Bas-Uélé',
              'Haut-Katanga et Lualaba',
              'Kasaï et Kasaï-Central',
            ],
            correctIndex: 0,
            explanation: 'Le pazande est une langue oubanguienne majeure du Haut-Uélé et du Bas-Uélé.',
          },
          {
            id: 'q-26p-4-2',
            question: 'Que signifie « Botondi mingi » en lomongo ?',
            options: ['Bonjour à tous', 'Merci beaucoup', 'Eau fraîche'],
            correctIndex: 1,
            explanation: 'En lomongo, « Botondi » signifie merci et « mingi » signifie beaucoup.',
          },
          {
            id: 'q-26p-4-3',
            question: 'Comment dit-on « Merci » en ngbandi (Nord-Ubangi et Sud-Ubangi) ?',
            options: ['Singila', 'Natotela', 'Wakoze'],
            correctIndex: 0,
            explanation: 'En ngbandi, on remercie avec le mot « Singila ».',
          },
        ],
      },
    ],
  },

  // ======================== CULTURE ========================
  {
    id: 'culture-histoire-geo',
    sectionId: 'culture',
    title: 'Histoire et géographie de la RDC',
    subtitle: 'Des grands royaumes anciens aux 26 provinces et au fleuve Congo.',
    level: 'Débutant',
    pathwayId: 'path-culture',
    estimatedMinutes: 13,
    isFree: true,
    lessons: [
      {
        id: 'culture-1-l1',
        title: 'Les grands royaumes et empires avant 1885',
        durationMin: 4,
        summary: 'Kongo, Luba, Lunda et Kuba : une histoire organisée et brillante.',
        paragraphs: [
          'Bien avant la période coloniale, le territoire de l’actuelle République Démocratique du Congo abritait des royaumes puissants et organisés, dotés de lois, de monnaies d’échange (coquillages nzimbu, croisettes de cuivre du Katanga) et d’un artisanat raffiné.',
          'Le Royaume Kongo (à l’ouest, autour de Mbanza-Kongo) entretenait des échanges diplomatiques dès la fin du XVe siècle. Au centre et au sud-est, les empires Luba et Lunda et le Royaume Kuba rayonnaient par leur métallurgie, leurs sculptures et leur organisation politique.',
          'Connaître ces racines rappelle que les peuples du Congo ont une longue tradition de gouvernance, d’art et de commerce.',
        ],
        keyPoints: [
          'Les royaumes Kongo, Luba, Lunda et Kuba étaient structurés bien avant 1885.',
          'Les croisettes de cuivre et tissus raphia servaient aussi de monnaie d’échange.',
          'Cette histoire nourrit encore les langues et arts actuels de la RDC.',
        ],
        audioText:
          'Avant l’époque coloniale, des royaumes organisés comme le Kongo, les empires Luba et Lunda et le Royaume Kuba rayonnaient déjà par leur art, leur commerce et leur gouvernance.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c1-1-1',
            question: 'Lequel de ces ensembles faisait partie des grands royaumes historiques de la région ?',
            options: ['Le Royaume Kongo et les empires Luba-Lunda', 'L’Empire romain', 'La dynastie Ming'],
            correctIndex: 0,
            explanation:
              'Les royaumes Kongo, Kuba, Luba et Lunda sont des piliers de l’histoire précoloniale congolaise.',
          },
          {
            id: 'q-c1-1-2',
            question: 'À quoi servaient notamment les croisettes de cuivre du Katanga ?',
            options: [
              'De monnaie d’échange et symbole de valeur',
              'De jouets pour bébés uniquement',
              'D’antennes radio',
            ],
            correctIndex: 0,
            explanation:
              'Les croisettes de cuivre étaient utilisées comme monnaie régionale dans les échanges.',
          },
          {
            id: 'q-c1-1-3',
            question: 'Quel enseignement principal tire-t-on de l’étude des royaumes anciens ?',
            options: [
              'Que les sociétés congolaises avaient déjà organisation, droit et savoir-faire',
              'Qu’il n’existait aucun commerce avant 1900',
              'Que personne ne voyageait dans le bassin du Congo',
            ],
            correctIndex: 0,
            explanation:
              'Les archives orales et archéologiques montrent des systèmes politiques et commerciaux avancés.',
          },
        ],
      },
      {
        id: 'culture-1-l2',
        title: 'Du 30 juin 1960 à la RDC d’aujourd’hui',
        durationMin: 4,
        summary: 'L’indépendance, la devise nationale et les repères civiques.',
        paragraphs: [
          'Le 30 juin 1960, la République Démocratique du Congo accède à son indépendance, portée par des figures historiques et l’aspiration populaire à la dignité et à la souveraineté.',
          'Les symboles de la nation unissent les 26 provinces : le drapeau bleu ciel traversé d’une bande rouge bordée de jaune avec une étoile jaune, l’hymne national « Debout Congolais » et la devise « Justice – Paix – Travail ».',
          'Comprendre les dates clés (4 janvier, 17 mai, 30 juin, 1er août) aide chaque jeune citoyen à situer son pays dans le temps.',
        ],
        keyPoints: [
          'Indépendance proclamée le 30 juin 1960.',
          'Devise nationale : Justice – Paix – Travail.',
          'Hymne national : « Debout Congolais ».',
        ],
        audioText:
          'Le 30 juin 1960 marque l’indépendance de la République Démocratique du Congo. Sa devise est Justice, Paix, Travail et son hymne national est Debout Congolais.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c1-2-1',
            question: 'Quelle est la date de l’indépendance de la RDC ?',
            options: ['15 août 1958', '30 juin 1960', '24 novembre 1965'],
            correctIndex: 1,
            explanation: 'Le 30 juin 1960 est la fête nationale de l’indépendance de la RDC.',
          },
          {
            id: 'q-c1-2-2',
            question: 'Quelle est la devise officielle de la RDC ?',
            options: [
              'Unité – Travail – Progrès',
              'Justice – Paix – Travail',
              'Liberté – Égalité – Fraternité',
            ],
            correctIndex: 1,
            explanation: 'La devise inscrite dans la Constitution est « Justice – Paix – Travail ».',
          },
          {
            id: 'q-c1-2-3',
            question: 'Que symbolise la bande rouge sur le drapeau de la RDC ?',
            options: [
              'Le sang des martyrs de l’indépendance et de la souveraineté',
              'La mer Méditerranée',
              'Les neiges éternelles',
            ],
            correctIndex: 0,
            explanation:
              'Le bleu symbolise la paix, le jaune la richesse du pays, et le rouge le sang des martyrs.',
          },
        ],
      },
      {
        id: 'culture-1-l3',
        title: 'Le fleuve Congo, les 26 provinces et la biodiversité',
        durationMin: 5,
        summary: 'Géographie d’un pays-continent au cœur de l’Afrique.',
        paragraphs: [
          'Avec environ 2 345 409 km², la RDC est le deuxième plus grand pays d’Afrique. Elle est divisée depuis 2015 en 26 provinces, avec Kinshasa comme capitale.',
          'Le fleuve Congo (environ 4 700 km) traverse le pays en arc de cercle, traversant l’équateur deux fois. Il constitue une voie vitale pour le transport entre Kisangani, Mbandaka et Kinshasa, et possède un potentiel hydroélectrique immense (barrages d’Inga).',
          'À l’est, les grands lacs (Édouard, Kivu, Tanganyika) et les parcs nationaux comme Virunga, Garamba, Kahuzi-Biega et la Salonga abritent des trésors uniques au monde, dont le bonobo, l’okapi et le gorille des montagnes.',
        ],
        keyPoints: [
          '26 provinces · Superficie d’environ 2,34 millions de km².',
          'Le fleuve Congo mesure ~4 700 km et traverse deux fois l’équateur.',
          'Faune endémique précieuse : okapi, bonobo, gorille des montagnes.',
        ],
        audioText:
          'La RDC compte vingt-six provinces autour d’un fleuve majeur de quatre mille sept cents kilomètres : le fleuve Congo. Ses parcs protègent l’okapi, le bonobo et le gorille des montagnes.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c1-3-1',
            question: 'Combien de provinces compte actuellement la RDC ?',
            options: ['11 provinces', '26 provinces', '32 provinces'],
            correctIndex: 1,
            explanation:
              'Depuis le découpage territorial effectif en 2015, la RDC compte 26 provinces.',
          },
          {
            id: 'q-c1-3-2',
            question: 'Quelle particularité géographique possède le fleuve Congo ?',
            options: [
              'Il traverse l’équateur deux fois',
              'Il se jette dans l’océan Indien',
              'Il gèle en hiver',
            ],
            correctIndex: 0,
            explanation:
              'Le fleuve décrit une grande boucle au nord qui coupe la ligne de l’équateur à deux reprises.',
          },
          {
            id: 'q-c1-3-3',
            question: 'Quel animal emblématique vit uniquement à l’état sauvage en RDC ?',
            options: ['Le kangourou', 'L’okapi et le bonobo', 'Le manchot'],
            correctIndex: 1,
            explanation:
              'L’okapi (forêt de l’Ituri) et le bonobo (cuvette centrale) sont endémiques à la RDC.',
          },
        ],
      },
    ],
  },
  {
    id: 'culture-traditions-patrimoine',
    sectionId: 'culture',
    title: 'Patrimoine, arts Kuba et traditions congolaises',
    subtitle: 'Rumba, textiles raphia, cuisine et hospitalité.',
    level: 'Intermédiaire',
    pathwayId: 'path-culture',
    estimatedMinutes: 12,
    isFree: false,
    lessons: [
      {
        id: 'culture-2-l1',
        title: 'La rumba congolaise, patrimoine mondial de l’UNESCO',
        durationMin: 4,
        summary: 'Histoire d’une musique qui a fait danser tout le continent.',
        paragraphs: [
          'Inscrite en décembre 2021 au patrimoine culturel immatériel de l’UNESCO, la rumba congolaise est née le long des deux rives du fleuve Congo, à Kinshasa et Brazzaville, en mêlant rythmes traditionnels bantous et influences afro-cubaines.',
          'Des pionniers comme Wendo Kolosoy, Grand Kallé (avec « Indépendance Cha Cha » en 1960), Franco Luambo Makiadi, Tabu Ley Rochereau, Abeti Masikini ou Papa Wemba ont façonné un art qui raconte la vie quotidienne, l’amour et l’histoire sociale.',
          'Au-delà de la danse, la rumba est un vecteur d’unité entre provinces et générations.',
        ],
        keyPoints: [
          'Reconnue par l’UNESCO en 2021.',
          'Fusion des rythmes bantous et de sonorités afro-cubaines.',
          '« Indépendance Cha Cha » a accompagné le tournant de 1960.',
        ],
        audioText:
          'La rumba congolaise, inscrite à l’UNESCO depuis 2021, unit les deux rives du fleuve Congo. De Grand Kallé à Papa Wemba, elle raconte la mémoire et la joie du peuple congolais.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c2-1-1',
            question: 'En quelle année la rumba congolaise a-t-elle été inscrite au patrimoine de l’UNESCO ?',
            options: ['2005', '2021', '1990'],
            correctIndex: 1,
            explanation: 'L’UNESCO a reconnu la rumba congolaise en décembre 2021.',
          },
          {
            id: 'q-c2-1-2',
            question: 'Quel titre célèbre de Grand Kallé est lié à l’année 1960 ?',
            options: ['Indépendance Cha Cha', 'Mbote Kinshasa', 'Congo River'],
            correctIndex: 0,
            explanation: '« Indépendance Cha Cha » reste l’hymne populaire de l’indépendance.',
          },
          {
            id: 'q-c2-1-3',
            question: 'Quelles influences ont nourri la rumba congolaise ?',
            options: [
              'Rythmes traditionnels d’Afrique centrale et musiques afro-cubaines',
              'Musique classique viennoise uniquement',
              'Chants celtiques',
            ],
            correctIndex: 0,
            explanation:
              'Les musiciens congolais ont réinterprété les sons cubains avec les rythmes locaux.',
          },
        ],
      },
      {
        id: 'culture-2-l2',
        title: 'Les tissus Kuba, masques et arts visuels',
        durationMin: 4,
        summary: 'Comprendre la géométrie du raphia et la richesse artisanale.',
        paragraphs: [
          'Les velours du Kasaï, tissés par le peuple Kuba à partir de fibres de palmier raphia, sont célèbres dans les musées du monde entier pour leurs motifs géométriques complexes : losanges, chevrons et entrelacs asymétriques.',
          'Chaque motif porte un nom et une signification liée à la nature, aux proverbes ou à la dignité sociale. Ce savoir-faire demande patience, précision mathématique et transmission entre générations.',
          'De l’École des Beaux-Arts de Kinshasa aux sculpteurs de bois du Bandundu et du Kivu, la création congolaise relie tradition et art contemporain.',
        ],
        keyPoints: [
          'Les tissus Kuba utilisent la fibre naturelle de palmier raphia.',
          'Les motifs géométriques transmettent proverbes et statuts.',
          'L’art congolais allie précision mathématique et sens symbolique.',
        ],
        audioText:
          'Les velours du Kasaï en fibre de raphia expriment une véritable géométrie vivante. Chaque losange ou ligne brisée rappelle un proverbe ou une histoire.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c2-2-1',
            question: 'À partir de quelle matière naturelle sont fabriqués les tissus traditionnels Kuba ?',
            options: ['Fibres de palmier raphia', 'Laine de mouton polaire', 'Plastique recyclé'],
            correctIndex: 0,
            explanation: 'Les fibres extraites des feuilles de raphia sont tissées puis brodées.',
          },
          {
            id: 'q-c2-2-2',
            question: 'Quelle caractéristique distingue visuellement les velours du Kasaï ?',
            options: [
              'Des motifs géométriques précis porteurs de sens',
              'Des pages d’écriture imprimées',
              'L’absence totale de motifs',
            ],
            correctIndex: 0,
            explanation:
              'Losanges, zigzags et entrelacs portent chacun un nom traditionnel.',
          },
          {
            id: 'q-c2-2-3',
            question: 'Dans quelle région historique se situe l’art Kuba ?',
            options: ['Le Grand Kasaï', 'Le Sahara', 'La côte atlantique nord'],
            correctIndex: 0,
            explanation: 'Le Royaume Kuba s’est épanoui entre les rivières Kasaï et Sankuru.',
          },
        ],
      },
      {
        id: 'culture-2-l3',
        title: 'Solidarité communautaire (Liklemba / Salongo) et gastronomie',
        durationMin: 4,
        summary: 'Entraide financière, travaux collectifs et diversité culinaire.',
        paragraphs: [
          'L’entraide est au cœur de la vie sociale en RDC. Le « liklemba » (tontine solidaire) permet à des commerçantes, étudiants ou voisins de cotiser ensemble à tour de rôle pour financer un projet, des frais scolaires ou un commerce.',
          'Le « salongo » désigne l’action citoyenne collective d’entretien et de propreté du quartier ou du village.',
          'Côté cuisine, chaque province a ses spécialités : pondu (feuilles de manioc), liboke de poisson en feuille de bananier, sombe, sambaza du lac Kivu, fufu de maïs ou de manioc, et chikwangue.',
        ],
        keyPoints: [
          'Liklemba = épargne collective tournante basée sur la confiance.',
          'Salongo = nettoyage et amélioration collective du milieu de vie.',
          'Une cuisine riche fondée sur des produits frais de chaque terroir.',
        ],
        audioText:
          'La solidarité congolaise s’exprime dans le liklemba pour s’entraider financièrement, dans le salongo pour entretenir le quartier, et autour des plats partagés.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c2-3-1',
            question: 'Qu’est-ce que le « liklemba » en RDC ?',
            options: [
              'Une danse de mariage',
              'Une tontine d’épargne et d’entraide tournante entre membres',
              'Un impôt municipal',
            ],
            correctIndex: 1,
            explanation:
              'Le liklemba permet d’épargner ensemble et de recevoir tour à tour la cagnotte.',
          },
          {
            id: 'q-c2-3-2',
            question: 'Quel est le but du « salongo » ?',
            options: [
              'Nettoyer et assainir collectivement son quartier ou école',
              'Fermer les routes sans raison',
              'Vendre des billets de concert',
            ],
            correctIndex: 0,
            explanation:
              'Le salongo rassemble les habitants pour la propreté des rues, caniveaux et espaces publics.',
          },
          {
            id: 'q-c2-3-3',
            question: 'Comment cuit-on traditionnellement le « liboke » ?',
            options: [
              'Enveloppé dans des feuilles (souvent de bananier) à l’étouffée',
              'Frit dans un litre d’huile',
              'Servi cru avec de la glace',
            ],
            correctIndex: 0,
            explanation:
              'La cuisson en papillote de feuilles préserve les arômes et les nutriments.',
          },
        ],
      },
    ],
  },
  {
    id: 'culture-citoyennete',
    sectionId: 'culture',
    title: 'Citoyenneté active et vie communautaire',
    subtitle: 'Droits, devoirs, vérification de l’information et engagement local.',
    level: 'Avancé',
    pathwayId: 'path-culture',
    estimatedMinutes: 13,
    isFree: false,
    lessons: [
      {
        id: 'culture-3-l1',
        title: 'Droits fondamentaux et devoirs du citoyen',
        durationMin: 4,
        summary: 'Équilibre entre libertés constitutionnelles et responsabilités quotidiennes.',
        paragraphs: [
          'Être citoyen congolais, c’est connaître ses droits protégés par la Constitution : droit à l’éducation, liberté d’expression, égalité devant la loi et droit à un environnement sain.',
          'Mais chaque droit s’accompagne de devoirs concrets : respecter les biens publics (écoles, routes, hôpitaux), payer les taxes justes, protéger les plus vulnérables et refuser la corruption au quotidien.',
          'Le civisme commence dans les petits gestes : ne pas jeter d’ordures dans les caniveaux, respecter les files d’attente et écouter les autres avec respect.',
        ],
        keyPoints: [
          'Connaître ses droits permet de les défendre pacifiquement.',
          'Protéger les infrastructures publiques profite à toute la communauté.',
          'Le civisme quotidien construit la confiance collective.',
        ],
        audioText:
          'La citoyenneté unit droits et devoirs : accéder à l’éducation et s’exprimer librement tout en prenant soin des biens communs et de l’environnement.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c3-1-1',
            question: 'Lequel de ces gestes relève du civisme quotidien ?',
            options: [
              'Prendre soin du mobilier de son école et ne rien jeter dans les caniveaux',
              'Passer devant tout le monde sans raison',
              'Dégrader un panneau public',
            ],
            correctIndex: 0,
            explanation:
              'Respecter les biens communs et l’espace public protège la qualité de vie de tous.',
          },
          {
            id: 'q-c3-1-2',
            question: 'Pourquoi faut-il connaître ses droits fondamentaux ?',
            options: [
              'Pour vivre en citoyen éclairé et agir dans le respect de la loi',
              'Pour ne plus respecter aucune règle',
              'Uniquement pour les avocats',
            ],
            correctIndex: 0,
            explanation:
              'Chaque citoyen, quel que soit son métier, bénéficie des droits constitutionnels.',
          },
          {
            id: 'q-c3-1-3',
            question: 'Que permet l’égalité devant la loi ?',
            options: [
              'Que chaque citoyen ait droit à la même justice sans discrimination',
              'Que seuls les habitants de la capitale votent',
              'Que les règles changent selon les amis',
            ],
            correctIndex: 0,
            explanation:
              'L’égalité garantit les mêmes droits et devoirs à toutes les citoyennes et tous les citoyens.',
          },
        ],
      },
      {
        id: 'culture-3-l2',
        title: 'Lutter contre les rumeurs et vérifier l’information',
        durationMin: 5,
        summary: 'Éviter la désinformation sur WhatsApp et les réseaux sociaux.',
        paragraphs: [
          'Sur WhatsApp ou Facebook, de fausses nouvelles (« fake news ») circulent vite et peuvent créer la panique ou des conflits inutiles. Avant de transférer un message alarmant (« Partagez à 10 personnes ! »), prenez 30 secondes pour vérifier.',
          'Posez 3 questions : 1) Qui est l’auteur ou le média d’origine ? Est-ce une source fiable ? 2) Y a-t-il une date précise et un lieu vérifiable ? 3) Une autre source sérieuse confirme-t-elle l’information ?',
          'Si vous avez un doute, ne transférez pas : briser la chaîne d’une rumeur protège votre entourage.',
        ],
        keyPoints: [
          'Méfiez-vous des messages « transférés de nombreuses fois » sans source.',
          'Vérifiez la date, l’auteur et une seconde source fiable.',
          'Dans le doute, ne partagez pas.',
        ],
        audioText:
          'Avant de transférer une information sensible sur WhatsApp, vérifiez toujours la source, la date et la confirmation par un média reconnu. Dans le doute, abstenez-vous.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c3-2-1',
            question: 'Quel indice doit éveiller votre méfiance sur WhatsApp ?',
            options: [
              'Un message sans source claire demandant de partager d’urgence à 20 contacts',
              'Un communiqué daté et signé d’une institution vérifiable',
              'Un article accompagné de références précises',
            ],
            correctIndex: 0,
            explanation:
              'L’urgence artificielle et l’absence d’auteur sont typiques des rumeurs virales.',
          },
          {
            id: 'q-c3-2-2',
            question: 'Que faire si vous recevez une photo choquante sans contexte ?',
            options: [
              'La transférer tout de suite avec un commentaire',
              'Vérifier sa date et son origine avant toute diffusion',
              'L’imprimer et l’afficher',
            ],
            correctIndex: 1,
            explanation:
              'De vieilles images d’un autre pays sont souvent réutilisées hors contexte.',
          },
          {
            id: 'q-c3-2-3',
            question: 'Quel est le réflexe le plus responsable face à une information non vérifiée ?',
            options: ['Ne pas la partager', 'La publier dans 5 groupes', 'Inventer une suite'],
            correctIndex: 0,
            explanation: 'Ne pas relayer une info douteuse évite de propager de fausses alertes.',
          },
        ],
      },
      {
        id: 'culture-3-l3',
        title: 'Monter une initiative utile dans son quartier',
        durationMin: 4,
        summary: 'Passer de l’idée à une action locale concrète et mesurable.',
        paragraphs: [
          'Que ce soit un club de lecture pour enfants, une campagne de propreté ou un atelier d’apprentissage du numérique, les meilleurs projets locaux commencent petit et répondent à un besoin précis.',
          'Définissez un objectif clair (« Réunir 15 élèves chaque samedi pour lire »), identifiez les ressources déjà disponibles sur place (cour d’école, tableau, bénévoles) et tenez un suivi simple des participants.',
          'La régularité et la transparence attirent naturellement la confiance des parents, des chefs de quartier et des partenaires.',
        ],
        keyPoints: [
          'Partir d’un besoin concret observé autour de soi.',
          'Commencer petit avec les ressources locales disponibles.',
          'La régularité et la transparence construisent la confiance.',
        ],
        audioText:
          'Pour réussir un projet citoyen local, identifiez un besoin précis, commencez avec les moyens du quartier et soyez régulier et transparent.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-c3-3-1',
            question: 'Par quoi vaut-il mieux commencer une initiative communautaire ?',
            options: [
              'Un petit projet concret répondant à un besoin réel du quartier',
              'Attendre des millions de dollars sans rien faire',
              'Copier un projet sans consulter les habitants',
            ],
            correctIndex: 0,
            explanation:
              'Des actions simples et régulières prouvent leur utilité et mobilisent autour d’elles.',
          },
          {
            id: 'q-c3-3-2',
            question: 'Qu’est-ce qui renforce le plus la confiance des participants dans une action collective ?',
            options: [
              'La transparence et la régularité',
              'Les promesses exagérées',
              'Le secret total sur les activités',
            ],
            correctIndex: 0,
            explanation:
              'La clarté dans les résultats et les comptes fidélise la communauté.',
          },
          {
            id: 'q-c3-3-3',
            question: 'Pourquoi écouter les habitants avant de lancer une activité ?',
            options: [
              'Pour adapter la solution aux vraies attentes du terrain',
              'Pour ralentir le projet',
              'Cela n’a aucune utilité',
            ],
            correctIndex: 0,
            explanation:
              'Un projet co-construit avec les bénéficiaires est beaucoup plus durable.',
          },
        ],
      },
    ],
  },

  {
    id: 'culture-peuples-ouest-centre',
    sectionId: 'culture',
    title: 'Peuples & cultures de l’Ouest et de la Cuvette (10 provinces)',
    subtitle: 'Kinshasa, Kongo-Central, Kwango, Kwilu, Mai-Ndombe, Équateur, Tshuapa, Mongala, Nord & Sud-Ubangi.',
    level: 'Intermédiaire',
    pathwayId: 'path-culture',
    estimatedMinutes: 15,
    isFree: true,
    lessons: [
      {
        id: 'cul-oc-l1',
        title: 'Kinshasa & Kongo-Central : Bateke-Humbu, Bakongo et héritage Kongo dia Ntotila',
        durationMin: 5,
        summary: 'Des chefferies du Pool Malebo aux traditions Ntandu, Ndibu, Manianga, Yombe et Solongo.',
        paragraphs: [
          'À Kinshasa, les communautés autochtones Bateke et Bahumbu veillent sur les terres coutumières de Maluku et Nsele, héritières de l’ancien royaume Tio/Anziku. Kinshasa est aussi le berceau de la Rumba congolaise (patrimoine immatériel de l’UNESCO), des tontines solidaires (likilemba), des travaux collectifs (salongo) et d’une gastronomie fluviale célèbre pour le maboke, le pondu et la chikwangue.',
          'Dans le Kongo-Central (chef-lieu Matadi), les peuples Bakongo (Ntandu, Ndibu, Manianga, Besi Ngombe, Yombe, Solongo, Woyo) perpétuent la mémoire du grand royaume Kongo dia Ntotila et de Mbanza Kongo. Leur art sacré rayonne par les statues protectrices nkisi nkondi, les pierres tombales mintadi, les calebasses gravées woyo, les nattes de raphia et le système matrilinéaire centré sur le noko (oncle maternel).',
          'Sur les plans linguistique et spirituel, le kikongo (avec ses variantes kiyombe, kimanyanga, kintandu, kisolongo, kiwoyo et kituba) cohabite avec le kiteke/kihumbu et le lingala de Kinshasa dans un esprit d’hospitalité (« Boyei malamu », « Lutondo »).',
        ],
        keyPoints: [
          'Bateke et Bahumbu sont les peuples autochtones du Pool Malebo (Kinshasa).',
          'Le Kongo-Central rassemble Yombe, Manianga, Ntandu, Ndibu, Solongo et Woyo.',
          'Le noko (oncle maternel), les mintadi et le nkisi marquent la culture Kongo.',
        ],
        audioText:
          'À Kinshasa et au Kongo-Central, les peuples Bateke, Bahumbu et Bakongo perpétuent l’héritage du royaume Tio et du Kongo dia Ntotila, la Rumba congolaise, les statues mintadi et la solidarité clanique.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-coc-1-1',
            question: 'Quels peuples veillent traditionnellement sur les terres coutumières de Maluku et Nsele à Kinshasa ?',
            options: [
              'Les Bateke et Bahumbu',
              'Les Mangbetu et Azande',
              'Les Alur et Lugbara',
            ],
            correctIndex: 0,
            explanation:
              'Les Bateke et Bahumbu sont les gardiens ancestraux des terres du Pool Malebo à Kinshasa.',
          },
          {
            id: 'q-coc-1-2',
            question: 'Dans la tradition matrilinéaire Kongo, quel rôle majeur porte le « noko » ?',
            options: [
              'L’oncle maternel, conseiller et pilier de la lignée',
              'Un tambour de guerre en bronze',
              'Un plat à base de manioc fermenté',
            ],
            correctIndex: 0,
            explanation:
              'Le noko (oncle maternel) détient une autorité morale et protectrice centrale au sein du kanda (clan) bakongo.',
          },
          {
            id: 'q-coc-1-3',
            question: 'Que sont les « mintadi » célèbres dans l’art du Kongo-Central ?',
            options: [
              'Des sculptures en stéatite (pierre tendre) incarnant la sagesse et le recueillement',
              'Des pirogues de course sur le lac Kivu',
              'Des chants pastoraux de l’Ituri',
            ],
            correctIndex: 0,
            explanation:
              'Les mintadi (« gardiens ») sont des sculptures en pierre tendre emblématiques du Kongo-Central.',
          },
        ],
      },
      {
        id: 'cul-oc-l2',
        title: 'Grand Bandundu (Kwango, Kwilu, Mai-Ndombe) : Bayaka, Bapende, Basuku, Bayanzi & Sakata',
        durationMin: 5,
        summary: 'Des masques mukanda et minganji aux royautés de l’Inongo et du Kwilu.',
        paragraphs: [
          'Le Kwango (Kenge) est la terre du royaume Lunda-Yaka dirigé par le Kyambvu, où vivent les Bayaka, Basuku, Bapende, Baholo et Bambala. La culture yaka et suku est célèbre dans le monde entier pour les masques d’initiation mukanda (kakuungu, mbawa) et la sculpture de statuettes et d’appuie-têtes en bois.',
          'Le Kwilu (Bandundu-ville, Kikwit, Gungu, Idiofa) abrite les Bapende, Bambunda, Bayanzi, Badinga, Bambala, Batsamba et Bakwese. Le festival Gungu met à l’honneur les grands masques minganji en raphia, la danse acrobatique des échassiers et le gong de message mondo.',
          'Dans le Mai-Ndombe (Inongo, Kwamouth, Kutu, Mushie), autour du lac Mai-Ndombe, cohabitent les Ntomba, Basengele, Baboma, Basakata, Batende, Ekonda et Batwa. Les rites ekopo, les coiffures sculptées ntomba et la cuisine du poisson mboto fumé et du ngai-ngai illustrent la symbiose entre forêt, lac et savane.',
        ],
        keyPoints: [
          'Le Kwango porte l’héritage du royaume Yaka (Kyambvu) et les rites mukanda.',
          'Le Kwilu rayonne par les masques Pende (minganji, mbuya) et la culture Yanzi et Mbunda.',
          'Le Mai-Ndombe unit peuples lacustres Ntomba, Sakata, Baboma et communautés Batwa.',
        ],
        audioText:
          'Du Kwango au Mai-Ndombe en passant par le Kwilu, les peuples Bayaka, Basuku, Bapende, Bayanzi, Bambunda, Basakata et Ntomba illustrent l’art des masques mukanda et minganji et la vie autour des rivières.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-coc-2-1',
            question: 'Quel festival culturel du Kwilu célèbre notamment les célèbres masques Pende (minganji) ?',
            options: [
              'Le Festival de Gungu',
              'Le Festival d’Amani',
              'Le Festival de Baraka',
            ],
            correctIndex: 0,
            explanation:
              'Le Festival de Gungu au Kwilu réunit les troupes de masques Pende, Mbunda, Suku et Mbala.',
          },
          {
            id: 'q-coc-2-2',
            question: 'Comment appelle-t-on l’école traditionnelle d’initiation chez les Bayaka et Basuku ?',
            options: [
              'Le mukanda',
              'Le bukavu',
              'Le kasala',
            ],
            correctIndex: 0,
            explanation:
              'Le mukanda enseigne l’endurance, les proverbes et la responsabilité civique et artistique aux jeunes.',
          },
          {
            id: 'q-coc-2-3',
            question: 'Quels peuples vivent autour du lac Mai-Ndombe dans la province du Mai-Ndombe ?',
            options: [
              'Les Ntomba, Basengele, Basakata, Baboma et Batwa',
              'Les Bafuliiru et Bavira uniquement',
              'Les Batabwa et Balamba uniquement',
            ],
            correctIndex: 0,
            explanation:
              'Les rives du lac Mai-Ndombe et du fleuve abritent les peuples Ntomba, Basengele, Basakata, Baboma, Batende et Batwa.',
          },
        ],
      },
      {
        id: 'cul-oc-l3',
        title: 'Cuvette centrale & Ubangi (Équateur, Tshuapa, Mongala, Nord & Sud-Ubangi)',
        durationMin: 5,
        summary: 'L’univers Mongo-Nkundo, les peuples Ngombe, Ngbandi, Ngbaka, Mbandja et Batwa.',
        paragraphs: [
          'En Équateur (Mbandaka) et dans la Tshuapa (Boende), la grande famille Mongo (Nkundo, Ekonda, Ntomba, Bolia, Bokote, Bongando) et les peuples riverains Bobangi, Lobala et Batwa partagent l’épopée orale de Lianja et Nsongo, rythmée par le tambour à fente lokole qui transmet les messages d’un village forestier à l’autre.',
          'Dans la Mongala (Lisala, Bumba, Bongandanga), les peuples Ngombe, Budza (Mbudza), Bapoto et Mongo perpétuent les chants polyphoniques de pêcheurs, le fer forgé traditionnel et les préparations d’ignames, chenilles mbinzo et feuilles de fumbwa.',
          'Dans le Nord-Ubangi (Gbadolite) et le Sud-Ubangi (Gemena, Zongo), se rencontrent les peuples oubanguiens et bantous : Ngbandi, Ngbaka (Ngbaka Minangende), Mbandja, Bwaka, Ngombe et Togbo. Leur patrimoine s’exprime dans le jeu d’awale (kpo), les masques d’initiation gaza, les luths-harpes kundi et une cuisine généreuse à l’huile de palme (mwamba) et sésame.',
        ],
        keyPoints: [
          'Le lokole (tambour parleur) et l’épopée de Lianja unissent l’aire culturelle Mongo.',
          'La Mongala rassemble Ngombe, Budza, Bapoto et Mongo le long du fleuve Congo.',
          'L’Ubangi réunit les peuples Ngbandi, Ngbaka, Mbandja, Ngombe et le patrimoine oubanguien.',
        ],
        audioText:
          'De Mbandaka à Boende, Lisala, Gbadolite et Gemena, les peuples Mongo, Ekonda, Ngombe, Budza, Ngbandi, Ngbaka et Mbandja partagent le tambour parleur lokole, l’épopée de Lianja et les arts oubanguiens.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-coc-3-1',
            question: 'À quoi servait traditionnellement le tambour à fente « lokole » dans la Cuvette centrale ?',
            options: [
              'À transmettre des messages codés sur de longues distances entre villages',
              'À moudre le maïs pour le bukari',
              'À mesurer le niveau du lac Tanganyika',
            ],
            correctIndex: 0,
            explanation:
              'Le lokole reproduit les tons de la langue lomongo et sert de télégraphe sonore dans la forêt.',
          },
          {
            id: 'q-coc-3-2',
            question: 'Quelle grande épopée orale appartient au patrimoine des peuples Mongo de l’Équateur et de la Tshuapa ?',
            options: [
              'L’épopée de Lianja',
              'L’épopée de Mwindo uniquement',
              'La légende de Chibinda Ilunga uniquement',
            ],
            correctIndex: 0,
            explanation:
              'L’épopée de Lianja et de sa sœur Nsongo retrace les origines et valeurs héroïques du peuple Mongo.',
          },
          {
            id: 'q-coc-3-3',
            question: 'Quels peuples caractérisent particulièrement le Nord-Ubangi et le Sud-Ubangi ?',
            options: [
              'Les Ngbandi, Ngbaka, Mbandja, Ngombe et Togbo',
              'Les Bashi, Bahavu et Banyindu',
              'Les Basongye et Bakanyok',
            ],
            correctIndex: 0,
            explanation:
              'Le Grand Ubangi est la terre d’accueil des cultures oubanguiennes (Ngbandi, Ngbaka, Mbandja, Togbo) et bantoues (Ngombe).',
          },
        ],
      },
    ],
  },

  {
    id: 'culture-peuples-nord-est-kivu',
    sectionId: 'culture',
    title: 'Peuples & cultures du Nord-Est, de l’Ituri, des Kivu et du Maniema (7 provinces)',
    subtitle: 'Tshopo, Bas-Uélé, Haut-Uélé, Ituri, Nord-Kivu, Sud-Kivu et Maniema.',
    level: 'Intermédiaire',
    pathwayId: 'path-culture',
    estimatedMinutes: 15,
    isFree: true,
    lessons: [
      {
        id: 'cul-nek-l1',
        title: 'Tshopo, Bas-Uélé & Haut-Uélé : Lokele, Wagenya, Azande, Mangbetu & Babua',
        durationMin: 5,
        summary: 'Des pêcheries Wagenya et langues sifflées Lokele aux cours royales Mangbetu et Zande.',
        paragraphs: [
          'Dans la Tshopo (Kisangani, Isangi, Ubundu, Opala, Banalia), cohabitent Lokele, Wagenya, Topoke, Turumbu, Bakumu, Babali, Lengola et Mbole. Les Wagenya sont célèbres dans le monde entier pour leurs échafaudages en bois et lianes tendus au-dessus des rapides du fleuve Congo, tandis que les Lokele maîtrisent un langage sifflé et tambouriné.',
          'Dans le Bas-Uélé (Buta, Bondo, Poko) et le Haut-Uélé (Isiro, Watsa, Dungu, Faradje), les peuples Azande, Babua (Ababua), Mangbetu, Meegye, Mamvu, Logo, Mayogo et Baka forment un carrefour unique entre mondes bantou, oubanguien et soudanique central.',
          'Les cours royales Mangbetu et Zande ont légué des chefs-d’œuvre célèbres : poteries anthropomorphes à long col, harpes courbes ornées de têtes sculptées, couteaux d’apparat trumbash, pagnes d’écorce battue et coiffures rayonnantes.',
        ],
        keyPoints: [
          'Les Wagenya, Lokele, Topoke, Turumbu, Bakumu et Mbole animent la Tshopo.',
          'Bas-Uélé et Haut-Uélé réunissent Azande, Mangbetu, Babua, Mamvu, Logo et Baka.',
          'Harpes sculptées, poteries mangbetu et échafaudages wagenya sont des trésors nationaux.',
        ],
        audioText:
          'Dans la Tshopo et les Uélé, les peuples Wagenya, Lokele, Topoke, Bakumu, Azande, Mangbetu et Babua brillent par les pêcheries sur les rapides du fleuve, les harpes sculptées et les poteries royales.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-cnek-1-1',
            question: 'Pour quelle technique spectaculaire de pêche le peuple Wagenya de Kisangani est-il célèbre ?',
            options: [
              'Des nasses en rotin suspendues à des échafaudages sur les rapides du fleuve Congo',
              'La pêche au filet sur la mer Atlantique à Moanda',
              'Des barrages en pierre volcanique sur le lac Kivu',
            ],
            correctIndex: 0,
            explanation:
              'Les chutes Wagenya à Kisangani abritent cette pêche acrobatique ancestrale transmise de génération en génération.',
          },
          {
            id: 'q-cnek-1-2',
            question: 'Quel peuple du Haut-Uélé est renommé pour ses poteries anthropomorphes et ses harpes sculptées ?',
            options: [
              'Le peuple Mangbetu (avec les Meegye)',
              'Le peuple Besi Ngombe',
              'Le peuple Tabwa',
            ],
            correctIndex: 0,
            explanation:
              'L’art royal Mangbetu (Isiro, Rungu) est internationalement reconnu pour ses céramiques et harpes anthropomorphes.',
          },
          {
            id: 'q-cnek-1-3',
            question: 'Quelles familles de langues se rencontrent dans les Uélé et la Tshopo ?',
            options: [
              'Bantoue (Lokele, Babua, Bakumu), Oubanguienne (Pazande) et Soudanique centrale (Mangbetu, Mamvu)',
              'Uniquement le lingala et le kikongo',
              'Uniquement le kinyarwanda',
            ],
            correctIndex: 0,
            explanation:
              'Le Nord-Est de la RDC est l’un des carrefours linguistiques les plus riches du continent africain.',
          },
        ],
      },
      {
        id: 'cul-nek-l2',
        title: 'Ituri & Nord-Kivu : Alur, Lendu, Hema, Lugbara, Mbuti-Efe, Nande, Hunde & Nyanga',
        durationMin: 5,
        summary: 'Synthèse entre peuples nilotiques, soudaniques, forestiers Mbuti-Efe et royaumes bantous.',
        paragraphs: [
          'L’Ituri (Bunia, Mahagi, Aru, Djugu, Irumu, Mambasa) rassemble des peuples de quatre familles : les Alur et Kakwa (nilotiques), les Lendu/Bbadha, Lugbara et Ngiti (soudaniques centraux), les Hema, Bira, Nyali et Ndaka (bantous), ainsi que les peuples autochtones chasseurs-cueilleurs Mbuti et Efe de la forêt de l’Ituri, célèbres pour leurs polyphonies vocales et leurs étoffes d’écorce peintes.',
          'Au Nord-Kivu (Goma, Beni, Butembo, Lubero, Masisi, Rutshuru, Walikale), le Grand Nord est porté par le peuple Banande (Beni-Butembo-Lubero), réputé pour son esprit d’entreprise agricole, ses greniers en vannerie et la langue kinande ; le Sud et l’Ouest réunissent les Bahunde (Masisi/Rutshuru), Banyanga (Walikale — détenteurs de la grande épopée de Mwindo), Bakobo, Batembo et les communautés hutu et tutsi rwandophones (kinyarwanda) ainsi que les Batwa.',
          'La diversité culinaire va du lait caillé (mabere) et du manioc sombe au poisson du lac Édouard, aux bananes plantains et aux ignames forestières.',
        ],
        keyPoints: [
          'L’Ituri abrite Alur, Lendu, Hema, Lugbara, Bira, Ngiti et les peuples forestiers Mbuti et Efe.',
          'Le Nord-Kivu unit Banande, Bahunde, Banyanga, Batembo, rwandophones et Batwa.',
          'L’épopée de Mwindo (Banyanga) et les polyphonies Mbuti sont des joyaux mondiaux.',
        ],
        audioText:
          'En Ituri et au Nord-Kivu coexistent les peuples Alur, Lendu, Hema, Lugbara, Bira, Mbuti et Efe de la forêt, ainsi que les Banande, Bahunde, Banyanga de l’épopée Mwindo, Batembo et rwandophones.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-cnek-2-1',
            question: 'Quels peuples autochtones de la forêt de l’Ituri sont célèbres pour leurs chants polyphoniques ?',
            options: [
              'Les Mbuti et les Efe',
              'Les Batabwa et Babemba',
              'Les Basolongo et Woyo',
            ],
            correctIndex: 0,
            explanation:
              'Les Mbuti et Efe de la forêt de l’Ituri (Mambasa) sont mondialement reconnus pour leurs polyphonies vocales et peintures sur écorce.',
          },
          {
            id: 'q-cnek-2-2',
            question: 'Dans quel territoire du Nord-Kivu a été transmise la célèbre épopée de Mwindo ?',
            options: [
              'À Walikale chez les Banyanga',
              'À Boma chez les Solongo',
              'À Kabinda chez les Basongye',
            ],
            correctIndex: 0,
            explanation:
              'L’épopée orale de Mwindo appartient au patrimoine des Banyanga du territoire de Walikale.',
          },
          {
            id: 'q-cnek-2-3',
            question: 'Quels peuples majeurs vivent dans les territoires de Mahagi, Aru et Djugu en Ituri ?',
            options: [
              'Les Alur, Lugbara, Lendu, Hema, Ngiti et Kakwa',
              'Les Bayaka et Basuku',
              'Les Baluba et Bakuba',
            ],
            correctIndex: 0,
            explanation:
              'Mahagi, Aru et Djugu réunissent des communautés nilotiques (Alur, Kakwa), soudaniques (Lendu, Lugbara) et bantoues (Hema, Bira).',
          },
        ],
      },
      {
        id: 'cul-nek-l3',
        title: 'Sud-Kivu & Maniema : Babembe, Bafuliiru, Bavira, Bashi, Bahavu, Banyindu & Balega',
        durationMin: 5,
        summary: 'Des Mwami du Bushi et d’Idjwi à la société éthique du Bwami et aux masques d’Elanda/Alunga.',
        paragraphs: [
          'Le Sud-Kivu (Bukavu, Kabare, Walungu, Kalehe, Idjwi, Uvira, Fizi, Mwenga, Shabunda) offre une mosaïque culturelle exceptionnelle : les Bashi (Mashi) et Bahavu (Kihavu) organisés autour des Mwami royaux, les Bafuliiru et Bavira d’Uvira et de la plaine de la Ruzizi, les Banyindu de Mwenga, les Batembo de Bunyakiri, les Balega de Shabunda/Mwenga, les Babembe de Fizi/Baraka et les Banyamulenge des hauts plateaux d’Itombwe.',
          'Chez les Babembe et au bord du lac Tanganyika rayonnent le masque initiatique alunga (ou elanda) à yeux géométriques, les statuettes d’ancêtres et la danse bule. Au Bushi et à Idjwi, la cithare nanga accompagne les poèmes historiques, tandis que la pêche au ndagala anime le Tanganyika.',
          'Au Maniema (Kindu, Kasongo, Kabambare, Pangi, Punia, Kailo, Lubutu), les Balega (Kirega), Bakusu, Bangubangu, Wazimba, Basongora et Bakumu perpétuent la célèbre institution morale du Bwami — école de sagesse, d’art et de justice où chaque proverbe est associé à une statuette d’ivoire ou de bois.',
        ],
        keyPoints: [
          'Sud-Kivu : Bashi, Bahavu, Bafuliiru, Bavira, Babembe, Banyindu, Balega, Batembo, Banyamulenge.',
          'Maniema : Balega, Bakusu, Bangubangu, Wazimba, Basongora et société éthique du Bwami.',
          'Le lac Kivu (sambaza) et le lac Tanganyika (ndagala, mukeke) nourrissent les tables de l’Est.',
        ],
        audioText:
          'Au Sud-Kivu et au Maniema, les peuples Bashi, Bahavu, Bafuliiru, Bavira, Babembe, Banyindu, Banyamulenge, Balega, Bakusu et Bangubangu unissent leurs traditions : les Mwami royaux, le masque alunga, la cithare nanga et la sagesse du Bwami.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-cnek-3-1',
            question: 'Qu’est-ce que l’institution du « Bwami » partagée notamment par les Balega du Maniema et du Sud-Kivu ?',
            options: [
              'Une société morale et initiatique transmettant sagesse, art et probité',
              'Une pirogue à double coque du fleuve Congo',
              'Un plat à base de haricots et de bananes vertes',
            ],
            correctIndex: 0,
            explanation:
              'Le Bwami est une institution de sagesse éthique célèbre chez les Balega et Babembe, associée à des proverbes et sculptures symboliques.',
          },
          {
            id: 'q-cnek-3-2',
            question: 'Quel territoire du Sud-Kivu borde le lac Tanganyika et est le foyer historique des Babembe (kibembe) ?',
            options: [
              'Le territoire de Fizi (et la ville de Baraka)',
              'Le territoire d’Idjwi uniquement',
              'Le territoire de Lubutu',
            ],
            correctIndex: 0,
            explanation:
              'Les Babembe vivent principalement dans le territoire de Fizi, à Baraka et jusqu’à Mwenga.',
          },
          {
            id: 'q-cnek-3-3',
            question: 'Quels peuples vivent autour d’Uvira et dans la plaine de la Ruzizi au Sud-Kivu ?',
            options: [
              'Les Bavira, Bafuliiru et communautés rwandophones / kirundiphones',
              'Les Azande et Mangbetu',
              'Les Besi Ngombe',
            ],
            correctIndex: 0,
            explanation:
              'Uvira et la plaine de la Ruzizi sont le foyer des Bavira (kivira) et des Bafuliiru (kifuliiru), aux côtés des communautés voisines.',
          },
        ],
      },
    ],
  },

  {
    id: 'culture-peuples-kasai-katanga',
    sectionId: 'culture',
    title: 'Peuples & cultures du Grand Kasaï et du Grand Katanga (9 provinces)',
    subtitle: 'Kasaï, Kasaï-Central, Kasaï-Oriental, Sankuru, Lomami, Haut-Lomami, Tanganyika, Haut-Katanga et Lualaba.',
    level: 'Intermédiaire',
    pathwayId: 'path-culture',
    estimatedMinutes: 15,
    isFree: true,
    lessons: [
      {
        id: 'cul-kk-l1',
        title: 'Grand Kasaï & Sankuru : Baluba, Bakuba, Batetela, Basongye, Bapende & Bakanyok',
        durationMin: 5,
        summary: 'Des velours du Kasaï kuba aux chants épiques kasala et au masque kifwebe.',
        paragraphs: [
          'Dans le Kasaï (Tshikapa, Mweka, Luebo), rayonne le royaume Kuba (Bushoong, Ngeende, Kete, Biombo, Shoowa, Batwa Cwa), dirigé par le Nyim. Les artistes kuba excellent dans les tissus de raphia brodés (« velours du Kasaï »), les masques royaux Mboom et Ngady aMwaash, et les coupes céphalomorphes. À Tshikapa et Kamonia vivent aussi les Batshokwe, Bapende et Luba-Kasaï.',
          'Le Kasaï-Central (Kananga) et le Kasaï-Oriental (Mbuji-Mayi) rassemblent les Baluba du Kasaï (Bena Luluwa, Bena Kalonji, Bena Tshiluba) ainsi que les Bakete, Bakwa Luntu et Babindi. Leur culture brille par les poèmes de louange et d’identité appelés « kasala », la percussion tshinkuvu, le jeu stratégique tshisolo et le bouillon de haricots/pondu accompagné de bidia.',
          'Dans la Lomami (Kabinda, Mwene-Ditu) et le Sankuru (Lodja, Lusambo), les Basongye sont renommés pour leurs masques blancs striés « kifwebe » et les statues protectrices nkishi, aux côtés des Bakanyok ; au Sankuru, les Batetela et Bankutshu conservent la mémoire du héros Patrice Émery Lumumba, la danse ekonda/onanga et les percussions otetela.',
        ],
        keyPoints: [
          'Le royaume Kuba (Mweka) est célèbre pour ses velours du Kasaï et ses masques royaux.',
          'Les Baluba du Kasaï-Central et Kasaï-Oriental célèbrent l’art oratoire du kasala.',
          'Les Basongye (Lomami) créent les masques kifwebe ; les Batetela (Sankuru) parlent l’otetela.',
        ],
        audioText:
          'Dans le Grand Kasaï, la Lomami et le Sankuru, les peuples Baluba, Bakuba, Bena Luluwa, Basongye, Bakanyok, Batshokwe, Bapende et Batetela offrent au monde les velours du Kasaï, les masques kifwebe et les chants épiques kasala.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-ckk-1-1',
            question: 'Quel royaume du Kasaï (Mweka) est mondialement connu pour ses étoffes de raphia dites « velours du Kasaï » ?',
            options: [
              'Le royaume Kuba (Bushoong, Shoowa, Kete)',
              'Le royaume Mangbetu',
              'Le royaume Yaka',
            ],
            correctIndex: 0,
            explanation:
              'Les tisserands et brodeuses du royaume Kuba réalisent les célèbres velours de raphia aux motifs géométriques.',
          },
          {
            id: 'q-ckk-1-2',
            question: 'Quel grand genre poétique et épique exprime la généalogie et la fierté chez les Baluba du Kasaï ?',
            options: [
              'Le kasala',
              'Le nanga',
              'Le lokole',
            ],
            correctIndex: 0,
            explanation:
              'Le kasala est une déclamation poétique rythmée qui chante l’histoire, les ancêtres et les hauts faits des clans luba.',
          },
          {
            id: 'q-ckk-1-3',
            question: 'Quel peuple de la Lomami (Kabinda, Lubao) sculpte les célèbres masques striés « kifwebe » ?',
            options: [
              'Les Basongye (avec une tradition partagée chez certains Baluba voisins)',
              'Les Lugbara',
              'Les Alur',
            ],
            correctIndex: 0,
            explanation:
              'Le masque kifwebe est un chef-d’œuvre sculptural emblématique des Basongye en Lomami.',
          },
        ],
      },
      {
        id: 'cul-kk-l2',
        title: 'Haut-Lomami & Tanganyika : Lubakat, société Mbudye, Batabwa, Bahemba & Bambote',
        durationMin: 5,
        summary: 'La mémoire gravée sur le lukasa, les ancêtres bahemba et les pêcheries du lac Tanganyika.',
        paragraphs: [
          'Le Haut-Lomami (Kamina, Kabongo, Malemba-Nkulu, Bukama) est le cœur historique du grand Empire Luba (Baluba ba Katanga / Lubakat), fondé autour des lacs Boya, Kisale et Upemba sous l’autorité du Mulopwe. L’ordre savant du « Mbudye » conservait la constitution et les généalogies du royaume sur le « lukasa », une planchette mnémonique ornée de perles et de clous.',
          'Les sculptures luba du Haut-Lomami — appuie-têtes, lances d’apparat kibango et sièges de chef portés par des caryatides — comptent parmi les plus admirées d’Afrique centrale.',
          'Dans le Tanganyika (Kalemie, Moba, Manono, Kongolo, Nyunzu, Kabalo), se croisent Baluba, Bahemba (célèbres pour leurs statues d’ancêtres « singiti »), Batabwa, Babemba, Babembe, Babuyu, Bakusu et les peuples chasseurs-cueilleurs Bambote/Batwa de Nyunzu et Manono. La vie quotidienne mêle poisson ndagala/mukeke du lac, sombe et farine de maïs bukari.',
        ],
        keyPoints: [
          'Haut-Lomami : cœur de l’Empire Luba (Mulopwe) et de la tablette de mémoire lukasa (Mbudye).',
          'Tanganyika : Batabwa, Bahemba (statues singiti), Baluba, Babembe et peuples Bambote/Batwa.',
          'La métallurgie du fer/cuivre et la pêche lacustre structurent l’économie traditionnelle.',
        ],
        audioText:
          'Dans le Haut-Lomami et au Tanganyika, les peuples Baluba, Bahemba, Batabwa, Babemba, Babuyu et Bambote conservent la mémoire de l’Empire Luba gravée sur les tablettes lukasa et les statues d’ancêtres singiti.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-ckk-2-1',
            question: 'Qu’est-ce que le « lukasa » utilisé par la société Mbudye dans l’Empire Luba (Haut-Lomami) ?',
            options: [
              'Une planchette mnémonique ornée de perles qui enregistre l’histoire et les lois du royaume',
              'Une danse de guerre avec boucliers en peau',
              'Un grenier en terre cuite pour le sorgho',
            ],
            correctIndex: 0,
            explanation:
              'Le lukasa servait de véritable livre tactile et visuel aux gardiens de la mémoire du Mbudye.',
          },
          {
            id: 'q-ckk-2-2',
            question: 'Pour quel type de sculpture les Bahemba du Tanganyika (Kongolo) sont-ils célèbres ?',
            options: [
              'Les statues d’ancêtres « singiti » aux visages sereins et coiffures cruciformes',
              'Les statues de pierre mintadi de Matadi',
              'Les pirogues sculptées de Kinshasa',
            ],
            correctIndex: 0,
            explanation:
              'Les effigies d’ancêtres singiti représentent la noblesse morale et la continuité lignagère chez les Bahemba.',
          },
          {
            id: 'q-ckk-2-3',
            question: 'Comment appelle-t-on souvent les peuples autochtones chasseurs-cueilleurs vivant dans les forêts du Tanganyika (Nyunzu, Manono) ?',
            options: [
              'Les Bambote (Batwa)',
              'Les Bakwa Luntu',
              'Les Topoke',
            ],
            correctIndex: 0,
            explanation:
              'Au Tanganyika, les communautés autochtones pygmées sont appelées Bambote ou Batwa.',
          },
        ],
      },
      {
        id: 'cul-kk-l3',
        title: 'Haut-Katanga & Lualaba : Empire Lunda (Aruund), Batshokwe, Babemba, Basanga & Bayeke',
        durationMin: 5,
        summary: 'Des géométries sur sable « sona » aux royaumes Lunda du Mwant Yav, Sanga et Yeke.',
        paragraphs: [
          'Le Lualaba (Kolwezi, Dilolo, Kapanga, Sandoa, Mutshatsha, Lubudi) est la terre du grand Empire Lunda (Aruund) gouverné depuis Musumba par le Mwant Yav, berceau d’une tradition politique qui rayonna jusqu’en Angola et en Zambie. Avec les Batshokwe, Bandembo, Baluba et Bakaonde, cette région partage les figures géométriques sur sable « sona », la figure héroïque de Chibinda Ilunga, le masque tshokwe Mwana Pwo et la danse cikunza.',
          'Dans le Haut-Katanga (Lubumbashi, Likasi, Kipushi, Kasenga, Pweto, Kambove, Sakania), se retrouvent les Babemba, Basanga, Balamba, Bayeke (dont la chefferie historique de Bunkeya fondée par Msiri), Baluba, Baushi et Batabwa.',
          'La culture du cuivre (croisettes katangaises anciennes, artisanat de malachite et de cuivre), le rite de solidarité munkoyo (boisson douce fermentée de maïs et racines) et la fête du maïs et des récoltes scellent la fraternité entre ces peuples du Grand Katanga.',
        ],
        keyPoints: [
          'Le Lualaba abrite Musumba, capitale de l’Empire Lunda (Mwant Yav), et les Batshokwe.',
          'Les dessins sur sable « sona » et les masques Pwo font partie du génie tshokwe et lunda.',
          'Le Haut-Katanga unit Babemba, Basanga, Balamba, Bayeke de Bunkeya et Baluba.',
        ],
        audioText:
          'Dans le Lualaba et le Haut-Katanga, les peuples Aruund (Lunda), Batshokwe, Babemba, Basanga, Balamba et Bayeke partagent la grandeur du Mwant Yav, les dessins géométriques sona, le masque Pwo et la culture du cuivre.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-ckk-3-1',
            question: 'Que sont les « sona » dans les traditions des peuples Batshokwe et Aruund (Lunda) du Lualaba ?',
            options: [
              'Des tracés géométriques mathématiques dessinés d’un trait continu dans le sable pour illustrer des proverbes',
              'Des lances en bois d’ébène du Nord-Ubangi',
              'Des greniers suspendus sur pilotis',
            ],
            correctIndex: 0,
            explanation:
              'Les sona sont une tradition mathématique et narrative dessinée dans le sable, reconnue par l’UNESCO.',
          },
          {
            id: 'q-ckk-3-2',
            question: 'Quel titre porte le souverain suprême de l’Empire Lunda à Musumba (territoire de Kapanga, Lualaba) ?',
            options: [
              'Le Mwant Yav',
              'Le Nyim',
              'Le Kyambvu',
            ],
            correctIndex: 0,
            explanation:
              'Le Mwant Yav siège à Musumba et symbolise l’unité culturelle Lunda.',
          },
          {
            id: 'q-ckk-3-3',
            question: 'Quelle localité du Haut-Katanga abrite la chefferie historique des Bayeke fondée au XIXe siècle ?',
            options: [
              'Bunkeya',
              'Matadi',
              'Gbadolite',
            ],
            correctIndex: 0,
            explanation:
              'Bunkeya est la capitale historique de la chefferie des Bayeke dans l’espace du Haut-Katanga / Lualaba.',
          },
        ],
      },
    ],
  },

  // ======================== TECHNOLOGIE ========================
  {
    id: 'tech-bases-securite',
    sectionId: 'technologie',
    title: 'Bases du numérique et sécurité en ligne',
    subtitle: 'Économiser ses mégas et protéger ses comptes contre les arnaques.',
    level: 'Débutant',
    pathwayId: 'path-tech',
    estimatedMinutes: 12,
    isFree: true,
    lessons: [
      {
        id: 'tech-1-l1',
        title: 'Économiser ses données mobiles (mégas) et sa batterie',
        durationMin: 4,
        summary: 'Réglages simples sur Android pour étudier sans épuiser son forfait.',
        paragraphs: [
          'En RDC, les forfaits Internet coûtent précieux. Quelques réglages sur votre smartphone Android permettent d’économiser jusqu’à 50 % de vos mégas (Mo) : activez « Économiseur de données » dans Paramètres → Réseau et Internet.',
          'Dans WhatsApp et Facebook, désactivez le téléchargement automatique des vidéos et des photos sur données mobiles : ne téléchargez les gros fichiers qu’en Wi-Fi ou quand ils sont vraiment nécessaires.',
          'Pour la batterie, baissez légèrement la luminosité en intérieur, activez le mode économie d’énergie sous 25 % et fermez le Bluetooth ou le GPS quand vous ne les utilisez pas.',
        ],
        keyPoints: [
          'Activer l’économiseur de données du téléphone.',
          'Couper le téléchargement automatique des vidéos sur WhatsApp.',
          'Réduire la luminosité et couper GPS/Bluetooth inutilisés.',
        ],
        audioText:
          'Pour économiser vos mégas, activez l’économiseur de données dans les paramètres et désactivez le téléchargement automatique des vidéos sur WhatsApp.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t1-1-1',
            question: 'Qu’est-ce qui consomme le plus vite un forfait Internet mobile ?',
            options: [
              'La lecture de pages texte légères',
              'Le téléchargement automatique et la lecture de vidéos HD',
              'L’affichage de l’heure',
            ],
            correctIndex: 1,
            explanation:
              'Les vidéos pèsent des dizaines de mégaoctets, bien plus que le texte.',
          },
          {
            id: 'q-t1-1-2',
            question: 'Quel réglage WhatsApp protège votre forfait ?',
            options: [
              'Désactiver le téléchargement auto des médias sur données mobiles',
              'Supprimer tous ses contacts',
              'Activer la caméra en permanence',
            ],
            correctIndex: 0,
            explanation:
              'Vous choisissez ainsi manuellement quelles photos ou vidéos télécharger.',
          },
          {
            id: 'q-t1-1-3',
            question: 'Comment prolonger l’autonomie de la batterie pendant une coupure de courant ?',
            options: [
              'Luminosité à 100 % et GPS actif',
              'Réduire la luminosité et activer le mode économie d’énergie',
              'Laisser toutes les vidéos tourner',
            ],
            correctIndex: 1,
            explanation:
              'L’écran est le composant qui consomme le plus d’énergie sur un smartphone.',
          },
        ],
      },
      {
        id: 'tech-1-l2',
        title: 'Créer des mots de passe solides et reconnaître le phishing',
        durationMin: 4,
        summary: 'Ne jamais se faire voler son compte WhatsApp, Facebook ou e-mail.',
        paragraphs: [
          'Un bon mot de passe ne doit jamais être « 123456 », votre date de naissance ou votre prénom. Utilisez une phrase secrète facile à retenir mais longue (au moins 10 caractères) mêlant lettres, chiffres et un symbole, par exemple : « Kinshasa!Soleil2026 ».',
          'Activez toujours la « Vérification en deux étapes » sur WhatsApp (Paramètres → Compte) : un code PIN personnel empêche quiconque de voler votre numéro même s’il intercepte un SMS.',
          'Méfiez-vous du hameçonnage (« phishing ») : aucun opérateur, banque ou ami sérieux ne vous demandera par message votre code secret ou le code à 6 chiffres reçu par SMS.',
        ],
        keyPoints: [
          'Mot de passe long (10+ caractères), jamais « 123456 » ni date de naissance.',
          'Activer le code PIN en deux étapes sur WhatsApp.',
          'Ne jamais communiquer un code reçu par SMS à qui que ce soit.',
        ],
        audioText:
          'Protégez vos comptes avec un mot de passe long et activez la vérification en deux étapes sur WhatsApp. Ne donnez jamais un code reçu par SMS.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t1-2-1',
            question: 'Quel mot de passe offre la meilleure protection ?',
            options: ['12345678', 'patrick1999', 'Goma#LacKivu26'],
            correctIndex: 2,
            explanation:
              'Un mot de passe long mélangeant majuscules, minuscules, chiffres et symboles résiste aux piratages.',
          },
          {
            id: 'q-t1-2-2',
            question: 'Un inconnu vous écrit sur WhatsApp et demande le code à 6 chiffres reçu par SMS « envoyé par erreur ». Que faites-vous ?',
            options: [
              'Je lui envoie le code par politesse',
              'Je refuse et je ne partage jamais ce code',
              'Je lui donne mon mot de passe Facebook',
            ],
            correctIndex: 1,
            explanation:
              'C’est une tentative classique de vol de compte WhatsApp !',
          },
          {
            id: 'q-t1-2-3',
            question: 'À quoi sert la vérification en deux étapes sur WhatsApp ?',
            options: [
              'À ajouter un code PIN personnel qui bloque les pirates',
              'À envoyer deux fois chaque message',
              'À colorer l’écran en vert',
            ],
            correctIndex: 0,
            explanation:
              'Même avec votre carte SIM ou SMS, un pirate ne peut pas ouvrir votre compte sans ce PIN.',
          },
        ],
      },
      {
        id: 'tech-1-l3',
        title: 'Télécharger des applications sûres et éviter les virus',
        durationMin: 4,
        summary: 'Choisir les boutiques officielles et vérifier les autorisations.',
        paragraphs: [
          'Installez toujours vos applications depuis les boutiques officielles (Google Play Store ou App Store). Évitez d’installer des fichiers « .apk » envoyés par Bluetooth ou trouvés sur des sites inconnus : ils cachent souvent des logiciels espions ou publicitaires.',
          'Avant d’accepter une permission, réfléchissez : une application de lampe torche ou de calculatrice n’a aucune raison de demander l’accès à vos contacts ou à vos SMS !',
          'Faites régulièrement de la place en supprimant les vieux fichiers inutiles plutôt qu’en installant de faux « nettoyeurs miracles ».',
        ],
        keyPoints: [
          'Privilégier Google Play Store / App Store officiels.',
          'Refuser les autorisations suspectes (contacts/SMS pour un jeu simple).',
          'Éviter les fichiers APK provenant de sources inconnues.',
        ],
        audioText:
          'Installez vos applications uniquement depuis les boutiques officielles et refusez les autorisations suspectes comme l’accès aux SMS pour une simple lampe torche.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t1-3-1',
            question: 'Pourquoi faut-il éviter les fichiers .apk reçus d’inconnus ?',
            options: [
              'Ils peuvent contenir des virus ou voler vos données',
              'Ils consomment moins de batterie',
              'Ils sont toujours plus rapides',
            ],
            correctIndex: 0,
            explanation:
              'Hors boutique officielle, aucune vérification de sécurité n’est garantie.',
          },
          {
            id: 'q-t1-3-2',
            question: 'Une application de calculatrice demande l’accès à vos SMS et contacts. Que faire ?',
            options: [
              'Refuser la permission ou désinstaller l’application',
              'Tout accepter sans lire',
              'Redémarrer le téléphone',
            ],
            correctIndex: 0,
            explanation:
              'Une calculatrice n’a besoin ni de vos messages ni de votre carnet d’adresses.',
          },
          {
            id: 'q-t1-3-3',
            question: 'Quelle est la méthode la plus sûre pour libérer de la mémoire sur son téléphone ?',
            options: [
              'Trier ses photos/vidéos reçues et désinstaller les applis inutiles',
              'Installer cinq applis de nettoyage gratuites',
              'Retirer la carte SIM',
            ],
            correctIndex: 0,
            explanation:
              'Supprimer les médias inutiles (surtout sur WhatsApp) libère rapidement de l’espace.',
          },
        ],
      },
    ],
  },
  {
    id: 'tech-mobile-money',
    sectionId: 'technologie',
    title: 'Mobile Money sans risque (M-Pesa, Airtel, Orange)',
    subtitle: 'Envoyer, payer, épargner et déjouer les arnaques téléphoniques.',
    level: 'Débutant',
    pathwayId: 'path-tech',
    estimatedMinutes: 12,
    isFree: false,
    lessons: [
      {
        id: 'tech-2-l1',
        title: 'Bien utiliser son compte Mobile Money (USD et CDF)',
        durationMin: 4,
        summary: 'Vérifier la devise, le numéro du bénéficiaire et les frais avant de valider.',
        paragraphs: [
          'En RDC, M-Pesa, Airtel Money, Orange Money et Afrimoney facilitent la vie : envoi d’argent entre provinces, achat de crédit, paiement de factures ou frais scolaires, en francs congolais (CDF) ou en dollars américains (USD).',
          'Avant d’entrer votre code PIN pour confirmer un envoi, vérifiez systématiquement 3 points à l’écran : 1) le nom complet du destinataire qui s’affiche, 2) le montant exact, 3) la devise choisie (USD ou CDF !).',
          'Conservez le SMS de confirmation jusqu’à ce que le bénéficiaire ou le marchand confirme la bonne réception.',
        ],
        keyPoints: [
          'Toujours lire le nom du destinataire affiché avant de taper le PIN.',
          'Vérifier la devise (USD ou CDF) pour éviter une erreur coûteuse.',
          'Garder le SMS de confirmation comme preuve.',
        ],
        audioText:
          'Avant de taper votre code PIN Mobile Money, vérifiez trois choses : le nom du destinataire, le montant exact et la devise, franc congolais ou dollar.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t2-1-1',
            question: 'Quelle erreur fréquente faut-il vérifier avant de valider un transfert en RDC ?',
            options: [
              'La devise choisie (USD ou CDF) et le nom du destinataire',
              'La marque du téléphone du destinataire',
              'La météo du jour',
            ],
            correctIndex: 0,
            explanation:
              'Confondre 100 CDF et 100 USD ou se tromper d’un chiffre dans le numéro est vite arrivé sans relecture.',
          },
          {
            id: 'q-t2-1-2',
            question: 'Pourquoi lire le nom qui s’affiche avant d’entrer son code PIN ?',
            options: [
              'Pour s’assurer que l’argent part vers la bonne personne',
              'Pour obtenir un bonus de crédit',
              'Pour changer son mot de passe',
            ],
            correctIndex: 0,
            explanation:
              'Le nom enregistré sur le numéro permet de détecter une faute de frappe.',
          },
          {
            id: 'q-t2-1-3',
            question: 'Que faire juste après un paiement par Mobile Money ?',
            options: [
              'Conserver le SMS de confirmation',
              'Éteindre le téléphone pendant 24h',
              'Supprimer immédiatement la conversation',
            ],
            correctIndex: 0,
            explanation:
              'Le SMS contient l’identifiant de transaction indispensable en cas de réclamation.',
          },
        ],
      },
      {
        id: 'tech-2-l2',
        title: 'Déjouer les 4 arnaques Mobile Money les plus fréquentes',
        durationMin: 4,
        summary: 'Faux SMS de dépôt, faux agents et appels d’urgence inventés.',
        paragraphs: [
          'Arnaque n°1 : Le faux SMS de transfert. Un escroc vous envoie un SMS normal disant « Vous avez reçu 50 USD… » puis appelle en pleurant pour demander le remboursement. Vérifiez TOUJOURS votre solde réel via le menu USSD officiel (*1122#, *501#, *144#…) avant de renvoyer quoi que ce soit !',
          'Arnaque n°2 : Le faux service client. Personne au service client officiel n’a besoin de votre code PIN à 4 chiffres ni ne vous demandera de taper une séquence USSD dictée par téléphone pour « débloquer un bonus ».',
          'Règle d’or : votre code PIN est strictement personnel — même devant un agent en kiosque, tapez-le vous-même discrètement.',
        ],
        keyPoints: [
          'Toujours vérifier son vrai solde dans le menu officiel, jamais sur un simple SMS.',
          'Le service client officiel ne demande JAMAIS votre code PIN.',
          'Ne jamais exécuter de code USSD dicté par un inconnu au téléphone.',
        ],
        audioText:
          'Attention aux faux SMS de dépôt : vérifiez toujours votre solde réel dans le menu officiel avant de rembourser une erreur supposée. Ne donnez jamais votre code PIN.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t2-2-1',
            question: 'Quelqu’un vous appelle en disant vous avoir envoyé 20 USD par erreur et vous voyez un SMS. Que faites-vous d’abord ?',
            options: [
              'Je lui renvoie 20 USD tout de suite',
              'Je consulte mon solde réel via le code USSD officiel de mon opérateur',
              'Je lui donne mon code PIN pour qu’il vérifie',
            ],
            correctIndex: 1,
            explanation:
              'Les escrocs imitent les SMS de dépôt mais l’argent n’est jamais arrivé sur votre solde réel.',
          },
          {
            id: 'q-t2-2-2',
            question: 'Un appelant se présente comme « Service Client » et demande votre code PIN pour un cadeau. Quelle est la vérité ?',
            options: [
              'C’est une arnaque : le vrai service client ne demande jamais le PIN',
              'Il faut lui donner le PIN pour recevoir le cadeau',
              'Il faut lui envoyer une photo de sa carte d’électeur',
            ],
            correctIndex: 0,
            explanation:
              'Votre code PIN permet de vider votre compte ; personne ne doit jamais le connaître.',
          },
          {
            id: 'q-t2-2-3',
            question: 'Au kiosque d’un agent Mobile Money, qui doit saisir le code PIN sur votre téléphone ?',
            options: [
              'Vous-même, à l’abri des regards',
              'L’agent ou le client derrière vous',
              'Vous pouvez l’écrire sur un papier',
            ],
            correctIndex: 0,
            explanation: 'Saisir son PIN soi-même évite tout risque de mémorisation ou d’abus.',
          },
        ],
      },
      {
        id: 'tech-2-l3',
        title: 'Gérer son budget et épargner avec son téléphone',
        durationMin: 4,
        summary: 'Séparer l’argent du commerce et les dépenses du foyer.',
        paragraphs: [
          'Quand on tient un petit commerce ou qu’on reçoit un salaire, mélanger l’argent professionnel et les dépenses familiales rend vite difficile de savoir si l’on gagne ou si l’on perd.',
          'Notez chaque soir trois chiffres simples dans l’application Notes ou un cahier : ce qui est entré, ce qui est sorti et ce qui reste en caisse ou sur Mobile Money.',
          'Mettre de côté ne serait-ce que 10 % de chaque recette dans un sous-compte ou un liklemba fiable permet de faire face aux imprévus sans emprunter à taux élevé.',
        ],
        keyPoints: [
          'Séparer caisse du commerce et budget personnel.',
          'Noter entrées et sorties chaque jour.',
          'Épargner régulièrement une petite part pour les urgences.',
        ],
        audioText:
          'Séparez toujours l’argent de votre activité de vos dépenses quotidiennes, et notez chaque soir vos entrées et sorties pour mieux épargner.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t2-3-1',
            question: 'Pourquoi séparer l’argent du commerce de l’argent personnel ?',
            options: [
              'Pour savoir clairement si l’activité est rentable et protéger le capital',
              'Pour dépenser plus vite le capital',
              'Parce que les opérateurs l’interdisent',
            ],
            correctIndex: 0,
            explanation:
              'Mélanger les deux caisses conduit souvent à dépenser le fonds de roulement.',
          },
          {
            id: 'q-t2-3-2',
            question: 'Quelle habitude quotidienne aide le mieux à gérer un petit budget ?',
            options: [
              'Noter chaque jour ce qui entre et ce qui sort',
              'Compter uniquement à la fin de l’année',
              'Ne jamais vérifier ses reçus',
            ],
            correctIndex: 0,
            explanation:
              'Un suivi quotidien simple évite les mauvaises surprises en fin de mois.',
          },
          {
            id: 'q-t2-3-3',
            question: 'À quoi sert une épargne régulière, même modeste ?',
            options: [
              'À faire face aux imprévus sans s’endetter d’urgence',
              'À bloquer son téléphone',
              'À perdre de l’argent',
            ],
            correctIndex: 0,
            explanation:
              'Une réserve d’urgence protège le foyer et l’activité professionnelle.',
          },
        ],
      },
    ],
  },
  {
    id: 'tech-ia-programmation',
    sectionId: 'technologie',
    title: 'Outils d’IA utiles et débuter en programmation',
    subtitle: 'Poser de bonnes questions à l’IA et comprendre la logique du code.',
    level: 'Intermédiaire',
    pathwayId: 'path-tech',
    estimatedMinutes: 14,
    isFree: false,
    lessons: [
      {
        id: 'tech-3-l1',
        title: 'Utiliser l’Intelligence Artificielle comme un tuteur',
        durationMin: 5,
        summary: 'Formuler une demande claire (prompt) et vérifier les réponses.',
        paragraphs: [
          'Un assistant d’intelligence artificielle (IA) peut aider à résumer un cours, corriger une lettre de motivation, traduire un texte ou expliquer un exercice de mathématiques étape par étape.',
          'Pour obtenir une réponse utile, donnez du contexte : rôle + tâche + niveau + format. Exemple : « Explique-moi les fractions comme à un élève de 6e année primaire avec deux exemples du marché ».',
          'Attention : une IA peut parfois inventer un fait ou une date avec assurance ! Ne copiez jamais aveuglément : relisez, vérifiez les chiffres et adaptez avec votre propre jugement.',
        ],
        keyPoints: [
          'Préciser le contexte, le niveau et le format souhaité dans sa demande.',
          'Utiliser l’IA pour comprendre et s’exercer, pas pour tricher sans apprendre.',
          'Toujours vérifier les faits, dates et calculs.',
        ],
        audioText:
          'L’intelligence artificielle est un bon tuteur si vous précisez votre besoin et votre niveau. Mais elle peut se tromper : vérifiez toujours ses réponses.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t3-1-1',
            question: 'Quelle consigne donnera la meilleure réponse d’un outil d’IA ?',
            options: [
              '« Aide-moi »',
              '« Résume cette leçon d’histoire en 5 points simples pour réviser mon examen »',
              '« Écris quelque chose »',
            ],
            correctIndex: 1,
            explanation:
              'Une demande précise avec objectif et format produit une aide beaucoup plus claire.',
          },
          {
            id: 'q-t3-1-2',
            question: 'Pourquoi faut-il toujours relire et vérifier ce que répond une IA ?',
            options: [
              'Parce qu’elle peut parfois faire des erreurs factuelles avec assurance',
              'Parce qu’elle ne parle jamais français',
              'Parce que les textes disparaissent après 2 secondes',
            ],
            correctIndex: 0,
            explanation:
              'Les modèles d’IA peuvent « halluciner » une date ou un détail : le contrôle humain reste essentiel.',
          },
          {
            id: 'q-t3-1-3',
            question: 'Quel usage de l’IA aide réellement un élève à progresser ?',
            options: [
              'Lui demander d’expliquer étape par étape la méthode d’un exercice',
              'Rendre un devoir copié sans même le lire',
              'Supprimer ses cahiers',
            ],
            correctIndex: 0,
            explanation:
              'Comprendre la méthode rend autonome le jour de l’examen.',
          },
        ],
      },
      {
        id: 'tech-3-l2',
        title: 'Qu’est-ce qu’un algorithme et une variable ?',
        durationMin: 4,
        summary: 'La logique de la programmation expliquée avec des situations réelles.',
        paragraphs: [
          'Programmer, ce n’est pas réservé aux génies : c’est écrire des instructions claires dans l’ordre pour qu’un ordinateur ou un téléphone réalise une tâche. Une suite d’étapes précises s’appelle un « algorithme », exactement comme une recette de cuisine.',
          'Une « variable » est une petite boîte étiquetée qui garde une information en mémoire : par exemple `nom = "Amani"` ou `score = 3`.',
          'Une « condition » permet au programme de décider : `SI score >= 2 ALORS afficher "Bravo !" SINON afficher "Réessaie"`. Toutes les applications mobiles reposent sur ces briques simples !',
        ],
        keyPoints: [
          'Algorithme = suite ordonnée d’étapes précises pour résoudre un problème.',
          'Variable = mémoire nommée contenant une valeur (texte ou nombre).',
          'Condition (SI / ALORS / SINON) = prise de décision automatique.',
        ],
        audioText:
          'Un algorithme est une recette étape par étape. Une variable garde une donnée en mémoire, et la condition Si Alors permet au programme de choisir quoi faire.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t3-2-1',
            question: 'À quoi ressemble le plus un « algorithme » dans la vie de tous les jours ?',
            options: [
              'Une recette de cuisine étape par étape',
              'Un mot de passe oublié',
              'Une batterie déchargée',
            ],
            correctIndex: 0,
            explanation:
              'Comme une recette, un algorithme suit des étapes ordonnées pour atteindre un résultat.',
          },
          {
            id: 'q-t3-2-2',
            question: 'À quoi sert une « variable » en programmation ?',
            options: [
              'À stocker une information (un nom, un prix, un score) pour la réutiliser',
              'À augmenter le prix du forfait',
              'À éteindre l’écran',
            ],
            correctIndex: 0,
            explanation:
              'Une variable conserve des valeurs qui peuvent changer pendant l’exécution.',
          },
          {
            id: 'q-t3-2-3',
            question: 'Que permet l’instruction « SI … ALORS … SINON » ?',
            options: [
              'Prendre une décision selon une situation donnée',
              'Dessiner une image automatiquement',
              'Traduire en swahili',
            ],
            correctIndex: 0,
            explanation:
              'Les conditions orientent le programme selon que le test est vrai ou faux.',
          },
        ],
      },
      {
        id: 'tech-3-l3',
        title: 'Comprendre comment fonctionne une page Web (HTML & CSS)',
        durationMin: 5,
        summary: 'La structure et la mise en forme d’un site léger comme Elikia École.',
        paragraphs: [
          'Chaque page web que vous ouvrez sur votre téléphone repose sur deux langages complémentaires : le HTML donne la structure (les titres, les paragraphes, les boutons, les liens), et le CSS s’occupe du style (couleurs, tailles de texte, espacements).',
          'Un troisième langage, JavaScript, rend la page interactive : par exemple, vérifier votre réponse lorsque vous appuyez sur un choix dans un quiz sans recharger toute la page.',
          'Créer des pages avec peu d’images lourdes et un HTML propre permet aux sites d’être rapides et économiques même sur une connexion 3G en province.',
        ],
        keyPoints: [
          'HTML = structure et contenu de la page.',
          'CSS = apparence visuelle (couleurs, polices, mise en page).',
          'JavaScript = interactions (quiz, boutons, sauvegarde).',
        ],
        audioText:
          'Une page web associe trois langages : HTML pour le contenu, CSS pour les couleurs et la mise en page, et JavaScript pour l’interactivité comme les quiz.',
        audioLang: 'fr-FR',
        quiz: [
          {
            id: 'q-t3-3-1',
            question: 'Quel langage définit la structure et le texte d’une page web ?',
            options: ['HTML', 'SQL', 'MP3'],
            correctIndex: 0,
            explanation:
              'HTML (HyperText Markup Language) organise titres, paragraphes, liens et boutons.',
          },
          {
            id: 'q-t3-3-2',
            question: 'Quel rôle joue le CSS sur un site ?',
            options: [
              'Gérer les couleurs, polices et la disposition à l’écran',
              'Envoyer des SMS',
              'Recharger la batterie',
            ],
            correctIndex: 0,
            explanation: 'CSS habille et met en forme la structure HTML.',
          },
          {
            id: 'q-t3-3-3',
            question: 'Pourquoi éviter les fichiers trop lourds sur un site destiné à la RDC ?',
            options: [
              'Pour que les pages s’ouvrent vite et consomment peu de mégas',
              'Pour empêcher les smartphones d’afficher la page',
              'Pour rendre le texte illisible',
            ],
            correctIndex: 0,
            explanation:
              'Un site léger reste fluide et abordable même avec une connexion mobile faible.',
          },
        ],
      },
    ],
  },
];

export const COURSE_MAP: Record<string, Course> = Object.fromEntries(
  COURSES.map((c) => [c.id, c])
);

export const TOTAL_LESSONS_COUNT = COURSES.reduce(
  (sum, c) => sum + c.lessons.length,
  0
);
