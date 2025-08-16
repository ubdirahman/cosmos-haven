export interface HistoricalPeriod {
  name: string;
  startYear: number;
  endYear: number;
  description: string;
  keyEvents: string[];
  significantFigures: string[];
  culturalAchievements: string[];
  region: string[];
}

export interface HistoricalFigure {
  name: string;
  title: string;
  birthYear?: number;
  deathYear?: number;
  period: string;
  role: string;
  achievements: string[];
  biography: string;
  region: string;
  significance: string;
}

export interface SomaliRegion {
  name: string;
  currentCountry: string;
  capital: string;
  flag: string;
  population: string;
  area: string;
  languages: string[];
  currency: string;
  history: string;
  majorCities: string[];
}

export interface HistoricalEvent {
  name: string;
  date: string;
  year: number;
  location: string;
  participants: string[];
  description: string;
  outcome: string;
  significance: string;
  type: 'battle' | 'treaty' | 'establishment' | 'independence' | 'revolution';
}

export const historicalPeriods: HistoricalPeriod[] = [
  {
    name: "Boqortooyooyinkii Hore",
    startYear: 900,
    endYear: 1500,
    description: "Xilligii boqortooyooyinka iyo dawladihii hore ee Soomaalida",
    keyEvents: [
      "Dhismaha Boqortooyada Ajuuraan (1200s)",
      "Guul Imaam Axmed Gurey ku gaadhay Itoobiya (1529-1543)",
      "Dawladda Ifat iyo Adal (1285-1577)",
      "Ganacsiga Badda Cas iyo Khaliijka Carbeed"
    ],
    significantFigures: [
      "Suldaan Aw Barkhadle",
      "Imaam Axmed Ibrahim (Axmed Gurey)",
      "Suldaan Sa'ad ad-Din",
      "Sheikh Yusuf Al-Kawneyn"
    ],
    culturalAchievements: [
      "Dhismaha mosques waaweyn",
      "Horumarka qoraalka Carabiga",
      "Ganacsiga caalamiga ah",
      "Dhaqanka iyo suugaanta"
    ],
    region: ["Koonfur iyo Dhexe Soomaaliya", "Soomaali Galbeed", "Djibouti"]
  },
  {
    name: "Xilligii Gumeysi",
    startYear: 1800,
    endYear: 1960,
    description: "Xilligii gumeysiga Yurub oo ay qayb ka ahaayeen Ingiriiska, Talyaaniga, iyo Faransiiska",
    keyEvents: [
      "Gumeysiga Ingiriiska Somaliland (1884)",
      "Gumeysiga Talyaaniga Koonfur Soomaaliya (1889)",
      "Dagaalka Dervishta (1899-1920)",
      "Heshiiska qeybinta Soomaaliya (1897)",
      "Dagaalka Labaad ee Adduunka (1940-1941)"
    ],
    significantFigures: [
      "Sayid Maxamed Cabdille Xasan",
      "Suldaan Yuusuf Cali Kenadid",
      "Maxamed Cabdille Omar Samatar",
      "Faaduma Koluun Hagi-Dhurwaa"
    ],
    culturalAchievements: [
      "Horumarka waxbarashada",
      "Dhismaha magaalooyinka",
      "Bilaabista qoraalka af-Soomaaliga",
      "Dhaqdhaqaaqyada xornimada"
    ],
    region: ["Dhammaan gobolada Soomaalida"]
  },
  {
    name: "Xornimada iyo Dawladnimada",
    startYear: 1960,
    endYear: 2024,
    description: "Xilligii xornimada, dawladnimada, iyo dhaqdhaqaaqyada casriga ah",
    keyEvents: [
      "Xornimada Soomaaliya (1960)",
      "Kacaankii Maxamed Siyaad Barre (1969)",
      "Dagaalkii Ogaadeen (1977-1978)",
      "Burburkii dawladda dhexe (1991)",
      "Dhismaha dawladda federaalka (2012)"
    ],
    significantFigures: [
      "Aadan Cabdulle Cismaan",
      "Cabdirashiid Cali Sharma'arke",
      "Maxamed Siyaad Barre",
      "Xasan Sheikh Maxamoud",
      "Maxamed Cabdullaahi Farmaajo"
    ],
    culturalAchievements: [
      "Qoraalka rasmiga ah ee af-Soomaaliga",
      "Horumarka suugaanta casriga ah",
      "Dhismaha jaamacadaha",
      "Teknoolojiyada casriga ah"
    ],
    region: ["Soomaaliya", "Somaliland"]
  }
];

