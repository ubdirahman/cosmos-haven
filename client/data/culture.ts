export interface PoetryType {
  name: string;
  description: string;
  characteristics: string[];
  famousExamples: string[];
  icon: string;
}

export interface Poet {
  name: string;
  period: string;
  birthYear?: number;
  deathYear?: number;
  region: string;
  specialties: string[];
  famousWorks: string[];
  biography: string;
}

export interface CulturalPractice {
  name: string;
  category: 'ceremony' | 'food' | 'music' | 'games' | 'clothing' | 'art';
  description: string;
  significance: string;
  procedures?: string[];
  regions: string[];
  seasonality?: string;
}

export interface TraditionalStory {
  title: string;
  type: 'folktale' | 'legend' | 'myth' | 'historical';
  summary: string;
  moralLesson: string;
  characters: string[];
  region: string;
}

export const poetryTypes: PoetryType[] = [
  {
    name: "Gabay",
    description: "Gabaygu waa nooca ugu dheer ee suugaanta Soomaaliyeed",
    characteristics: [
      "Waxa ka kooban yahay 20-100 xariir ama ka badan",
      "Wuxuu leeyahay qafiyad hal xaraf ah",
      "Wuxuu ka hadlaa mawduucyo waaweyn",
      "Waa nooca ugu murugsan ee suugaanta"
    ],
    famousExamples: [
      "Gabayga 'Ragow kimiiko nabad qaata' - Sayidka",
      "Gabayga 'Oodweyne' - Salaan Carrabey",
      "Gabayga 'Soomaali ma gumbo' - Hadrawi"
    ],
    icon: "📜"
  },
  {
    name: "Buraanbur",
    description: "Buraanburku waa suugaanta haweenka Soomaaliyeed",
    characteristics: [
      "Waxay ku heestaan haweenka keliya",
      "Wuxuu ka kooban yahay 4-8 xariir",
      "Wuxuu leeyahay laxan iyo codsi",
      "Badanaa wuxuu ka hadlaa jacayl iyo nolol"
    ],
    famousExamples: [
      "Buraanbur Haawo Tako",
      "Buraanbur Ebla Ahmad",
      "Buraanbur Maryam Mursal"
    ],
    icon: "👩"
  },
  {
    name: "Geeraar",
    description: "Geeraarku waa gabayga dagaalka iyo geesinnimada",
    characteristics: [
      "Wuxuu dhiirigelin jiray ragga dagaalka",
      "Waxa ku jira cod adag iyo hawl-qabad",
      "Wuxuu soo bandhigaa geesinnimo iyo sharaf",
      "Waa gabay degdeg ah oo heesta loo qado"
    ],
    famousExamples: [
      "Geeraar 'Dagaalka Dervishta'",
      "Geeraar 'Geesiyaasha Ogo'",
      "Geeraar 'Xasuuqa Laanqayr'"
    ],
    icon: "⚔️"
  },
  {
    name: "Masafo",
    description: "Masafadu waa gabay kooban oo raaxo leh",
    characteristics: [
      "Wuxuu ka kooban yahay 2-4 xariir",
      "Waa gabay hawl yar oo si fudud loo dhageysto",
      "Wuxuu leeyahay macne qoto dheer",
      "Badanaa wuxuu ka hadlaa jacayl ama masayr"
    ],
    famousExamples: [
      "Masafo 'Caashaqi waalan'",
      "Masafo 'Duco haween'",
      "Masafo 'Noolasha'"
    ],
    icon: "🎵"
  }
];

export const famousPoets: Poet[] = [
  {
    name: "Sayid Maxamed Cabdille Xasan",
    period: "1856-1920",
    birthYear: 1856,
    deathYear: 1920,
    region: "Dhulbahante - Soomaali Galbeed",
    specialties: ["Gabay siyaasadeed", "Gabay diineed", "Hoggaaminno"],
    famousWorks: [
      "Ragow kimiiko nabad qaata",
      "Qorrax baa dharaartay dhulkii",
      "Isir kasta oo walba waxaa kugu jira"
    ],
    biography: "Sayidka waxa uu ahaa hoggaamiye, gabayaa, iyo islaam-yaqaan. Wuxuu hoggaaminayay dhaqdhaqaaqa Dervishta ee ka dhanka ahaa gumeysiga. Gabayaadkiisu waxay ahaayeen hub dagaal oo maanka ah."
  },
  {
    name: "Raage Ugaas Warfaa",
    period: "1928-1991",
    birthYear: 1928,
    deathYear: 1991,
    region: "Ogaadeen - Soomaali Galbeed",
    specialties: ["Gabay dhaqameed", "Suugaan casri ah", "Taariikh"],
    famousWorks: [
      "Hurgumo",
      "Gabaygii 'Soomaaliya'",
      "Qaranki baa la dilay"
    ],
    biography: "Raage waxa uu ahaa mid ka mid ah gabayaayaasha ugu caansan qarnigii 20aad. Gabayaadkiisu waxay ka hadleen wadaninimo, dhaqan, iyo taariikh."
  },
  {
    name: "Cabdillaahi Suldaan Maxamed 'Timacade'",
    period: "1920-1973",
    birthYear: 1920,
    deathYear: 1973,
    region: "Majeerteen - Puntland",
    specialties: ["Maanso casri ah", "Suugaan", "Hees"],
    famousWorks: [
      "Jacaylkii Halgankii",
      "Dalmar",
      "Garbaduubka"
    ],
    biography: "Timacade waxa uu ahaa hogaamiyaha dhaqdhaqaaqa suugaanta casriga ah. Wuxuu dhisay hab cusub oo maanso ah oo loo yaqaan 'Maanso casri ah'."
  },
  {
    name: "Maxamed Ibraahim Warsame 'Hadrawi'",
    period: "1943-2022",
    birthYear: 1943,
    deathYear: 2022,
    region: "Buurmadow - Somaliland",
    specialties: ["Gabay casri ah", "Maanso", "Masrah"],
    famousWorks: [
      "Soomaali ma gumbo",
      "Jacayl iyo fanaan",
      "Danab"
    ],
    biography: "Hadrawi waxa uu ahaa abihii suugaanta casriga ah ee Soomaalida. Wuxuu ahaa gabayaa, qoraa, iyo masraxiyaha ugu caansanaa."
  }
];

