import { DictionaryLanguage } from '../types/education';

export type DrcMacroRegion =
  | 'Ouest & Kongo'
  | 'Cuvette & Équateur'
  | 'Grand Nord'
  | 'Grands Lacs & Est'
  | 'Grand Kasaï & Sankuru'
  | 'Grand Katanga';

export type DrcLanguageFamily =
  | 'Bantoue'
  | 'Oubanguienne'
  | 'Nilotique'
  | 'Soudanique centrale'
  | 'Véhiculaire';

export interface AtlasLanguageItem {
  name: string;
  family: DrcLanguageFamily;
  dictId?: DictionaryLanguage;
  sampleGreeting: string;
  sampleGlossFr: string;
}

export interface DrcProvinceAtlasEntry {
  id: string;
  name: string;
  capital: string;
  macroRegion: DrcMacroRegion;
  territories: string[];
  peoples: string[];
  languages: AtlasLanguageItem[];
  cultures: {
    kingdomsAndGovernance: string;
    artsAndMasks: string;
    musicAndDances: string;
    socialAndRites: string;
    gastronomy: string;
  };
}

export const DRC_MACRO_REGIONS: DrcMacroRegion[] = [
  'Ouest & Kongo',
  'Cuvette & Équateur',
  'Grand Nord',
  'Grands Lacs & Est',
  'Grand Kasaï & Sankuru',
  'Grand Katanga',
];