export const historicalFigures: HistoricalFigure[] = [
  {
    name: "Sayid Maxamed Cabdille Xasan",
    title: "Halyeeyga Qaranka",
    birthYear: 1856,
    deathYear: 1920,
    period: "1856-1920",
    role: "Hoggaamiyaha Dagaalka Dervishta",
    achievements: [
      "Hoggaaminay dagaalka ka dhanka ah gumeysiga",
      "Dhisay dawladda Dervishta",
      "Tiriyay gabayo badan oo wadaniyeed",
      "Aasaasay ciidamo adag oo hubeysan"
    ],
    biography: "Sayidka waxa uu ku dhashay Sool 1856, waxa uuna ahaa hoggaamiye, gabayaa, iyo islaam-yaqaan. Wuxuu 21 sano oo joogto ah la dagaalamay gumeysayaasha Ingiriiska, Talyaaniga, iyo Itoobiya. Gabayaadkiisu weli waa la akhristaa maanta.",
    region: "Dhulbahante - Sool",
    significance: "Waa halyeeyga ugu caansanaa qaranka Soomaaliyeed, oo muujiyay in gumeysiga la adkaan karo."
  },
  {
    name: "Imaam Axmed Ibrahim al-Ghaazi",
    title: "Axmed Gurey",
    birthYear: 1506,
    deathYear: 1543,
    period: "1506-1543",
    role: "Hoggaamiyaha Sultanadda Adal",
    achievements: [
      "Goostay qayb weyn oo Itoobiya ah",
      "Dhisay ciidan adag oo hubka casriga ahaa isticmaalay",
      "Fidiyay diinta Islaamka gobolada cusub",
      "Aasaasay dawlado cusub"
    ],
    biography: "Axmed Gurey waxa uu ahaa nin aad u geesi ah oo hoggaaminayay Sultanadda Adal. Wuxuu ku guuleystay inuu qabsado qayb weyn oo Itoobiya ah, wuxuuna ka dhigay mid Islamic ah.",
    region: "Soomaali Galbeed iyo Koonfur",
    significance: "Waa mid ka mid ah hoggaamiyaayaasha ugu geessan taariikhda Geeska Afrika."
  },
  {
    name: "Boqorad Carawelo",
    title: "Boqoradda Soomaaliyeed",
    period: "Qarnigii 15aad",
    role: "Taliye iyo Hoggaamiye Haween",
    achievements: [
      "Maamulkii haweenka ee keliya ee taariikhda",
      "Aasaastay nidaam cadaalad ah",
      "Horumartay dhaqanka iyo tacliinta",
      "Dhisay magaalo-madax cusub"
    ],
    biography: "Carawelo waxay ahayd boqorad haween ah oo ku noolayd qarnigii 15aad. Sheekadeedu waa mid aad u caan ah oo ku saabsan sida ay hoggaamin jirtay qowmigeeda.",
    region: "Koonfur Soomaaliya",
    significance: "Waxay muujinaysaa door muhiim ah oo haweenku ka ciyaareen hoggaanka taariikhiga."
  },
  {
    name: "Cismaan Diigsi",
    title: "Suldaan Cismaan Maxamoud",
    birthYear: 1735,
    deathYear: 1798,
    period: "1735-1798",
    role: "Suldaanka Majeerteen",
    achievements: [
      "Dhisay Sultanadda Majeerteen",
      "Aasaasay ganacsi badeed ballaadhan",
      "Dhaqan-geliyay xeerarka qoraalka ah",
      "Horumarin badan ku sameeyay dhulkiisa"
    ],
    biography: "Suldaan Cismaan waxa uu ahaa aasaasahii Sultanadda Majeerteen. Waxa uu caan ku ahaa caqliga, horumarka, iyo maamulka wanaagsan.",
    region: "Puntland - Majeerteen",
    significance: "Wuxuu dhisay mid ka mid ah sultanadihii ugu horreeya ee casriga ah."
  },
  {
    name: "Aadan Cabdulle Cismaan",
    title: "Madaxweynihii Kowaad",
    birthYear: 1908,
    deathYear: 1982,
    period: "1908-1982",
    role: "Madaxweynaha Kowaad ee Soomaaliya",
    achievements: [
      "Hoggaaminay xornimada Soomaaliya",
      "Midayn labada Soomaaliyood",
      "Dhaqan-geliyay dastuurka kowaad",
      "Dhisay hay'adaha dowladeed"
    ],
    biography: "Aadan Cabdulle Cismaan waxa uu ahaa madaxda siyaasadeed ee ugu muhiimsan xilligii xornimada. Wuxuu door weyn ka ciyaaray midowga Soomaaliya.",
    region: "Hawiye - Hiiraan",
    significance: "Waa aabbaha qaranka Soomaaliyeed ee casriga ah."
  }
];