export const culturalPractices: CulturalPractice[] = [
  {
    name: "Aroosad Soomaaliyeed",
    category: "ceremony",
    description: "Aroosku waa munaasabad dhaqameed oo aad u muhiim ah oo lagu qabto guurka",
    significance: "Wuxuu mujinayaa midnimada qabiilka, dhaqanka, iyo bulshada",
    procedures: [
      "Meher - Marka aabbaha arooska ka wada hadlaan",
      "Aroosaad - Maalinta arooska rasmiga ah",
      "Soo dhawayn - Dabaal degga aroosada",
      "Casho aroosaad - Casho weyn oo dadka reer-guurka ah",
      "Haween-aroosaad - Xafladda haweenka"
    ],
    regions: ["Dhammaan gobalada Soomaalida"],
    seasonality: "Dhammaan xilliyadda sannadka"
  },
  {
    name: "Dhaanto",
    category: "music",
    description: "Dhaantu waa nooc ka mid ah heesaha iyo cayaarta dhaqameed ee Soomaalida",
    significance: "Waxay muujisaa dhaqanka iyo hidaha Soomaaliyeed",
    procedures: [
      "Heesaha dhaqameed",
      "Cayaaraha jidh-dhaqdhaqaaqa",
      "Tubaha iyo noocyada kala duwan",
      "Qoriga heesaha (daf, sharar)"
    ],
    regions: ["Waqooyi Galbeed", "Koonfur Galbeed", "Dhexe"],
    seasonality: "Xilliga roobka iyo dabaal degyo"
  },
  {
    name: "Cuntada Dhaqameed",
    category: "food",
    description: "Cuntada Soomaaliyeed waa mid qani ah oo leh dhadhamo kala duwan",
    significance: "Waxay muujisaa dhaqanka, bulsho-noloshada, iyo deegaanka",
    procedures: [
      "Bariis iyo hilib - Cunta caadiga ah",
      "Anjero - Rootiga subaxda",
      "Soor - Cunto caadiga ah ee fiidka",
      "Cambuulo - Digir la kariyay",
      "Caano geel - Cab dhaqameed"
    ],
    regions: ["Dhammaan gobalada Soomaalida"],
    seasonality: "Dhammaan sanadka"
  },
  {
    name: "Shirib (Chess Soomaali)",
    category: "games",
    description: "Shirib waa ciyaar maskaxeed oo ay dadka waayeelu ciyaaran jireen",
    significance: "Wuxuu koriyaa maskaxda iyo talo-bixinta",
    procedures: [
      "Loox shirib ah oo 8x8",
      "Qaybo kala duwan (Boqor, Boqorad, Askari)",
      "Xeerarka ciyaarta",
      "Habka guusha"
    ],
    regions: ["Magaalooyinka waaweyn", "Xaafadaha tuulada"],
    seasonality: "Xilliga qabowga iyo habeenka"
  }
];

export const traditionalStories: TraditionalStory[] = [
  {
    title: "Wiil Waal iyo Shabeellaha",
    type: "folktale",
    summary: "Sheeko ku saabsan wiil yar oo lala kulmo shabeellaha weyn ee webiga",
    moralLesson: "Aqoonta iyo xigmadda way ka adkaadaan xoogga",
    characters: ["Wiil Waal", "Shabeellaha", "Dadka tuulada"],
    region: "Dhammaan gobalada Soomaalida"
  },
  {
    title: "Dhegdheer",
    type: "legend",
    summary: "Sheeko ku saabsan naag xun oo dhego dhaadheer leh oo carruurta cuna",
    moralLesson: "Wanaagu xumaanta ayuu ka adkaa, inta badan ayuu ka guulaysaa",
    characters: ["Dhegdheer", "Carruurta", "Geesiyaasha"],
    region: "Dhammaan gobalada Soomaalida"
  },
  {
    title: "Hirsi iyo Halyeeyga",
    type: "historical",
    summary: "Sheeko ku saabsan nin geesi ah oo dadkiisa ka difaacay cadaawayaasha",
    moralLesson: "Geesinnimada iyo daacadnimada ayaa dadka badbaadiya",
    characters: ["Hirsi", "Cadaawayaasha", "Dadka deegaanka"],
    region: "Gobalka Hiiraan"
  }
];

export default {
  poetryTypes,
  famousPoets,
  culturalPractices,
  traditionalStories
};