export const DRC_PROVINCES_ATLAS: DrcProvinceAtlasEntry[] = [
  // ======================== OUEST & KONGO ========================
  {
    id: 'kinshasa',
    name: 'Kinshasa',
    capital: 'Kinshasa (24 communes)',
    macroRegion: 'Ouest & Kongo',
    territories: ['Lukunga', 'Funa', 'Mont-Amba', 'Tshangu (Maluku, Nsele, Kimbanseke…)'],
    peoples: [
      'Bateke (Teke-Humbu, Mfinu)',
      'Bahumbu',
      'Kongo (Manianga, Ndibu, Yombe)',
      'Bayaka',
      'Bayanzi',
      'Bambala',
      'Toutes les communautés de la RDC (carrefour national)',
    ],
    languages: [
      {
        name: 'Lingala (Lingala ya Kinshasa)',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote ! Ozali malamu na Kinshasa ?',
        sampleGlossFr: 'Bonjour ! Comment vas-tu à Kinshasa ?',
      },
      {
        name: 'Kiteke / Kihumbu',
        family: 'Bantoue',
        dictId: 'kiteke',
        sampleGreeting: 'Mbote mfumu ! Oye ku Maluku ?',
        sampleGlossFr: 'Bonjour ! Comment ça va à Maluku ?',
      },
      {
        name: 'Kikongo (Kituba / Kimanyanga)',
        family: 'Véhiculaire',
        dictId: 'kikongo',
        sampleGreeting: 'Mbote beno, nge kele mbote ?',
        sampleGlossFr: 'Bonjour à vous, comment allez-vous ?',
      },
      {
        name: 'Kiyaka',
        family: 'Bantoue',
        dictId: 'kiyaka',
        sampleGreeting: 'Kikuma mbuta ? — Mbote mingi.',
        sampleGlossFr: 'Comment allez-vous aîné ? — Très bien.',
      },
      {
        name: 'Swahili & Tshiluba (diaspora urbaine)',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Jambo ndugu, karibu Kinshasa !',
        sampleGlossFr: 'Bonjour frère/sœur, bienvenue à Kinshasa !',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies coutumières Bateke-Humbu de Maluku et Nsele, gardiennes ancestrales des terres du Pool Malebo (ancien royaume Tio/Anziku).',
      artsAndMasks:
        'École des Beaux-Arts de Kinshasa, peinture populaire urbaine (Chéri Samba, Moke), sculpture contemporaine, mode et SAPE.',
      musicAndDances:
        'Berceau de la Rumba congolaise (patrimoine UNESCO), soukous, ndombolo, fanfares kimbanguistes et polyphonies traditionnelles Bateke.',
      socialAndRites:
        'Likilemba (tontine), salongo citoyen, matanga (solidarité funéraire), palabres sous l’arbre à palabre et hospitalité du « Boyei malamu ».',
      gastronomy:
        'Maboke (poisson du fleuve en feuille de bananier), pondu na madessu, ngulu (porc grillé), chikwangue, mikate et ndakala.',
    },
  },
  {
    id: 'kongo-central',
    name: 'Kongo-Central',
    capital: 'Matadi',
    macroRegion: 'Ouest & Kongo',
    territories: ['Boma', 'Matadi', 'Mbanza-Ngungu', 'Madimba', 'Songololo', 'Kasangulu', 'Kimvula', 'Luozi', 'Lukula', 'Tshela', 'Moanda', 'Seke-Banza'],
    peoples: [
      'Bakongo (Manyanga, Ndibu, Ntandu, Yombe, Solongo, Woyo, Mboma, Zombo, Besi Ngombe)',
      'Sundi',
    ],
    languages: [
      {
        name: 'Kikongo ya Leta (Kituba)',
        family: 'Véhiculaire',
        dictId: 'kikongo',
        sampleGreeting: 'Mbote ! Yenge kieno, beno kele mbote ?',
        sampleGlossFr: 'Bonjour ! La paix soit avec vous.',
      },
      {
        name: 'Kiyombe (Mayombe)',
        family: 'Bantoue',
        dictId: 'kikongo',
        sampleGreeting: 'Mbote mbuta, yenge kikale mu nzo.',
        sampleGlossFr: 'Bonjour aîné, que la paix demeure dans la maison.',
      },
      {
        name: 'Kimanyanga (Luozi)',
        family: 'Bantoue',
        dictId: 'kikongo',
        sampleGreeting: 'Kiambote muntu, matondo mingi.',
        sampleGlossFr: 'Bonjour mon ami, merci beaucoup.',
      },
      {
        name: 'Kintandu / Kindibu (Inkisi / Mbanza-Ngungu)',
        family: 'Bantoue',
        dictId: 'kikongo',
        sampleGreeting: 'Mbote tata, mamba mambote makale.',
        sampleGlossFr: 'Bonjour papa, voici de la bonne eau.',
      },
      {
        name: 'Kisolongo / Kiwoyo (Moanda / Boma)',
        family: 'Bantoue',
        dictId: 'kikongo',
        sampleGreeting: 'Mbote mama, nzambi kasambula.',
        sampleGlossFr: 'Bonjour maman, que Dieu bénisse.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Héritage du Royaume Kongo dia Ntotila (XVe siècle), système matrilinéaire du kanda (clan), titres de Mfumu et Conseil des sages (Makaba).',
      artsAndMasks:
        'Stèles funéraires en stéatite (Mintadi / Tumba), sculptures Yombe maternelles (Phemba), fétiches à clous Nkisi Nkondi et calebasses gravées Woyo aux proverbes.',
      musicAndDances:
        'Tambours ngoma, marimba, danses rituelles Mbenza, Nzobi, et chants polyphoniques de Nkamba et du Mayombe.',
      socialAndRites:
        'Cérémonie du vin de palme (malafu) pour la dot (kuela) avec proverbes sculptés sur couvercles Woyo, transmission matrilinéaire par l’oncle maternel (ngwa khazi).',
      gastronomy:
        'Saka-saka à l’huile de palme, haricots madesu aux noix de palme (moambe), mfumbwa aux arachides, ngasi, poisson salé makayabu et ntaba ya Boma.',
    },
  },
  {
    id: 'kwango',
    name: 'Kwango',
    capital: 'Kenge',
    macroRegion: 'Ouest & Kongo',
    territories: ['Kenge', 'Feshi', 'Kahemba', 'Kasongo-Lunda', 'Popokabaka'],
    peoples: [
      'Bayaka',
      'Basuku',
      'Batshokwe (Kahemba)',
      'Balunda (Kasongo-Lunda / Panzi)',
      'Bapelende',
      'Baholo',
      'Batsamba',
      'Balualua / Bapindi',
    ],
    languages: [
      {
        name: 'Kiyaka',
        family: 'Bantoue',
        dictId: 'kiyaka',
        sampleGreeting: 'Mbote ! Kikuma mu Kenge ? Matondo.',
        sampleGlossFr: 'Bonjour ! Comment ça va à Kenge ? Merci.',
      },
      {
        name: 'Kisuku (Feshi / Moanza)',
        family: 'Bantoue',
        dictId: 'kiyaka',
        sampleGreeting: 'Kikuma mukwetu, ngemba mu kanda.',
        sampleGlossFr: 'Comment vas-tu frère, paix dans le clan.',
      },
      {
        name: 'Tshokwe (Kahemba)',
        family: 'Bantoue',
        dictId: 'tshokwe',
        sampleGreeting: 'Moyo mukuwetu ! Samanyi ku Kahemba ?',
        sampleGlossFr: 'Salut frère ! Comment ça va à Kahemba ?',
      },
      {
        name: 'Kikongo véhiculaire (Kituba)',
        family: 'Véhiculaire',
        dictId: 'kikongo',
        sampleGreeting: 'Beno kele mbote na Kenge ?',
        sampleGlossFr: 'Allez-vous bien à Kenge ?',
      },
      {
        name: 'Kiholo / Kipende (frontière Kwilu)',
        family: 'Bantoue',
        dictId: 'kipende',
        sampleGreeting: 'Mbote muntu, nga kudi kiambote ?',
        sampleGlossFr: 'Bonjour, est-ce que tout va bien ?',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Royaume du Kiamfu (Kasongo-Lunda) d’origine Lunda et chefferies Bayaka-Basuku très structurées autour de la terre et de la justice clanique.',
      artsAndMasks:
        'Célèbres masques initiatiques Yaka (Kakuungu, Mbawa, Khosi) et masques casques Suku (Hemba) aux nez retroussés et polychromie vive.',
      musicAndDances:
        'Danses masquées de sortie de Mukanda, percussions slit-drum (nkonko), chants de chasseurs et danses acrobatiques Yaka.',
      socialAndRites:
        'École d’initiation Mukanda transmettant le courage, l’entraide, l’artisanat et le respect des anciens aux jeunes garçons et filles.',
      gastronomy:
        'Chikwangue de manioc, courges (mbika), chenilles (binzanza), gibier fumé de savane, vin de raphia et champignons des termitières.',
    },
  },
  {
    id: 'kwilu',
    name: 'Kwilu',
    capital: 'Bandundu',
    macroRegion: 'Ouest & Kongo',
    territories: ['Bagata', 'Bulungu', 'Gungu', 'Idiofa', 'Masi-Manimba', 'Kikwit'],
    peoples: [
      'Bapende (Gungu, Katshi)',
      'Bambala',
      'Bayanzi (Yansi)',
      'Badinga (Ding)',
      'Bambunda (Mbuun)',
      'Bangoli',
      'Basuku',
      'Bahungana',
      'Basonge (Kwango-Kwilu)',
      'Bakwese',
    ],
    languages: [
      {
        name: 'Kikongo ya Leta (Kituba)',
        family: 'Véhiculaire',
        dictId: 'kikongo',
        sampleGreeting: 'Mbote na Kikwit, beno kele mbote ?',
        sampleGlossFr: 'Bonjour à Kikwit, allez-vous bien ?',
      },
      {
        name: 'Kipende (Gungu / Idiofa)',
        family: 'Bantoue',
        dictId: 'kipende',
        sampleGreeting: 'Mbote muntu ! Kiambote ku Gungu ?',
        sampleGlossFr: 'Bonjour ! Tout va bien à Gungu ?',
      },
      {
        name: 'Kimbala (Bulungu / Masi-Manimba)',
        family: 'Bantoue',
        dictId: 'kikongo',
        sampleGreeting: 'Mbote tata, tuyenda ku zando.',
        sampleGlossFr: 'Bonjour papa, allons au marché.',
      },
      {
        name: 'Kiyanzi / Kiyansi (Bagata / Bulungu)',
        family: 'Bantoue',
        dictId: 'kikongo',
        sampleGreeting: 'Moyo mwanetu, ngemba ikale.',
        sampleGlossFr: 'Salut frère, que la paix soit là.',
      },
      {
        name: 'Kimbunda / Kiding (Idiofa)',
        family: 'Bantoue',
        dictId: 'kipende',
        sampleGreeting: 'Moyo mu kanda, matondo mingi.',
        sampleGlossFr: 'Salut au clan, merci beaucoup.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies Pende, Mbala et Mbuun (chef Mbala, conseil clanique), lignages matrilinéaires et forte tradition paysanne et artisanale.',
      artsAndMasks:
        'Masques Pende du Katshi et de Gungu (Mbuya, Giwoyo, Phumbu, pendentifs en ivoire Ikhoko) et statues en bois Mbala de maternité et de musiciens.',
      musicAndDances:
        'Festival national des Gungu (danse des masques Minganji sur échasses), xylophones (madimba) et tambours Pende.',
      socialAndRites:
        'Rite initiatique Mukanda des Bapende, solidarité agricole coopérative des palmeraies et transmission des proverbes par les masques.',
      gastronomy:
        'Kikwanga du Kwilu, huile de palme rouge artisanale, chenilles (mikwati), poisson de la rivière Kwilu et courges nguba.',
    },
  },
  {
    id: 'mai-ndombe',
    name: 'Mai-Ndombe',
    capital: 'Inongo',
    macroRegion: 'Ouest & Kongo',
    territories: ['Inongo', 'Kiri', 'Kutu', 'Oshwe', 'Bolobo', 'Kwamouth', 'Mushie', 'Yumbi'],
    peoples: [
      'Basakata',
      'Baboma',
      'Bateke (Bolobo, Kwamouth)',
      'Banunu-Bobangi',
      'Baoli / Ntomba (Inongo / Bikoro)',
      'Basengele',
      'Bankutshu / Ekonda',
      'Batswa (peuple autochtone de la forêt)',
    ],
    languages: [
      {
        name: 'Lingala',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote na Inongo mpe Bolobo !',
        sampleGlossFr: 'Bonjour à Inongo et Bolobo !',
      },
      {
        name: 'Kiteke (Kwamouth / Mushie)',
        family: 'Bantoue',
        dictId: 'kiteke',
        sampleGreeting: 'Mbote ! Biso tuzonza kiteke.',
        sampleGlossFr: 'Bonjour ! Nous parlons kiteke.',
      },
      {
        name: 'Kisakata / Kiboma (Kutu / Mushie)',
        family: 'Bantoue',
        dictId: 'lingala',
        sampleGreeting: 'Mbote mukulu, mayi ma peto.',
        sampleGlossFr: 'Bonjour aîné, de l’eau propre.',
      },
      {
        name: 'Lontomba / Bolia / Sengele (Inongo / Kiri)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Losako la bino e Inongo, botondi !',
        sampleGlossFr: 'Salut à vous à Inongo, merci !',
      },
      {
        name: 'Kibobangi / Kinunu (Yumbi / Bolobo)',
        family: 'Bantoue',
        dictId: 'lingala',
        sampleGreeting: 'Mbote mwanetu, boyei malamu.',
        sampleGlossFr: 'Bonjour frère, bienvenue.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies lacustres autour du lac Mai-Ndombe (Bolia, Ntomba, Basengele), royaume Tio à Kwamouth et symbiose culturelle avec les peuples autochtones Twa.',
      artsAndMasks:
        'Sculptures Teke (Butti), masques-plateaux de pouvoir Ntomba/Konda et vannerie lacustre fine pour la pêche.',
      musicAndDances:
        'Danses des piroguiers du fleuve et du lac Mai-Ndombe, polyphonies forestières Twa et chants Bobangi (l’une des matrices du lingala).',
      socialAndRites:
        'Rituels de fécondité et d’initiation féminine Ekonda/Ntomba (Nkita / Wale), pactes fluviaux de pêche et solidarité inter-clanique.',
      gastronomy:
        'Poissons fumés du lac Mai-Ndombe (mbisi ya mayi), mbinga, pondu aux crevettes d’eau douce, pain de manioc et miel de forêt.',
    },
  },

  // ======================== CUVETTE & ÉQUATEUR ========================
  {
    id: 'equateur',
    name: 'Équateur',
    capital: 'Mbandaka',
    macroRegion: 'Cuvette & Équateur',
    territories: ['Basankusu', 'Bikoro', 'Bolomba', 'Bomongo', 'Ingende', 'Lukolela', 'Makanza'],
    peoples: [
      'Bamongo (Nkundo, Ekonda, Ntomba, Mbole)',
      'Bangala (Makanza)',
      'Bangombe (Ngombe)',
      'Lobala & Bondonga',
      'Batswa (peuple autochtone de Bikoro et Ingende)',
    ],
    languages: [
      {
        name: 'Lingala (Lingala ya Makanza)',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote e Mbandaka ! Tosala elongo.',
        sampleGlossFr: 'Bonjour à Mbandaka ! Travaillons ensemble.',
      },
      {
        name: 'Lomongo (Lonkundo)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Losako ! Botondi mingi na bino.',
        sampleGlossFr: 'Salut (proverbe) ! Merci beaucoup à vous.',
      },
      {
        name: 'Lontomba / Ekonda (Bikoro)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Losako la bino e Bikoro !',
        sampleGlossFr: 'Salut à vous à Bikoro !',
      },
      {
        name: 'Lingombe (Bomongo / Basankusu)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Mbote, botondi mpoya mayi.',
        sampleGlossFr: 'Bonjour, merci pour l’eau.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Foyer historique des peuples Mongo et Bangala ; organisation par lignages, conseils d’anciens (Bankumu) et messagers à tambour téléphone (lokole).',
      artsAndMasks:
        'Sculptures funéraires Ekonda, tambours à fente lokole sculptés pour communiquer sur le fleuve, poteries et nattes de raphia.',
      musicAndDances:
        'Danses rituelles Bobongo des Ekonda (opéra traditionnel chorégraphié reconnu pour sa richesse), épopée de Lianja et polyphonies Batswa.',
      socialAndRites:
        'Tradition orale du « Losako » (salutation par proverbes échangés entre interlocuteurs), institution de la Wale (mère honorée après naissance).',
      gastronomy:
        'Poissons capitaine (mpoto) du fleuve Congo, chenilles mpombo, fufu ya songo, mfumbwa, vin de palme nsamba.',
    },
  },
  {
    id: 'tshuapa',
    name: 'Tshuapa',
    capital: 'Boende',
    macroRegion: 'Cuvette & Équateur',
    territories: ['Befale', 'Boende', 'Bokungu', 'Djolu', 'Ikela', 'Monkoto'],
    peoples: [
      'Bamongo (Ekota, Bakutu, Boyela, Mbole, Bongando)',
      'Ndengese',
      'Batswa (peuple autochtone)',
    ],
    languages: [
      {
        name: 'Lomongo (Lomongo de la Tshuapa)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Losako e Boende ! Tolangana na bondeko.',
        sampleGlossFr: 'Salut à Boende ! Aimons-nous dans la fraternité.',
      },
      {
        name: 'Longando / Lombole (Ikela / Djolu)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Botondi mingi mukulu, kimya ezala.',
        sampleGlossFr: 'Merci beaucoup aîné, que la paix soit.',
      },
      {
        name: 'Lingala',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote mama, tozali malamu.',
        sampleGlossFr: 'Bonjour maman, nous allons bien.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Cœur forestier du monde Mongo (parc de la Salonga) ; sociétés d’initiation lilwa (Mbole/Nkundo) garantes de l’ordre moral et écologique.',
      artsAndMasks:
        'Statuettes Mbole de la société Lilwa, lances cérémonielles en fer forgé, tabourets sculptés et bracelets en cuivre.',
      musicAndDances:
        'Chants de piroguiers sur la rivière Tshuapa, transmission rythmée de l’épopée de Lianja et Nsongo sur tambour lokole.',
      socialAndRites:
        'Respect sacré de la forêt primaire abritant le bonobo (tabous alimentaires traditionnels protégeant les grands singes).',
      gastronomy:
        'Ngulu ya zamba, champignons forestiers, poisson fumé de rivière, feuilles de manioc pilées aux noix de palme.',
    },
  },
  {
    id: 'mongala',
    name: 'Mongala',
    capital: 'Lisala',
    macroRegion: 'Cuvette & Équateur',
    territories: ['Bongandanga', 'Bumba', 'Lisala'],
    peoples: [
      'Bangombe (Ngombe)',
      'Bapoto',
      'Mbudza (Budja)',
      'Mongwandi (Ngbandi)',
      'Bamongo (Bongandanga)',
      'Binza & Doko',
    ],
    languages: [
      {
        name: 'Lingala',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote na Lisala mpe Bumba !',
        sampleGlossFr: 'Bonjour à Lisala et Bumba !',
      },
      {
        name: 'Lingombe (Ngombe)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Mbote ndeko, botondi mingi.',
        sampleGlossFr: 'Bonjour frère, merci beaucoup.',
      },
      {
        name: 'Limbudza / Libudja (Bumba / Bongandanga)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Losako, mayi ma malamu.',
        sampleGlossFr: 'Salut, voici de la bonne eau.',
      },
      {
        name: 'Ngbandi',
        family: 'Oubanguienne',
        dictId: 'ngbandi',
        sampleGreeting: 'Bala o ! Mo yeke nzoni ?',
        sampleGlossFr: 'Bonjour ! Vas-tu bien ?',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Organisation clanique riveraine du fleuve Congo et de la rivière Mongala, avec chefs de terre et guildes de navigateurs et pêcheurs Bapoto.',
      artsAndMasks:
        'Couteaux de parade en fer forgé (Ngombe / Budja), boucliers tressés en rotin et poteries décorées de Bumba.',
      musicAndDances:
        'Danses de célébration des moissons de riz et de maïs (Bumba grenier agricole), tambours royaux et harpes arquées.',
      socialAndRites:
        'Grandes foires fluviales d’échanges entre communautés agricoles forestières et pêcheurs du fleuve.',
      gastronomy:
        'Riz de Bumba, mbisi ya mayi (poisson frais), manioc, huile de palme rouge, feuilles de patate douce (matembele).',
    },
  },
  {
    id: 'sud-ubangi',
    name: 'Sud-Ubangi',
    capital: 'Gemena',
    macroRegion: 'Cuvette & Équateur',
    territories: ['Budjala', 'Gemena', 'Kungu', 'Libenge'],
    peoples: [
      'Ngbaka (Minagende)',
      'Ngbandi',
      'Mbandja',
      'Ngombe',
      'Mono & Togbo',
      'Gbanziri',
    ],
    languages: [
      {
        name: 'Ngbaka',
        family: 'Oubanguienne',
        dictId: 'ngbaka',
        sampleGreeting: 'Bala o zo ! Mo yeke mbo ku Gemena ?',
        sampleGlossFr: 'Bonjour ! Vas-tu bien à Gemena ?',
      },
      {
        name: 'Ngbandi',
        family: 'Oubanguienne',
        dictId: 'ngbandi',
        sampleGreeting: 'Bala o ! Singila mingi.',
        sampleGlossFr: 'Bonjour ! Merci beaucoup.',
      },
      {
        name: 'Mbandja / Mono (Budjala / Libenge)',
        family: 'Oubanguienne',
        dictId: 'ngbaka',
        sampleGreeting: 'Mbo ! E te tio ya malamu.',
        sampleGlossFr: 'Bien ! Mangeons de la bonne nourriture.',
      },
      {
        name: 'Lingala',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote na Gemena, ozali malamu ?',
        sampleGlossFr: 'Bonjour à Gemena, vas-tu bien ?',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies oubanguiennes Ngbaka et Ngbandi ; conseil clanique des anciens (Wana), médiation communautaire sous les manguiers.',
      artsAndMasks:
        'Célèbres cuillères rituelles sculptées Ngbaka, masques blancs Ngbaka-Mabo de la société Gaza, harpes à cinq cordes (kundi) à tête humaine sculptée.',
      musicAndDances:
        'Polyphonies vocales et harpes Ngbaka/Mbandja, danses de moissons d’arachide et de sésame.',
      socialAndRites:
        'Initiation Gaza des jeunes gens (courage, solidarité, respect de la parole donnée) et entraide agricole collective.',
      gastronomy:
        'Pâte d’arachide (nguba) au poisson fumé, sauce au sésame (wangila), manioc, maïs grillé et vin de palme.',
    },
  },
  {
    id: 'nord-ubangi',
    name: 'Nord-Ubangi',
    capital: 'Gbadolite',
    macroRegion: 'Cuvette & Équateur',
    territories: ['Bosobolo', 'Businga', 'Mobayi-Mbongo', 'Yakoma'],
    peoples: [
      'Ngbandi (Sango-Ngbandi)',
      'Ngbaka',
      'Mbanza',
      'Ngombe',
      'Yakoma / Pagabete',
    ],
    languages: [
      {
        name: 'Ngbandi',
        family: 'Oubanguienne',
        dictId: 'ngbandi',
        sampleGreeting: 'Bala o ! Mo yeke nzoni e Gbadolite ? Singila.',
        sampleGlossFr: 'Bonjour ! Vas-tu bien à Gbadolite ? Merci.',
      },
      {
        name: 'Sango / Yakoma (rivière Ubangi)',
        family: 'Oubanguienne',
        dictId: 'ngbandi',
        sampleGreeting: 'Bala o ! Ngu ti nyon nzoni.',
        sampleGlossFr: 'Bonjour ! De l’eau bonne à boire.',
      },
      {
        name: 'Ngbaka & Mbanza',
        family: 'Oubanguienne',
        dictId: 'ngbaka',
        sampleGreeting: 'Mbo ! E no ku zando.',
        sampleGlossFr: 'Bien ! Allons au marché.',
      },
      {
        name: 'Lingala',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote na Nord-Ubangi !',
        sampleGlossFr: 'Bonjour au Nord-Ubangi !',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies riveraines de l’Ubangi (Yakoma, Mobayi-Mbongo) et lignages Ngbandi/Sango unis par l’histoire fluviale.',
      artsAndMasks:
        'Sculptures Ngbandi à visages ovales, harpes oubanguiennes kundi, couteaux de jet traditionnels et pirogues monoxyles.',
      musicAndDances:
        'Chants de rameurs sur l’Ubangi, sanza (piano à pouces) et danses de célébration des pêches saisonnières.',
      socialAndRites:
        'Hospitalité sacrée envers le voyageur (partage immédiat de l’eau fraîche et de la kola), résolution pacifique des conflits par les chefs de lignage.',
      gastronomy:
        'Capitaine braisé de l’Ubangi, poulet à la pâte de courge (mbika), manioc doux, banane plantain et huile de sésame.',
    },
  },

  // ======================== GRAND NORD ========================
  {
    id: 'tshopo',
    name: 'Tshopo',
    capital: 'Kisangani',
    macroRegion: 'Grand Nord',
    territories: ['Bafwasende', 'Banalia', 'Basoko', 'Isangi', 'Opala', 'Ubundu', 'Yahuma'],
    peoples: [
      'Lokele (Isangi, Yangambi, Kisangani)',
      'Wagenia (chutes de Boyoma)',
      'Topoke & Turumbu',
      'Bakumu / Komo (Ubundu, Bafwasende)',
      'Babali / Bango (Banalia)',
      'Mbole (Opala)',
      'Basoko / Mbesa',
      'Bambuli & Bamanga',
    ],
    languages: [
      {
        name: 'Lokele',
        family: 'Bantoue',
        dictId: 'lokele',
        sampleGreeting: 'Onde mwanetu ! Ozali malamu na Isangi ? Matondo.',
        sampleGlossFr: 'Salut frère ! Vas-tu bien à Isangi ? Merci.',
      },
      {
        name: 'Kiswahili (Swahili de Kisangani / Kingwana)',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Jambo rafiki ! Karibu Kisangani.',
        sampleGlossFr: 'Bonjour ami ! Bienvenue à Kisangani.',
      },
      {
        name: 'Lingala',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote na Boyoma !',
        sampleGlossFr: 'Bonjour à Kisangani (Boyoma) !',
      },
      {
        name: 'Kigenya / Enya (Pêcheurs Wagenia)',
        family: 'Bantoue',
        dictId: 'lokele',
        sampleGreeting: 'Onde ! Sui ya Boyoma ezali kitoko.',
        sampleGlossFr: 'Salut ! Le poisson de Boyoma est délicieux.',
      },
      {
        name: 'Kikumu / Kikomo & Kibali (Bafwasende / Banalia)',
        family: 'Bantoue',
        dictId: 'kirega',
        sampleGreeting: 'Buholo mwanetu, wasingya mingi.',
        sampleGlossFr: 'Paix frère, merci beaucoup.',
      },
      {
        name: 'Topoke / Turumbu (Isangi / Yangambi)',
        family: 'Bantoue',
        dictId: 'lokele',
        sampleGreeting: 'Mbote, tokokamba elongo.',
        sampleGlossFr: 'Bonjour, travaillons ensemble.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Guildes des pêcheurs Wagenia maîtres des chutes de Boyoma, chefferies Lokele et sociétés initiatiques Kumu/Bali.',
      artsAndMasks:
        'Immenses nasses coniques en bois et lianes (pêcheries Wagenia uniques au monde), tambours-téléphones Lokele (lokele), masques blancs Mbole/Kumu.',
      musicAndDances:
        'Chants rythmés de course de pirogues Lokele (les piroguiers pagaient debout à l’unisson), polyphonies forestières Bali et Kumu.',
      socialAndRites:
        'Initiation de la pêche en rapides chez les Wagenia, transmission des langages tambourinés sur le fleuve Congo.',
      gastronomy:
        'Poisson frais capturé aux chutes de Boyoma, nganda (feuilles aromatiques), maboke de silure, bananes plantains et chikwangue.',
    },
  },
  {
    id: 'bas-uele',
    name: 'Bas-Uélé',
    capital: 'Buta',
    macroRegion: 'Grand Nord',
    territories: ['Aketi', 'Ango', 'Bambesa', 'Bondo', 'Buta', 'Poko'],
    peoples: [
      'Babua (Ababua)',
      'Azande (Ango, Poko, Bondo)',
      'Ngbandi / Sango',
      'Barambo & Zande-Nzakara',
      'Benja & Bakango (pêcheurs de l’Uélé)',
      'Kango / Baka (peuple forestier)',
    ],
    languages: [
      {
        name: 'Pazande (Ango / Poko / Bondo)',
        family: 'Oubanguienne',
        dictId: 'pazande',
        sampleGreeting: 'Boro ! Mo na sungo wenengai ? Tambuahe.',
        sampleGlossFr: 'Bonjour ! Vas-tu bien ? Merci.',
      },
      {
        name: 'Libua / Kibabua (Buta / Bambesa)',
        family: 'Bantoue',
        dictId: 'lingala',
        sampleGreeting: 'Mbote ndeko, tokende na mosala.',
        sampleGlossFr: 'Bonjour frère, allons au travail.',
      },
      {
        name: 'Lingala (langue véhiculaire du Bas-Uélé)',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote na Buta mpe Aketi !',
        sampleGlossFr: 'Bonjour à Buta et Aketi !',
      },
      {
        name: 'Mangbetu / Barambo (Poko)',
        family: 'Soudanique centrale',
        dictId: 'mangbetu',
        sampleGreeting: 'Nabo ! Nambua kpa ? Asi.',
        sampleGlossFr: 'Bonjour ! Comment vas-tu ? Merci.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Anciens royaumes Avongara-Azande (Bondo, Ango) et chefferies Babua autour de Buta et Bambesa.',
      artsAndMasks:
        'Masques géométriques Babua (pongdudu) en bois peint noir et blanc, poteries anthropomorphes Azande et vannerie en rotin.',
      musicAndDances:
        'Harpes Azande kundi à cinq cordes, xylophones sur troncs de bananier, chants de cour Avongara.',
      socialAndRites:
        'Culture de l’honneur et de la parole franche (Zande), solidarité agricole dans les savanes boisées de l’Uélé.',
      gastronomy:
        'Ragoût à la pâte de courge et de sésame, feuilles de manioc, huile de palme, termites grillés (nswa) et miel sauvage.',
    },
  },
  {
    id: 'haut-uele',
    name: 'Haut-Uélé',
    capital: 'Isiro',
    macroRegion: 'Grand Nord',
    territories: ['Dungu', 'Faradje', 'Niangara', 'Rungu', 'Wamba', 'Watsa'],
    peoples: [
      'Mangbetu (Rungu, Isiro, Niangara)',
      'Azande (Dungu, Niangara)',
      'Mamvu & Mangbutu (Watsa)',
      'Mabudu / Babudu (Wamba)',
      'Logo & Avokaya (Faradje)',
      'Barambo & Mayogo',
      'Baka & Efe (peuples autochtones)',
    ],
    languages: [
      {
        name: 'Mangbetu (Nemangbetu)',
        family: 'Soudanique centrale',
        dictId: 'mangbetu',
        sampleGreeting: 'Nabo amaku ! Nambua kpa e Isiro ? Asi.',
        sampleGlossFr: 'Bonjour ami ! Comment vas-tu à Isiro ? Merci.',
      },
      {
        name: 'Pazande (Dungu / Niangara)',
        family: 'Oubanguienne',
        dictId: 'pazande',
        sampleGreeting: 'Boro ! Tambuahe gbe.',
        sampleGlossFr: 'Bonjour ! Merci infiniment.',
      },
      {
        name: 'Kibudu (Mabudu / Wamba)',
        family: 'Bantoue',
        dictId: 'kinande',
        sampleGreeting: 'Bwake mwanetu, wasingya !',
        sampleGlossFr: 'Bonjour frère, merci !',
      },
      {
        name: 'Mamvu / Logo (Watsa / Faradje)',
        family: 'Soudanique centrale',
        dictId: 'lugbara',
        sampleGreeting: 'Mi ngoni ? — Ama muke, awafou.',
        sampleGlossFr: 'Comment allez-vous ? — Nous allons bien, merci.',
      },
      {
        name: 'Lingala & Kiswahili (langues véhiculaires)',
        family: 'Véhiculaire',
        dictId: 'lingala',
        sampleGreeting: 'Mbote na Isiro ! Karibu.',
        sampleGlossFr: 'Bonjour à Isiro ! Bienvenue.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Cours royales Mangbetu (célèbres dès le XIXe siècle pour leur architecture monumentale en bois et palmes) et principautés Azande de Dungu.',
      artsAndMasks:
        'Célèbres poteries céphalomorphes Mangbetu (vases à tête féminine coiffée en halo), harpes sculptées, boîtes d’écorce cylindriques à couvercle en tête humaine.',
      musicAndDances:
        'Orchestres royaux de trompes en ivoire et en bois, harpes arquées, polyphonies vocales des Efe de la forêt de l’Ituri-Haut-Uélé.',
      socialAndRites:
        'Hospitalité des grandes salles de réception royales Mangbetu, alliance ancestrale entre agriculteurs Mabudu/Mangbetu et chasseurs-cueilleurs Efe.',
      gastronomy:
        'Banane plantain pilée (lituma), sauce à la pâte d’arachide et courge, café robusta local de Rungu, poisson de rivière et huile de palme.',
    },
  },
  {
    id: 'ituri',
    name: 'Ituri',
    capital: 'Bunia',
    macroRegion: 'Grand Nord',
    territories: ['Aru', 'Djugu', 'Irumu', 'Mahagi', 'Mambasa'],
    peoples: [
      'Alur (Mahagi, Aru, Djugu)',
      'Lendu / Bale & Ngiti (Djugu, Irumu)',
      'Hema (Bahema : Djugu, Irumu)',
      'Lugbara (Aru)',
      'Kakwa (Aru)',
      'Babira (Irumu)',
      'Banyari & Balesse (Mambasa, Irumu)',
      'Ndo-Okebo & Kaliko (Aru)',
      'Mbuti & Efe (peuples autochtones de la forêt de l’Ituri / Epulu)',
    ],
    languages: [
      {
        name: 'Dho Alur (Mahagi / Aru / Djugu)',
        family: 'Nilotique',
        dictId: 'alur',
        sampleGreeting: 'Kopango ? — Aber ! Afoyo matek.',
        sampleGlossFr: 'Comment ça va ? — Bien ! Merci beaucoup.',
      },
      {
        name: 'Lugbara (Aru)',
        family: 'Soudanique centrale',
        dictId: 'lugbara',
        sampleGreeting: 'Mi ngoni adripi ? — Ma muke, awafou.',
        sampleGlossFr: 'Comment vas-tu frère ? — Je vais bien, merci.',
      },
      {
        name: 'Lendu / Bale-dha & Ngiti (Djugu / Irumu)',
        family: 'Soudanique centrale',
        dictId: 'lendu',
        sampleGreeting: 'Ndo ke ! Ni nga nji ? Bba.',
        sampleGlossFr: 'Bonjour ! Vas-tu bien ? Merci.',
      },
      {
        name: 'Kihema (Runyoro-Rutooro de l’Ituri)',
        family: 'Bantoue',
        dictId: 'kinande',
        sampleGreeting: 'Oraire ota ? — Ndi kurungi, webale.',
        sampleGlossFr: 'As-tu bien dormi ? — Je vais bien, merci.',
      },
      {
        name: 'Kibira & Balese (Irumu / Mambasa)',
        family: 'Bantoue',
        dictId: 'kinande',
        sampleGreeting: 'Buholo mwanetu, mashi mabuya.',
        sampleGlossFr: 'Paix frère, eau propre.',
      },
      {
        name: 'Kakwa (Aru, nilotique orientale)',
        family: 'Nilotique',
        dictId: 'alur',
        sampleGreeting: 'Do nyo ? — Abutu, yi alokoru.',
        sampleGlossFr: 'Comment ça va ? — Bien, eau pure.',
      },
      {
        name: 'Kiswahili & Lingala (langues véhiculaires de Bunia)',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Jambo Bunia ! Amani na upendo.',
        sampleGlossFr: 'Bonjour Bunia ! Paix et amour.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Royaumes traditionnels Alur (Rwoth), chefferies Lendu, Hema, Lugbara et Biras ; dialogues intercommunautaires de paix (« Baraza ») réunissant toutes les communautés.',
      artsAndMasks:
        'Étoffes d’écorce battue peintes à la main (Mbuti de l’Ituri : motifs géométriques géométrie-forêt uniques), poteries Alur et tabourets pastoraux Hema.',
      musicAndDances:
        'Polyphonies vocales en yodel des Mbuti et Efe (patrimoine mondial oral), danse royale Agwara des Alur avec longues trompes de bambou, harpe enanga Hema.',
      socialAndRites:
        'Pactes pastoraux et agricoles autour du lac Albert, initiation Elima des jeunes filles Mbuti, solidarité inter-lignages.',
      gastronomy:
        'Poisson tilapia et capitaine du lac Albert, sombe, haricots, lait frais et caillé (Banyankole/Hema), sorgho et miel sauvage de l’Ituri.',
    },
  },

  // ======================== GRANDS LACS & EST ========================
  {
    id: 'nord-kivu',
    name: 'Nord-Kivu',
    capital: 'Goma',
    macroRegion: 'Grands Lacs & Est',
    territories: ['Beni', 'Lubero', 'Masisi', 'Nyiragongo', 'Rutshuru', 'Walikale'],
    peoples: [
      'Banande (Beni, Butembo, Lubero)',
      'Bahunde (Masisi, Rutshuru, Walikale)',
      'Banyanga (Walikale)',
      'Banyarwanda (Hutu, Tutsi, Twa — Rutshuru, Masisi, Nyiragongo, Goma)',
      'Batembo (Walikale sud)',
      'Bakusu / Bakumu / Bapere / Batalinga (Beni-Rwenzori)',
      'Bambuti / Batwa (peuples autochtones des Virunga et Walikale)',
    ],
    languages: [
      {
        name: 'Kinande (Orundande)',
        family: 'Bantoue',
        dictId: 'kinande',
        sampleGreeting: 'Bwake mukulu ! Ndi buholo e Beni na Butembo. Wasingya !',
        sampleGlossFr: 'Bonjour aîné ! Je suis en paix à Beni et Butembo. Merci !',
      },
      {
        name: 'Kihunde (Masisi / Rutshuru)',
        family: 'Bantoue',
        dictId: 'kihunde',
        sampleGreeting: 'Buholo mwanetu ! Uli buholo e Masisi ?',
        sampleGlossFr: 'Paix frère ! Es-tu en paix à Masisi ?',
      },
      {
        name: 'Kinyanga (Walikale)',
        family: 'Bantoue',
        dictId: 'kinyanga',
        sampleGreeting: 'Mirembe ! Wasingya kutsibu e Walikale.',
        sampleGlossFr: 'Paix / Bonjour ! Merci beaucoup à Walikale.',
      },
      {
        name: 'Kinyarwanda (Rutshuru / Masisi / Goma)',
        family: 'Bantoue',
        dictId: 'kinyarwanda',
        sampleGreeting: 'Mwaramutse neza ! Amahoro n’umugisha.',
        sampleGlossFr: 'Bonjour ! Paix et bénédiction.',
      },
      {
        name: 'Kitembo (Walikale)',
        family: 'Bantoue',
        dictId: 'kitembo',
        sampleGreeting: 'Buholo ! Amashi mabuya.',
        sampleGlossFr: 'Paix ! De la bonne eau.',
      },
      {
        name: 'Kiswahili du Nord-Kivu',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Habari yako ndugu ? Karibu Goma.',
        sampleGlossFr: 'Comment vas-tu frère ? Bienvenue à Goma.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies traditionnelles structurées (Beni-Lubero, Bashali/Masisi, Bwito/Bwisha à Rutshuru, Wanianga à Walikale) avec Conseil des Mwami et Barza Intercommunautaire du Nord-Kivu.',
      artsAndMasks:
        'Vannerie fine (agaseke), poteries volcaniques, travail du bois et du cuir pastoral, forge traditionnelle du Rwenzori.',
      musicAndDances:
        'Danses Intore et cithares inanga (Rutshuru/Masisi), épopée de Mwindo chez les Banyanga (chef-d’œuvre de la littérature orale mondiale), chants de récolte du café Nande.',
      socialAndRites:
        'Culture entrepreneuriale et solidaire du « Kivu » (tontines familiales, entraide communautaire Umuganda/Salongo), respect de la vache et de la terre agricole.',
      gastronomy:
        'Sambaza du lac Kivu, sombe aux arachides, pommes de terre du Masisi/Lubero, fromage de Goma/Masisi, haricots rouges, bananes cuites et urwagwa/jus de banane.',
    },
  },
  {
    id: 'sud-kivu',
    name: 'Sud-Kivu',
    capital: 'Bukavu',
    macroRegion: 'Grands Lacs & Est',
    territories: ['Fizi', 'Idjwi', 'Kabare', 'Kalehe', 'Mwenga', 'Shabunda', 'Uvira', 'Walungu'],
    peoples: [
      'Bashi (Bukavu, Kabare, Walungu, Mwenga)',
      'Bahavu (Kalehe, île d’Idjwi)',
      'Babembe (Fizi, Baraka, Mwenga)',
      'Bafuliiru (Uvira, Lemera)',
      'Bavira (Uvira, plaine de la Ruzizi)',
      'Barundi de la Ruzizi',
      'Banyamulenge (hauts plateaux de Fizi, Uvira, Mwenga)',
      'Batembo (Bunyakiri, Kalehe)',
      'Banyindu (Mwenga)',
      'Balega (Shabunda, Mwenga)',
      'Babwari (presqu’île d’Ubwari / Fizi)',
      'Batwa / Bambuti (Idjwi, Kahuzi-Biega)',
    ],
    languages: [
      {
        name: 'Mashi (Bushi : Bukavu, Kabare, Walungu)',
        family: 'Bantoue',
        dictId: 'mashi',
        sampleGreeting: 'Mulembe ! Omurhula gube nawe. Wasingya !',
        sampleGlossFr: 'Bonjour ! Que la paix soit avec toi. Merci !',
      },
      {
        name: 'Kihavu (Kalehe / Île d’Idjwi)',
        family: 'Bantoue',
        dictId: 'kihavu',
        sampleGreeting: 'Buholo e Idjwi ! Oliwe ? — Mirembe.',
        sampleGlossFr: 'Paix à Idjwi ! Comment vas-tu ? — En paix.',
      },
      {
        name: 'Kibembe / Ebembe (Fizi / Baraka / Mwenga)',
        family: 'Bantoue',
        dictId: 'kibembe',
        sampleGreeting: 'Bule mwanetu ! Wabuka bule e Fizi ? Akye.',
        sampleGlossFr: 'Paix frère ! Comment vas-tu à Fizi ? Merci.',
      },
      {
        name: 'Kivira (Uvira / Bavira)',
        family: 'Bantoue',
        dictId: 'kivira',
        sampleGreeting: 'Mirembe mukulu ! Bwakeye e Uvira.',
        sampleGlossFr: 'Paix aîné ! Bonjour à Uvira.',
      },
      {
        name: 'Kifuliiru (Uvira / Lemera)',
        family: 'Bantoue',
        dictId: 'kifuliiru',
        sampleGreeting: 'Bwakeye ! Mirembe mu muryango.',
        sampleGlossFr: 'Bonjour ! Paix dans la famille.',
      },
      {
        name: 'Kinyindu (Mwenga)',
        family: 'Bantoue',
        dictId: 'kinyindu',
        sampleGreeting: 'Wabuka mwanetu e Mwenga ! Wasingya.',
        sampleGlossFr: 'Bonjour frère à Mwenga ! Merci.',
      },
      {
        name: 'Kitembo (Bunyakiri / Kalehe)',
        family: 'Bantoue',
        dictId: 'kitembo',
        sampleGreeting: 'Buholo ! Amashi mabuya.',
        sampleGlossFr: 'Paix ! De l’eau propre.',
      },
      {
        name: 'Kirega / Kilega (Shabunda / Mwenga)',
        family: 'Bantoue',
        dictId: 'kirega',
        sampleGreeting: 'Moyo ! Bule-bule e Shabunda.',
        sampleGlossFr: 'Bonjour ! Tout va bien à Shabunda.',
      },
      {
        name: 'Kinyarwanda / Ikinyamulenge & Kirundi',
        family: 'Bantoue',
        dictId: 'kinyarwanda',
        sampleGreeting: 'Mwaramutse ! Amahoro mu miryango yacu.',
        sampleGlossFr: 'Bonjour ! La paix dans nos familles.',
      },
      {
        name: 'Kiswahili du Sud-Kivu',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Jambo Bukavu ! Habari ya leo ?',
        sampleGlossFr: 'Bonjour Bukavu ! Comment va aujourd’hui ?',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Royaumes royaux Mwami (Kabare, Ngweshe/Walungu, Kaziba, Luhwindja, Idjwi/Rubenga), chefferies Babembe, Bafuliiru, Bavira, Barundi et sociétés initiatiques Bwami des Balega.',
      artsAndMasks:
        'Masques et figurines en ivoire et bois de la société initiatique Bwami (Balega), masques Alunga et Elando des Babembe de Fizi, vannerie royale du Bushi.',
      musicAndDances:
        'Danses Bashi avec cithare et grelots, danses pastorales Intore/Ikinyemera des hauts plateaux, polyphonies lacustres d’Idjwi et chants des pêcheurs du Tanganyika (Fizi/Uvira).',
      socialAndRites:
        'Institution du « Bwami » (école de sagesse morale Lega), pactes de fraternité (omukago), solidarité par le don de vache (kuhingwa) et conseils de paix.',
      gastronomy:
        'Sambaza (friture du lac Kivu), ndagala et mikebuka du lac Tanganyika (Uvira/Fizi), ugali de manioc-sorgho, sombe, haricots du Bushi et kasiksi (jus/bière de banane).',
    },
  },
  {
    id: 'maniema',
    name: 'Maniema',
    capital: 'Kindu',
    macroRegion: 'Grands Lacs & Est',
    territories: ['Kabambare', 'Kailo', 'Kasongo', 'Kibombo', 'Lubutu', 'Pangi', 'Punia'],
    peoples: [
      'Balega (Pangi, Punia, Shabunda)',
      'Bakusu (Kibombo, Kasongo)',
      'Babangubangu (Kabambare)',
      'Bahemba & Wazimba (Kasongo)',
      'Babinza / Wagenya de Kindu',
      'Bakumu (Lubutu)',
      'Batetela (frontière Sankuru)',
    ],
    languages: [
      {
        name: 'Kirega / Kilega (Pangi / Punia)',
        family: 'Bantoue',
        dictId: 'kirega',
        sampleGreeting: 'Moyo mukulu ! Ndi bule e Pangi. Wasingya.',
        sampleGlossFr: 'Bonjour aîné ! Je suis en paix à Pangi. Merci.',
      },
      {
        name: 'Kiswahili (Kingwana / Kindu)',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Habari za Kindu ? Karibu nyumbani.',
        sampleGlossFr: 'Comment va Kindu ? Bienvenue à la maison.',
      },
      {
        name: 'Kibangubangu (Kabambare)',
        family: 'Bantoue',
        dictId: 'kiluba',
        sampleGreeting: 'Moyo mukwetu, wajimuka ?',
        sampleGlossFr: 'Bonjour frère, as-tu bien dormi ?',
      },
      {
        name: 'Kitetela / Kikusu (Kibombo / Kasongo)',
        family: 'Bantoue',
        dictId: 'kitetela',
        sampleGreeting: 'Losako ! Wambola e Kibombo.',
        sampleGlossFr: 'Salut ! Merci à Kibombo.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Société initiatique du Bwami (Balega : hiérarchie de sagesse Yananio et Kindi ouverte aux hommes et femmes), chefferies Bakusu et Babangubangu.',
      artsAndMasks:
        'Chef-d’œuvre mondial de l’art Lega (masques blancs en cœur Lukwakongo et Kayamba, statuettes en ivoire illustrant des proverbes) et appuie-têtes Bangubangu.',
      musicAndDances:
        'Chants initiatiques de Bwami accompagnés de hochets et tambours, danses fluviales du Lualaba à Kindu.',
      socialAndRites:
        'Transmission éthique par les objets-proverbes (chaque statuette lega enseigne une vertu morale ou sociale lors des cérémonies).',
      gastronomy:
        'Riz de Kasongo (célèbre dans toute la RDC), huile de palme, poisson du fleuve Lualaba, pondu, champignons et bananes plantains.',
    },
  },

  // ======================== GRAND KASAÏ & SANKURU ========================
  {
    id: 'kasai',
    name: 'Kasaï',
    capital: 'Tshikapa',
    macroRegion: 'Grand Kasaï & Sankuru',
    territories: ['Dekese', 'Ilebo', 'Kamonia (Tshikapa)', 'Luebo', 'Mweka'],
    peoples: [
      'Bakuba (Bushoong, Ngeende, Kete, Kel, Pianga — Mweka, Ilebo)',
      'Batshokwe (Tshikapa, Kamonia)',
      'Baluba du Kasaï (Luebo)',
      'Bapende du Kasaï (Kamonia, Ilebo)',
      'Bashilele (Lele — Ilebo)',
      'Badinga & Bawongo',
      'Batwa du Kuba (Cwa)',
    ],
    languages: [
      {
        name: 'Tshiluba',
        family: 'Véhiculaire',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo mukuetu ! Udi bimpe ku Tshikapa ?',
        sampleGlossFr: 'Bonjour mon frère ! Vas-tu bien à Tshikapa ?',
      },
      {
        name: 'Kikuba / Bushoong (Mweka / Ilebo)',
        family: 'Bantoue',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo Nyim ! Tuasakidila.',
        sampleGlossFr: 'Salut au Roi ! Nous remercions.',
      },
      {
        name: 'Tshokwe (Kamonia / Tshikapa)',
        family: 'Bantoue',
        dictId: 'tshokwe',
        sampleGreeting: 'Moyo ! Samanyi ku Tshikapa ?',
        sampleGlossFr: 'Salut ! Comment ça va à Tshikapa ?',
      },
      {
        name: 'Kipende (Kamonia)',
        family: 'Bantoue',
        dictId: 'kipende',
        sampleGreeting: 'Mbote ! Kiambote ku Tshikapa.',
        sampleGlossFr: 'Bonjour ! Tout va bien à Tshikapa.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Royaume Kuba (fondé au XVIIe siècle autour de Nsheng/Mweka par Shyaam aMbul aNgoong) dirigé par le Nyim, avec Parlement fédéral représentant chaque groupe.',
      artsAndMasks:
        'Velours du Kasaï en raphia brodé, statues royales Ndop, masques royaux Mwash aMbooy, Bwoom et Ngady aMwaash des Kuba, masques Tshokwe.',
      musicAndDances:
        'Danses de cour royale Kuba, tambours royaux, chants épiques Bushoong et Lele.',
      socialAndRites:
        'Système démocratique coutumier Kuba de représentation des peuples, respect sacré de l’art géométrique et mémoire généalogique.',
      gastronomy:
        'Bidia (pâte de maïs et manioc), nguba (arachides), champignons, chenilles (tukonkonde), poisson de la rivière Kasaï.',
    },
  },
  {
    id: 'kasai-central',
    name: 'Kasaï-Central',
    capital: 'Kananga',
    macroRegion: 'Grand Kasaï & Sankuru',
    territories: ['Demba', 'Dibaya', 'Dimbelenge', 'Kazumba', 'Luiza'],
    peoples: [
      'Baluba du Kasaï (Luluwa — Kananga, Demba, Kazumba)',
      'Bena Lulua',
      'Bakete du Sud (Luiza)',
      'Basala Mpasu (Luiza)',
      'Babindi',
      'Balualua (Luiza)',
      'Bakuba (Dimbelenge)',
    ],
    languages: [
      {
        name: 'Tshiluba (Ciluba / Lulua)',
        family: 'Véhiculaire',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo wenu ku Kananga ! Tuasakidila.',
        sampleGlossFr: 'Bonjour à vous à Kananga ! Merci.',
      },
      {
        name: 'Kisalampasu / Kikete (Luiza)',
        family: 'Bantoue',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo mukuetu, mema mimpe.',
        sampleGlossFr: 'Bonjour frère, de la bonne eau.',
      },
      {
        name: 'Kiluba / Tshokwe (frontière sud Luiza)',
        family: 'Bantoue',
        dictId: 'tshokwe',
        sampleGreeting: 'Moyo, nguli kanawa.',
        sampleGlossFr: 'Salut, je vais bien.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies Luluwa et Bakete, conseils coutumiers des chefs de groupement et tradition de médiation « Tshiota » (foyer d’écoute communautaire).',
      artsAndMasks:
        'Masques tressés en fibres des Salampasu (Luiza), statuettes Luluwa finement scarifiées (symboles de beauté intérieure) et tabourets royaux.',
      musicAndDances:
        'Tshinkuvu (tambour-téléphone), danses guerrières et acrobatiques Kasaïennes (Mutuashi), kasala (poésie de louange clanique).',
      socialAndRites:
        'Récitation des « Kasala » (poèmes généalogiques glorifiant les ancêtres et les valeurs de bravoure et de solidarité).',
      gastronomy:
        'Bidia ya kabishi (fufu de maïs/manioc), tshomba (feuilles de manioc), haricots makunde, poulet du village et vin de raphia.',
    },
  },
  {
    id: 'kasai-oriental',
    name: 'Kasaï-Oriental',
    capital: 'Mbuji-Mayi',
    macroRegion: 'Grand Kasaï & Sankuru',
    territories: ['Kabeya-Kamwanga', 'Katanda', 'Lupatapata', 'Miabi', 'Tshilenge'],
    peoples: [
      'Baluba du Kasaï (Bakwa Dishi, Bena Kalonji, Bena Tshibanda, Bakwa Kalonji, Bena Mpuka…)',
      'Bena Nsapo',
      'Basongye (communautés alliées)',
    ],
    languages: [
      {
        name: 'Tshiluba (Ciluba)',
        family: 'Bantoue',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo webe ! Udi mushindame e Mbuji-Mayi ?',
        sampleGlossFr: 'Bonjour à toi ! Vas-tu bien à Mbuji-Mayi ?',
      },
      {
        name: 'Kisongye (échanges Lomami)',
        family: 'Bantoue',
        dictId: 'kisongye',
        sampleGreeting: 'Moyo mukwetu, wafwa ko !',
        sampleGlossFr: 'Bonjour frère, merci !',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Fédération clanique des Baluba du Kasaï (Mukelenge / Mfumu wa ditunga) et solidarité familiale proverbiale (« Bena Kasaï »).',
      artsAndMasks:
        'Orfèvrerie et artisanat autour du diamant, calebasses pyrogravées, tabourets royaux et tissage raphia.',
      musicAndDances:
        'Danse Mutuashi (reine Tshala Muana), chœurs polyphoniques luba et orchestres de madimba (xylophones).',
      socialAndRites:
        'Forte culture entrepreneuriale et éducative, cérémonie du mariage coutumier avec dot codifiée et discours en proverbes Tshiluba.',
      gastronomy:
        'Bidia avec haricots mikunde, viande de chèvre (mbuji) grillée, feuilles de manioc kalume, maïs et beignets de mil/arachide.',
    },
  },
  {
    id: 'sankuru',
    name: 'Sankuru',
    capital: 'Lusambo',
    macroRegion: 'Grand Kasaï & Sankuru',
    territories: ['Katako-Kombe', 'Kole', 'Lodja', 'Lomela', 'Lubefu', 'Lusambo'],
    peoples: [
      'Batetela (Lodja, Katako-Kombe, Lubefu, Lusambo)',
      'Bakusu (nord-est)',
      'Bankutshu (Kole, Lomela)',
      'Bandengese (Kole)',
      'Basongye (Lusambo / Lubefu)',
      'Bakela',
    ],
    languages: [
      {
        name: 'Kitetela (Otetela)',
        family: 'Bantoue',
        dictId: 'kitetela',
        sampleGreeting: 'Moyo ! Losako ! Wambola e Lodja na Lusambo.',
        sampleGlossFr: 'Bonjour ! Salut ! Merci à Lodja et Lusambo.',
      },
      {
        name: 'Lonkutshu / Ndengese (Kole / Lomela)',
        family: 'Bantoue',
        dictId: 'lomongo',
        sampleGreeting: 'Losako ! Botondi mingi.',
        sampleGlossFr: 'Salut ! Merci beaucoup.',
      },
      {
        name: 'Kisongye & Tshiluba (Lusambo / Lubefu)',
        family: 'Bantoue',
        dictId: 'kisongye',
        sampleGreeting: 'Moyo mukwetu, wafwa ko !',
        sampleGlossFr: 'Bonjour frère, merci !',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies Batetela et Bankutshu, héritage historique de résistance (Ngongo Leteta) et berceau de Patrice Emery Lumumba.',
      artsAndMasks:
        'Statues et tabourets Ndengese à motifs géométriques gravés sur les bras et le torse, tambours à fente « ekuku » (téléphone de brousse Tetela).',
      musicAndDances:
        'Appels et joutes poétiques sur tambour ekuku, danses traditionnelles Otetela et récits historiques chantés.',
      socialAndRites:
        'Pactes d’honneur et d’hospitalité Tetela (« Losako »), transmission des épopées et proverbes par les anciens.',
      gastronomy:
        'Riz de Sankuru, ngulu, pondu aux champignons forestiers, poisson de la rivière Sankuru et bananes plantains.',
    },
  },
  {
    id: 'lomami',
    name: 'Lomami',
    capital: 'Kabinda',
    macroRegion: 'Grand Kasaï & Sankuru',
    territories: ['Kabinda', 'Kamiji', 'Lubao', 'Luilu', 'Ngandajika'],
    peoples: [
      'Basongye (Kabinda, Lubao — Bekalebwe, Bena Kankieza, Bena Milembwe)',
      'Bakanyok (Kaniok — Mwene-Ditu, Luilu)',
      'Baluba (Ngandajika, Kamiji)',
      'Batetela (nord de Lubao)',
    ],
    languages: [
      {
        name: 'Kisongye (Kabinda / Lubao)',
        family: 'Bantoue',
        dictId: 'kisongye',
        sampleGreeting: 'Moyo mukwetu ! Wakoma ku Kabinda ? Wafwa ko !',
        sampleGlossFr: 'Bonjour frère ! Vas-tu bien à Kabinda ? Merci !',
      },
      {
        name: 'Kikanyok / Kanincin (Luilu / Mwene-Ditu)',
        family: 'Bantoue',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo mukwetu, mema mimpe.',
        sampleGlossFr: 'Bonjour frère, de l’eau pure.',
      },
      {
        name: 'Tshiluba (Ngandajika / Mwene-Ditu)',
        family: 'Bantoue',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo wenu ! Tudi bimpe.',
        sampleGlossFr: 'Bonjour à vous ! Nous allons bien.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Royaume Bakanyok (Mwina Kaniok) et chefferies Basongye (Yakitenge de Kabinda et Lubao) organisées avec sociétés de notables Bukishi.',
      artsAndMasks:
        'Chefs-d’œuvre mondiaux de la sculpture Songye : masques Kifwebe striés de blanc et noir (mâle et femelle) et puissantes statues protectrices Nkishi.',
      musicAndDances:
        'Sortie rituelle des masques Kifwebe pour le maintien de l’ordre social, danses Bakanyok de Mwene-Ditu.',
      socialAndRites:
        'Société Bukishi réglant l’équilibre entre les lignages, la justice coutumière et la protection des récoltes.',
      gastronomy:
        'Fufu de maïs et manioc (bidia), viande de chèvre, chenilles, arachides grillées, haricots et vin de palme.',
    },
  },

  // ======================== GRAND KATANGA ========================
  {
    id: 'haut-lomami',
    name: 'Haut-Lomami',
    capital: 'Kamina',
    macroRegion: 'Grand Katanga',
    territories: ['Bukama', 'Kabongo', 'Kamina', 'Kaniama', 'Malemba-Nkulu'],
    peoples: [
      'Baluba du Katanga (Lubakat — berceau historique du Buluba à Upemba / Kamina / Kabongo)',
      'Bakanyok (Kaniama)',
      'Basongye (Kabongo nord)',
      'Balunda & Batshokwe (Kamina)',
    ],
    languages: [
      {
        name: 'Kiluba kya Katanga (Lubakat)',
        family: 'Bantoue',
        dictId: 'kiluba',
        sampleGreeting: 'Wajimuka mukwetu ? — Biyampe ! Wafwa ko.',
        sampleGlossFr: 'As-tu bien dormi frère ? — Très bien ! Merci.',
      },
      {
        name: 'Tshiluba (Kaniama)',
        family: 'Bantoue',
        dictId: 'tshiluba',
        sampleGreeting: 'Moyo mukuetu, tudi tuenza mudimu.',
        sampleGlossFr: 'Bonjour frère, nous travaillons.',
      },
      {
        name: 'Kiswahili du Katanga',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Jambo ! Habari ya Kamina ?',
        sampleGlossFr: 'Bonjour ! Comment va Kamina ?',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Berceau de l’Empire Luba (Kongolo Mwamba et Ilunga Mbidi Kalala, vers le lac Boya et le bassin de l’Upemba), avec le système de gouvernement sacré du « Bulopwe ».',
      artsAndMasks:
        'Tableau de mémoire « Lukasa » (planchette de bois cloutée de perles lue par les Mbudye pour réciter l’histoire), appuie-nuques et porte-flèches Luba sculptés (Maître de Buli).',
      musicAndDances:
        'Récitation orale de l’épopée Luba, ensembles de xylophones et tambours royaux Kinkonko.',
      socialAndRites:
        'Société des « Bambudye » (gardiens lettrés de la mémoire et des lois morales de l’Empire Luba), culte de la femme comme pilier spirituel du trône.',
      gastronomy:
        'Poissons séchés des lacs de l’Upemba (Bukama, Malemba-Nkulu), ugali de maïs blanc (bukari), feuilles de manioc sombe et bière de maïs munkoyo.',
    },
  },
  {
    id: 'tanganyika',
    name: 'Tanganyika',
    capital: 'Kalemie',
    macroRegion: 'Grand Katanga',
    territories: ['Kabalo', 'Kalemie', 'Kongolo', 'Manono', 'Moba', 'Nyunzu'],
    peoples: [
      'Baluba du Katanga (Kabalo, Manono, Kongolo)',
      'Batabwa (Moba, Kalemie)',
      'Bahemba (Kongolo, Nyunzu)',
      'Bakalanga & Babuyu',
      'Babembe (nord Kalemie / frontière Fizi)',
      'Batwa (Nyunzu, Kalemie, Manono)',
      'Bambote (peuples de chasseurs-cueilleurs de la côte du Tanganyika)',
    ],
    languages: [
      {
        name: 'Kitabwa (Moba / Kalemie)',
        family: 'Bantoue',
        dictId: 'kitabwa',
        sampleGreeting: 'Mulishani ? Mwapoleni ku Kalemie na Moba ! Natotela.',
        sampleGlossFr: 'Comment allez-vous ? Bonjour à Kalemie et Moba ! Merci.',
      },
      {
        name: 'Kiluba (Kabalo / Manono / Kongolo)',
        family: 'Bantoue',
        dictId: 'kiluba',
        sampleGreeting: 'Wajimuka ? — Biyampe, wafwa ko.',
        sampleGlossFr: 'Bonjour ? — Très bien, merci.',
      },
      {
        name: 'Kihemba (Kongolo / Nyunzu)',
        family: 'Bantoue',
        dictId: 'kiluba',
        sampleGreeting: 'Moyo mwanetu, wajimuka ?',
        sampleGlossFr: 'Bonjour frère, as-tu bien passé la nuit ?',
      },
      {
        name: 'Kibembe (nord Kalemie)',
        family: 'Bantoue',
        dictId: 'kibembe',
        sampleGreeting: 'Bule mwanetu ! Akye sana.',
        sampleGlossFr: 'Paix frère ! Merci beaucoup.',
      },
      {
        name: 'Kiswahili du Tanganyika',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Habari ya ziwa Tanganyika ? Karibu Kalemie.',
        sampleGlossFr: 'Comment va le lac Tanganyika ? Bienvenue à Kalemie.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Chefferies Baluba, Bahemba et Batabwa bordant le lac Tanganyika et le fleuve Lualaba ; pactes historiques de paix entre agriculteurs et communautés Batwa de Nyunzu.',
      artsAndMasks:
        'Célèbres statues d’ancêtres Bahemba (Singiti, chefs-d’œuvre de sérénité), statues protectrices Batabwa et céramiques de Manono.',
      musicAndDances:
        'Chants maritimes des pêcheurs du lac Tanganyika, danses Kalela et percussions rituelles des Batwa de Nyunzu.',
      socialAndRites:
        'Transmission des généalogies par les statues Singiti (Hemba) honorant la continuité entre ancêtres et vivants.',
      gastronomy:
        'Ndagala, kuhe et mikebuka (poissons emblématiques du lac Tanganyika), bukari de manioc-maïs, huile de palme de Kongolo et munganga.',
    },
  },
  {
    id: 'haut-katanga',
    name: 'Haut-Katanga',
    capital: 'Lubumbashi',
    macroRegion: 'Grand Katanga',
    territories: ['Kambove', 'Kasenga', 'Kipushi', 'Mitwaba', 'Pweto', 'Sakania'],
    peoples: [
      'Babemba (Kasenga, Pweto, Sakania, Lubumbashi)',
      'Basanga (Kambove, Likasi)',
      'Bakaonde (Kipushi, frontière Lualaba)',
      'Balamba (Sakania, Kipushi)',
      'Baseba / Baushi (Kasenga)',
      'Bayeke (Bunkeya / Lufira)',
      'Baluba du Katanga (Mitwaba)',
      'Batabwa (Pweto)',
    ],
    languages: [
      {
        name: 'Kibemba (Icibemba)',
        family: 'Bantoue',
        dictId: 'kibemba',
        sampleGreeting: 'Mulishani mukwai ? Mwapoleni ku Lubumbashi ! Natotela.',
        sampleGlossFr: 'Comment allez-vous ? Bonjour à Lubumbashi ! Merci.',
      },
      {
        name: 'Kiswahili du Katanga',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Jambo ndugu ! Mambo vipi ku Lubumbashi ?',
        sampleGlossFr: 'Bonjour frère ! Comment ça va à Lubumbashi ?',
      },
      {
        name: 'Kisanga & Kiyeke (Kambove / Likasi)',
        family: 'Bantoue',
        dictId: 'kibemba',
        sampleGreeting: 'Mwapoleni ! Ndi bwino, natotela.',
        sampleGlossFr: 'Bonjour ! Je vais bien, merci.',
      },
      {
        name: 'Kikaonde & Kilamba (Kipushi / Sakania)',
        family: 'Bantoue',
        dictId: 'kibemba',
        sampleGreeting: 'Mwapona byepi ? — Twapona bulongo.',
        sampleGlossFr: 'Comment allez-vous ? — Nous allons bien.',
      },
      {
        name: 'Kiluba & Kitabwa (Mitwaba / Pweto)',
        family: 'Bantoue',
        dictId: 'kiluba',
        sampleGreeting: 'Wajimuka mukwetu ? Biyampe.',
        sampleGlossFr: 'Bonjour frère ? Très bien.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Royaume des Basanga, royaume Bayeke de Bunkeya (M’Siri), royaume Kazembe-Lunda sur la Luapula (Kasenga) et métallurgie ancienne du cuivre (croisettes katangaises).',
      artsAndMasks:
        'Croisettes de cuivre fondu (handa / monnaie historique du Katanga), masques initiatiques et peintures des maîtres modernes de Lubumbashi (école Mwenze Kibwanga, Pili-Pili).',
      musicAndDances:
        'Biennale et scènes artistiques de Lubumbashi, danses Kalela, Mutomboko des Lunda-Kazembe de la Luapula et chœurs d’acier/guitare katangais.',
      socialAndRites:
        'Mémoire des « mangeurs de cuivre » (fondeurs traditionnels Basanga-Bayeke de l’arc cuprifère), hospitalité chaleureuse du « Karibu ku Katanga ».',
      gastronomy:
        'Poisson mpale et pale du lac Moero (Pweto/Kasenga), bukari (fufu de maïs), chenilles ifinkubala, boisson munkoyo (à base de maïs et racines) et viandes grillées.',
    },
  },
  {
    id: 'lualaba',
    name: 'Lualaba',
    capital: 'Kolwezi',
    macroRegion: 'Grand Katanga',
    territories: ['Dilolo', 'Kapanga', 'Lubudi', 'Mutshatsha', 'Sandoa'],
    peoples: [
      'Aruund / Balunda (Kapanga, Sandoa, Dilolo — cœur de l’Empire Lunda)',
      'Batshokwe (Dilolo, Sandoa, Kolwezi)',
      'Basanga & Bayeke (Lubudi, Bunkeya)',
      'Bakaonde (Mutshatsha, Kolwezi)',
      'Bandembo / Luena / Luchazi (Dilolo)',
      'Baluba du Katanga (Lubudi)',
    ],
    languages: [
      {
        name: 'Kilunda / Ruund (Uruund — Kapanga / Sandoa)',
        family: 'Bantoue',
        dictId: 'kilunda',
        sampleGreeting: 'Moyo mukwetu ! Nakez ku Kapanga ? Nasakidil.',
        sampleGlossFr: 'Bonjour frère ! Comment vas-tu à Kapanga ? Merci.',
      },
      {
        name: 'Tshokwe / Chokwe (Dilolo / Kolwezi)',
        family: 'Bantoue',
        dictId: 'tshokwe',
        sampleGreeting: 'Moyo ! Samanyi ku Kolwezi ? Sakidila chinji.',
        sampleGlossFr: 'Salut ! Comment vas-tu à Kolwezi ? Merci beaucoup.',
      },
      {
        name: 'Kibemba & Kisanga (Kolwezi / Lubudi)',
        family: 'Bantoue',
        dictId: 'kibemba',
        sampleGreeting: 'Mulishani mukwai ? Mwapoleni !',
        sampleGlossFr: 'Comment allez-vous ? Bonjour !',
      },
      {
        name: 'Kiswahili du Katanga',
        family: 'Véhiculaire',
        dictId: 'swahili',
        sampleGreeting: 'Habari yako ? Karibu Kolwezi.',
        sampleGlossFr: 'Comment vas-tu ? Bienvenue à Kolwezi.',
      },
    ],
    cultures: {
      kingdomsAndGovernance:
        'Capitale historique de l’Empire Lunda (Musumba, Kapanga), gouverné par le Mwant Yav entouré de la Swan Mulunda et des dignitaires Cilol.',
      artsAndMasks:
        'Statuaire royale Tshokwe (Chibinda Ilunga, le chasseur civilisateur), masques Cikungu, Cihongo et Pwo des Batshokwe, géométrie sacrée sur sable (Sona, classée UNESCO).',
      musicAndDances:
        'Fêtes d’intronisation et de rassemblement à Musumba (Kapanga), danses masquées Akishi des Batshokwe-Luena et xylophones marimba.',
      socialAndRites:
        'Art des « Sona » (dessins mathématiques sur sable accompagnant récits moraux et philosophie), initiation Mukanda des garçons.',
      gastronomy:
        'Bukari de maïs et sorgho, poisson séché du haut Lualaba, miel de forêt miombo, champignons chanterelles (bowa) et munkoyo.',
    },
  },
];

export const DRC_PROVINCE_BY_ID: Record<string, DrcProvinceAtlasEntry> = Object.fromEntries(
  DRC_PROVINCES_ATLAS.map((p) => [p.id, p])
);

export const TOTAL_ATLAS_PEOPLES_COUNT = DRC_PROVINCES_ATLAS.reduce(
  (acc, p) => acc + p.peoples.length,
  0
);

export const TOTAL_ATLAS_LANGUAGES_COUNT = DRC_PROVINCES_ATLAS.reduce(
  (acc, p) => acc + p.languages.length,
  0
);