export const somaliaRegions: SomaliRegion[] = [
  {
    name: "Jamhuuriyadda Soomaaliya",
    currentCountry: "Soomaaliya",
    capital: "Muqdisho",
    flag: "🇸🇴",
    population: "17 milyan",
    area: "637,657 km²",
    languages: ["Af-Soomaali", "Carabi"],
    currency: "Shilin Soomaali",
    history: "Xornimada 1960, midowga Somaliland iyo Soomaaliya Talyaaniga. Burburkii dawladda 1991, dib-u-dhiska 2012.",
    majorCities: ["Muqdisho", "Kismaayo", "Baydhabo", "Gaalkacyo", "Beledweyne"]
  },
  {
    name: "Somaliland",
    currentCountry: "Somaliland (Go'doonsiinaya)",
    capital: "Hargeysa",
    flag: "🏴",
    population: "4 milyan",
    area: "176,120 km²",
    languages: ["Af-Soomaali", "Carabi", "Ingiriisi"],
    currency: "Shilin Somaliland",
    history: "Gumeysiga Ingiriiska 1884-1960, midowga Soomaaliya 1960-1991, go'doonsiinyana 1991.",
    majorCities: ["Hargeysa", "Berbera", "Burco", "Borama", "Ceerigaabo"]
  },
  {
    name: "Soomaali Galbeed (Ogaadeen)",
    currentCountry: "Itoobiya",
    capital: "Jigjiga",
    flag: "🇪🇹",
    population: "8 milyan",
    area: "279,252 km²",
    languages: ["Af-Soomaali", "Amharic", "Carabi"],
    currency: "Birr Itoobiya",
    history: "Qeybinta 1897, la wareegida Itoobiya, dagaalkii Ogaadeen 1977-78, gobolka 5aad ee Itoobiya.",
    majorCities: ["Jigjiga", "Godey", "Qabridahar", "Wardheer", "Dhagahbuur"]
  },
  {
    name: "NFD - Waqooyiga Bariga Kenya",
    currentCountry: "Kenya",
    capital: "Gaariisa",
    flag: "🇰🇪",
    population: "2.5 milyan",
    area: "126,902 km²",
    languages: ["Af-Soomaali", "Ingiriisi", "Kiswahili"],
    currency: "Shilin Kenya",
    history: "Qeybinta Soomaalida 1963, codashada is-beddelka 1962, xasilinta xoogga ah, madaxbanaanidoobista.",
    majorCities: ["Gaariisa", "Mandhera", "Wajeer", "Iisiyoolo", "Libaay"]
  },
  {
    name: "Jamhuuriyadda Djibouti",
    currentCountry: "Djibouti",
    capital: "Jabuuti",
    flag: "🇩🇯",
    population: "1 milyan",
    area: "23,200 km²",
    languages: ["Af-Soomaali", "Carabi", "Faransiis"],
    currency: "Franc Djibouti",
    history: "Gumeysiga Faransiiska 1884, magacyo kala duwan, xornimada 1977, dawlad xasiloon.",
    majorCities: ["Jabuuti", "Cali Sabiix", "Dikiil", "Tadjourah", "Obock"]
  }
];

export const historicalEvents: HistoricalEvent[] = [
  {
    name: "Dagaalka Dervishta",
    date: "1899-1920",
    year: 1899,
    location: "Koonfur iyo Dhexe Soomaaliya",
    participants: ["Dervishta", "Ingiriiska", "Talyaaniga", "Itoobiya"],
    description: "Dagaal 21 sano socday oo Sayidku ku hoggaaminayay oo ka dhanka ahaa gumeysiga",
    outcome: "Gumeysayaashu way adkaadeen, laakiin waxay u horseeday miyir-toosinta dadka",
    significance: "Muujinay in gumeysiga la adkaan karo, dhalisay wadaniyad cusub",
    type: "revolution"
  },
  {
    name: "Xornimada Soomaaliya",
    date: "1 Luulyo 1960",
    year: 1960,
    location: "Muqdisho",
    participants: ["Somaliland", "Soomaaliya Talyaaniga"],
    description: "Midowga labada Soomaaliyood iyo helitaanka xornimada",
    outcome: "Dhismaha Jamhuuriyadda Soomaaliya",
    significance: "Bilawgii qarannimada Soomaaliyeed ee casriga ah",
    type: "independence"
  },
  {
    name: "Dagaalkii Ogaadeen",
    date: "1977-1978",
    year: 1977,
    location: "Soomaali Galbeed",
    participants: ["Soomaaliya", "Itoobiya", "USSR", "Cuba"],
    description: "Dagaal dhexmaryooga Afrika ugu weynaa ee Qarni 20aad",
    outcome: "Guul Itoobiya, khasaare weyn Soomaaliya",
    significance: "Beddelay geopolitics-ka Geeska Afrika",
    type: "battle"
  },
  {
    name: "Go'doonsiinanta Somaliland",
    date: "18 May 1991",
    year: 1991,
    location: "Burco",
    participants: ["SNM", "Odayaasha dhaqanka", "Shacabka"],
    description: "Go'aankii go'doonsiinanta Somaliland ka dib burburkii dawladda dhexe",
    outcome: "Dhismaha dawladda Somaliland",
    significance: "Dib-u-dhiska nabad iyo dowladnimo",
    type: "independence"
  }
];

export default {
  historicalPeriods,
  historicalFigures,
  somaliaRegions,
  historicalEvents
};
