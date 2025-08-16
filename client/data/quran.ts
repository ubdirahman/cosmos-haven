export interface Surah {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  verses: number;
  revelation: 'Meccan' | 'Medinan';
  meaning: string;
  audioUrl?: string;
  verses_data?: Verse[];
}

export interface Verse {
  number: number;
  arabic: string;
  somali: string;
  transliteration: string;
}

export const quranSurahs: Surah[] = [
  {
    number: 1,
    name: "Al-Faatiha",
    arabicName: "الفاتحة",
    englishName: "The Opening",
    verses: 7,
    revelation: "Meccan",
    meaning: "Furista",
    audioUrl: "/audio/quran/001.mp3",
    verses_data: [
      {
        number: 1,
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        somali: "Magaca Allaaha Raaxmaan Oo Naxariis Leh ayaan ku billaabayaa",
        transliteration: "Bismillahir-Rahmanir-Raheem"
      },
      {
        number: 2,
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        somali: "Mahad iyo ammaan waxaa iska leh Allaaha Rabbiga Caalamka",
        transliteration: "Alhamdu lillahi rabbil-alameen"
      },
      {
        number: 3,
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
        somali: "Raaxmaanka Naxariista Leh",
        transliteration: "Ar-Rahmanir-Raheem"
      },
      {
        number: 4,
        arabic: "مَالِكِ يَوْمِ الدِّينِ",
        somali: "Milkiile Maalinta Xisaabta",
        transliteration: "Maliki yawmid-deen"
      },
      {
        number: 5,
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        somali: "Adiga keliya ayaan caabudnaa oo Adiga keliya ayaan caawimaad ka weyddiisannaa",
        transliteration: "Iyyaka na'budu wa iyyaka nasta'een"
      },
      {
        number: 6,
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        somali: "Nagu jihee jidka toosan",
        transliteration: "Ihdinassiratal-mustaqeem"
      },
      {
        number: 7,
        arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        somali: "Jidka kuwa aad nicmo siisay, ee aan ahayn kuwa aad cadho siisay iyo kuwa qaldan toona",
        transliteration: "Siratal-lazeena an'amta alayhim ghayril-maghdoobi alayhim wa lad-daaleen"
      }
    ]
  },
  {
    number: 2,
    name: "Al-Baqara",
    arabicName: "البقرة",
    englishName: "The Cow",
    verses: 286,
    revelation: "Medinan",
    meaning: "Sacada",
    audioUrl: "https://server8.mp3quran.net/afs/002.mp3",
    verses_data: [
      {
        number: 1,
        arabic: "الم",
        somali: "Alif, Laam, Miim",
        transliteration: "Alif Lam Meem"
      },
      {
        number: 2,
        arabic: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ",
        somali: "Kani waa Kitaabka aan shaki lahayn, waa hoggaamiye kuwa Allaaha ka cabsada",
        transliteration: "Dhalika al-kitabu la rayba feeh; hudan lil-muttaqeen"
      },
      {
        number: 3,
        arabic: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ",
        somali: "Kuwa rumeysta waxyaalaha aan la arkin, salaadda dhaqma, waxa aannu siinay baahinta",
        transliteration: "Allatheena yu'minoona bil-ghaybi wa yuqeemoona as-salata wa mimma razaqnahum yunfiqoon"
      },
      {
        number: 4,
        arabic: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ",
        somali: "Kuwa rumeysta waxa kugu la soo dejiyay iyo waxa hore loo dejiyay, Aakhiradiina way hubyaan",
        transliteration: "Wallatheena yu'minoona bima unzila ilayka wa ma unzila min qablika wa bil-akhirati hum yooqinoon"
      },
      {
        number: 5,
        arabic: "أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ",
        somali: "Kuwaas waxay ku jiraan hoggaamiye Rabbigooda ka timid, kuwaasna waa kuwa guulaysta",
        transliteration: "Ula'ika ala hudan min rabbihim; wa ula'ika humu al-muflihoon"
      }
    ]
  },
  {
    number: 3,
    name: "Aali Cimraan",
    arabicName: "آل عمران",
    englishName: "Family of Imran",
    verses: 200,
    revelation: "Medinan",
    meaning: "Qoyska Cimraan",
    audioUrl: "/audio/quran/003.mp3"
  },
  {
    number: 4,
    name: "An-Nisaa",
    arabicName: "النساء",
    englishName: "The Women",
    verses: 176,
    revelation: "Medinan",
    meaning: "Haweenka",
    audioUrl: "/audio/quran/004.mp3"
  },
  {
    number: 5,
    name: "Al-Maaida",
    arabicName: "المائدة",
    englishName: "The Table Spread",
    verses: 120,
    revelation: "Medinan",
    meaning: "Miiska",
    audioUrl: "/audio/quran/005.mp3"
  },
  {
    number: 6,
    name: "Al-An'aam",
    arabicName: "الأنعام",
    englishName: "The Cattle",
    verses: 165,
    revelation: "Meccan",
    meaning: "Xoolaha",
    audioUrl: "/audio/quran/006.mp3"
  },
  {
    number: 7,
    name: "Al-A'raaf",
    arabicName: "الأعراف",
    englishName: "The Heights",
    verses: 206,
    revelation: "Meccan",
    meaning: "Meelaha Sare",
    audioUrl: "/audio/quran/007.mp3"
  },
  {
    number: 8,
    name: "Al-Anfaal",
    arabicName: "الأنفال",
    englishName: "The Spoils of War",
    verses: 75,
    revelation: "Medinan",
    meaning: "Boolis",
    audioUrl: "/audio/quran/008.mp3"
  },
  {
    number: 9,
    name: "At-Tawba",
    arabicName: "التوبة",
    englishName: "The Repentance",
    verses: 129,
    revelation: "Medinan",
    meaning: "Tawba",
    audioUrl: "/audio/quran/009.mp3"
  },
  {
    number: 10,
    name: "Yuunus",
    arabicName: "يونس",
    englishName: "Jonah",
    verses: 109,
    revelation: "Meccan",
    meaning: "Yuunus",
    audioUrl: "/audio/quran/010.mp3"
  },
  {
    number: 11,
    name: "Huud",
    arabicName: "هود",
    englishName: "Hud",
    verses: 123,
    revelation: "Meccan",
    meaning: "Huud",
    audioUrl: "/audio/quran/011.mp3"
  },
  {
    number: 12,
    name: "Yuusuf",
    arabicName: "يوسف",
    englishName: "Joseph",
    verses: 111,
    revelation: "Meccan",
    meaning: "Yuusuf",
    audioUrl: "/audio/quran/012.mp3"
  },
  {
    number: 13,
    name: "Ar-Ra'd",
    arabicName: "الرعد",
    englishName: "The Thunder",
    verses: 43,
    revelation: "Medinan",
    meaning: "Onkodka",
    audioUrl: "/audio/quran/013.mp3"
  },
  {
    number: 14,
    name: "Ibraahiim",
    arabicName: "إبراهيم",
    englishName: "Abraham",
    verses: 52,
    revelation: "Meccan",
    meaning: "Ibraahiim",
    audioUrl: "/audio/quran/014.mp3"
  },
  {
    number: 15,
    name: "Al-Hijr",
    arabicName: "الحجر",
    englishName: "The Rocky Tract",
    verses: 99,
    revelation: "Meccan",
    meaning: "Dhagaxa",
    audioUrl: "/audio/quran/015.mp3"
  },
  {
    number: 16,
    name: "An-Nahl",
    arabicName: "النحل",
    englishName: "The Bee",
    verses: 128,
    revelation: "Meccan",
    meaning: "Shinida",
    audioUrl: "/audio/quran/016.mp3"
  },
  {
    number: 17,
    name: "Al-Israa",
    arabicName: "الإسراء",
    englishName: "The Night Journey",
    verses: 111,
    revelation: "Meccan",
    meaning: "Safarka Habeenka",
    audioUrl: "/audio/quran/017.mp3"
  },
  {
    number: 18,
    name: "Al-Kahf",
    arabicName: "الكهف",
    englishName: "The Cave",
    verses: 110,
    revelation: "Meccan",
    meaning: "Godka",
    audioUrl: "/audio/quran/018.mp3"
  },
  {
    number: 19,
    name: "Maryam",
    arabicName: "مريم",
    englishName: "Mary",
    verses: 98,
    revelation: "Meccan",
    meaning: "Maryam",
    audioUrl: "/audio/quran/019.mp3"
  },
  {
    number: 20,
    name: "Taa-Haa",
    arabicName: "طه",
    englishName: "Ta-Ha",
    verses: 135,
    revelation: "Meccan",
    meaning: "Taa-Haa",
    audioUrl: "/audio/quran/020.mp3"
  },
  {
    number: 21,
    name: "Al-Anbiyaa",
    arabicName: "الأنبياء",
    englishName: "The Prophets",
    verses: 112,
    revelation: "Meccan",
    meaning: "Nabiyada",
    audioUrl: "/audio/quran/021.mp3"
  },
  {
    number: 22,
    name: "Al-Hajj",
    arabicName: "الحج",
    englishName: "The Pilgrimage",
    verses: 78,
    revelation: "Medinan",
    meaning: "Xajka",
    audioUrl: "/audio/quran/022.mp3"
  },
  {
    number: 23,
    name: "Al-Mu'minuun",
    arabicName: "المؤمنون",
    englishName: "The Believers",
    verses: 118,
    revelation: "Meccan",
    meaning: "Mu'miniinta",
    audioUrl: "/audio/quran/023.mp3"
  },
  {
    number: 24,
    name: "An-Nuur",
    arabicName: "النور",
    englishName: "The Light",
    verses: 64,
    revelation: "Medinan",
    meaning: "Iftiinka",
    audioUrl: "/audio/quran/024.mp3"
  },
  {
    number: 25,
    name: "Al-Furqaan",
    arabicName: "الفرقان",
    englishName: "The Criterion",
    verses: 77,
    revelation: "Meccan",
    meaning: "Kala Soocida",
    audioUrl: "/audio/quran/025.mp3"
  },
  {
    number: 26,
    name: "Ash-Shu'araa",
    arabicName: "الشعراء",
    englishName: "The Poets",
    verses: 227,
    revelation: "Meccan",
    meaning: "Gabayaayaasha",
    audioUrl: "/audio/quran/026.mp3"
  },
  {
    number: 27,
    name: "An-Naml",
    arabicName: "النمل",
    englishName: "The Ant",
    verses: 93,
    revelation: "Meccan",
    meaning: "Qudhaanjada",
    audioUrl: "/audio/quran/027.mp3"
  },
  {
    number: 28,
    name: "Al-Qasas",
    arabicName: "القصص",
    englishName: "The Stories",
    verses: 88,
    revelation: "Meccan",
    meaning: "Sheekooyinka",
    audioUrl: "/audio/quran/028.mp3"
  },
  {
    number: 29,
    name: "Al-Ankabuut",
    arabicName: "العنكبوت",
    englishName: "The Spider",
    verses: 69,
    revelation: "Meccan",
    meaning: "Caaro",
    audioUrl: "/audio/quran/029.mp3"
  },
  {
    number: 30,
    name: "Ar-Ruum",
    arabicName: "الروم",
    englishName: "The Romans",
    verses: 60,
    revelation: "Meccan",
    meaning: "Roomaanka",
    audioUrl: "/audio/quran/030.mp3"
  },
  {
    number: 31,
    name: "Luqmaan",
    arabicName: "لقمان",
    englishName: "Luqman",
    verses: 34,
    revelation: "Meccan",
    meaning: "Luqmaan",
    audioUrl: "/audio/quran/031.mp3"
  },
  {
    number: 32,
    name: "As-Sajda",
    arabicName: "السجدة",
    englishName: "The Prostration",
    verses: 30,
    revelation: "Meccan",
    meaning: "Sujuudda",
    audioUrl: "/audio/quran/032.mp3"
  },
  {
    number: 33,
    name: "Al-Ahzaab",
    arabicName: "الأحزاب",
    englishName: "The Clans",
    verses: 73,
    revelation: "Medinan",
    meaning: "Kooxaha",
    audioUrl: "/audio/quran/033.mp3"
  },
  {
    number: 34,
    name: "Saba",
    arabicName: "سبأ",
    englishName: "Sheba",
    verses: 54,
    revelation: "Meccan",
    meaning: "Saba",
    audioUrl: "/audio/quran/034.mp3"
  },
  {
    number: 35,
    name: "Faatir",
    arabicName: "فا��ر",
    englishName: "Originator",
    verses: 45,
    revelation: "Meccan",
    meaning: "Abuuraha",
    audioUrl: "/audio/quran/035.mp3"
  },
  {
    number: 36,
    name: "Yaasiin",
    arabicName: "يس",
    englishName: "Ya-Seen",
    verses: 83,
    revelation: "Meccan",
    meaning: "Yaasiin",
    audioUrl: "https://server8.mp3quran.net/afs/036.mp3",
    verses_data: [
      {
        number: 1,
        arabic: "يس",
        somali: "Yaasiin",
        transliteration: "Ya-Seen"
      },
      {
        number: 2,
        arabic: "وَالْقُرْآنِ الْحَكِيمِ",
        somali: "Qur'aanka xigmadda leh ayaan ku dhaartay",
        transliteration: "Wal-Qur'ani al-hakeem"
      },
      {
        number: 3,
        arabic: "إِنَّكَ لَمِنَ الْمُرْسَلِينَ",
        somali: "Waxaad tahay mid ka mid ah Rasuullada",
        transliteration: "Innaka lamina al-mursaleen"
      },
      {
        number: 4,
        arabic: "عَلَىٰ صِرَاطٍ مُّسْتَقِيمٍ",
        somali: "Jid toosan baad ku jirtaa",
        transliteration: "Ala siratin mustaqeem"
      },
      {
        number: 5,
        arabic: "تَنزِيلَ الْعَزِيزِ الرَّحِيمِ",
        somali: "Soo dejinta Cadaadiga Naxariista ah",
        transliteration: "Tanzeela al-azeezi ar-raheem"
      }
    ]
  },
  {
    number: 37,
    name: "As-Saaffaat",
    arabicName: "الصافات",
    englishName: "Those who set the Ranks",
    verses: 182,
    revelation: "Meccan",
    meaning: "Kuwa Saf gashan",
    audioUrl: "/audio/quran/037.mp3"
  },
  {
    number: 38,
    name: "Saad",
    arabicName: "ص",
    englishName: "The letter Sad",
    verses: 88,
    revelation: "Meccan",
    meaning: "Saad",
    audioUrl: "/audio/quran/038.mp3"
  },
  {
    number: 39,
    name: "Az-Zumar",
    arabicName: "الزمر",
    englishName: "The Troops",
    verses: 75,
    revelation: "Meccan",
    meaning: "Kooxaha",
    audioUrl: "/audio/quran/039.mp3"
  },
  {
    number: 40,
    name: "Ghaafir",
    arabicName: "غافر",
    englishName: "The Forgiver",
    verses: 85,
    revelation: "Meccan",
    meaning: "Dembidhaafaha",
    audioUrl: "/audio/quran/040.mp3"
  },
  {
    number: 41,
    name: "Fussilat",
    arabicName: "فصلت",
    englishName: "Explained in Detail",
    verses: 54,
    revelation: "Meccan",
    meaning: "La sharraxay",
    audioUrl: "/audio/quran/041.mp3"
  },
  {
    number: 42,
    name: "Ash-Shuuraa",
    arabicName: "الشورى",
    englishName: "The Consultation",
    verses: 53,
    revelation: "Meccan",
    meaning: "Tashiigga",
    audioUrl: "/audio/quran/042.mp3"
  },
  {
    number: 43,
    name: "Az-Zukhruf",
    arabicName: "الزخرف",
    englishName: "The Ornaments of Gold",
    verses: 89,
    revelation: "Meccan",
    meaning: "Quruxinta Dahabka",
    audioUrl: "/audio/quran/043.mp3"
  },
  {
    number: 44,
    name: "Ad-Dukhaan",
    arabicName: "الدخان",
    englishName: "The Smoke",
    verses: 59,
    revelation: "Meccan",
    meaning: "Qiiqa",
    audioUrl: "/audio/quran/044.mp3"
  },
  {
    number: 45,
    name: "Al-Jaathiya",
    arabicName: "الجاثية",
    englishName: "The Crouching",
    verses: 37,
    revelation: "Meccan",
    meaning: "Joogsiga",
    audioUrl: "/audio/quran/045.mp3"
  },
  {
    number: 46,
    name: "Al-Ahqaaf",
    arabicName: "الأحقاف",
    englishName: "The Wind-Curved Sandhills",
    verses: 35,
    revelation: "Meccan",
    meaning: "Ciiddooyinka",
    audioUrl: "/audio/quran/046.mp3"
  },
  {
    number: 47,
    name: "Muhammad",
    arabicName: "محمد",
    englishName: "Muhammad",
    verses: 38,
    revelation: "Medinan",
    meaning: "Muhammad",
    audioUrl: "/audio/quran/047.mp3"
  },
  {
    number: 48,
    name: "Al-Fath",
    arabicName: "الفتح",
    englishName: "The Victory",
    verses: 29,
    revelation: "Medinan",
    meaning: "Guusha",
    audioUrl: "/audio/quran/048.mp3"
  },
  {
    number: 49,
    name: "Al-Hujuraat",
    arabicName: "الحجرات",
    englishName: "The Rooms",
    verses: 18,
    revelation: "Medinan",
    meaning: "Qollada",
    audioUrl: "/audio/quran/049.mp3"
  },
  {
    number: 50,
    name: "Qaaf",
    arabicName: "ق",
    englishName: "The letter Qaf",
    verses: 45,
    revelation: "Meccan",
    meaning: "Qaaf",
    audioUrl: "/audio/quran/050.mp3"
  },
  {
    number: 51,
    name: "Adh-Dhaariyaat",
    arabicName: "الذاريات",
    englishName: "The Winnowing Winds",
    verses: 60,
    revelation: "Meccan",
    meaning: "Kuwa Kaxeeya",
    audioUrl: "/audio/quran/051.mp3"
  },
  {
    number: 52,
    name: "At-Tuur",
    arabicName: "الطور",
    englishName: "The Mount",
    verses: 49,
    revelation: "Meccan",
    meaning: "Buurta",
    audioUrl: "/audio/quran/052.mp3"
  },
  {
    number: 53,
    name: "An-Najm",
    arabicName: "النجم",
    englishName: "The Star",
    verses: 62,
    revelation: "Meccan",
    meaning: "Xiddigta",
    audioUrl: "/audio/quran/053.mp3"
  },
  {
    number: 54,
    name: "Al-Qamar",
    arabicName: "القمر",
    englishName: "The Moon",
    verses: 55,
    revelation: "Meccan",
    meaning: "Dayaxa",
    audioUrl: "/audio/quran/054.mp3"
  },
  {
    number: 55,
    name: "Ar-Rahmaan",
    arabicName: "الرحمن",
    englishName: "The Beneficent",
    verses: 78,
    revelation: "Medinan",
    meaning: "Raaxmaanka",
    audioUrl: "/audio/quran/055.mp3"
  },
  {
    number: 56,
    name: "Al-Waaqi'a",
    arabicName: "الواقعة",
    englishName: "The Inevitable",
    verses: 96,
    revelation: "Meccan",
    meaning: "Dhacda",
    audioUrl: "/audio/quran/056.mp3"
  },
  {
    number: 57,
    name: "Al-Hadiid",
    arabicName: "الحديد",
    englishName: "The Iron",
    verses: 29,
    revelation: "Medinan",
    meaning: "Birta",
    audioUrl: "/audio/quran/057.mp3"
  },
  {
    number: 58,
    name: "Al-Mujaadala",
    arabicName: "المجادلة",
    englishName: "The Pleading Woman",
    verses: 22,
    revelation: "Medinan",
    meaning: "Muranaysa",
    audioUrl: "/audio/quran/058.mp3"
  },
  {
    number: 59,
    name: "Al-Hashr",
    arabicName: "الحشر",
    englishName: "The Exile",
    verses: 24,
    revelation: "Medinan",
    meaning: "Ururinta",
    audioUrl: "/audio/quran/059.mp3"
  },
  {
    number: 60,
    name: "Al-Mumtahana",
    arabicName: "الممتحنة",
    englishName: "She that is to be examined",
    verses: 13,
    revelation: "Medinan",
    meaning: "La imtixaanayo",
    audioUrl: "/audio/quran/060.mp3"
  },
  {
    number: 61,
    name: "As-Saff",
    arabicName: "الصف",
    englishName: "The Ranks",
    verses: 14,
    revelation: "Medinan",
    meaning: "Safka",
    audioUrl: "/audio/quran/061.mp3"
  },
  {
    number: 62,
    name: "Al-Jumu'a",
    arabicName: "الجمعة",
    englishName: "The Congregation",
    verses: 11,
    revelation: "Medinan",
    meaning: "Jimcaha",
    audioUrl: "/audio/quran/062.mp3"
  },
  {
    number: 63,
    name: "Al-Munaafiquun",
    arabicName: "المنافقون",
    englishName: "The Hypocrites",
    verses: 11,
    revelation: "Medinan",
    meaning: "Munaafiqiinta",
    audioUrl: "/audio/quran/063.mp3"
  },
  {
    number: 64,
    name: "At-Taghaabun",
    arabicName: "التغابن",
    englishName: "The Mutual Disillusion",
    verses: 18,
    revelation: "Medinan",
    meaning: "Khiyaanada",
    audioUrl: "/audio/quran/064.mp3"
  },
  {
    number: 65,
    name: "At-Talaq",
    arabicName: "الطلاق",
    englishName: "The Divorce",
    verses: 12,
    revelation: "Medinan",
    meaning: "Furishka",
    audioUrl: "/audio/quran/065.mp3"
  },
  {
    number: 66,
    name: "At-Tahriim",
    arabicName: "التحريم",
    englishName: "The Prohibition",
    verses: 12,
    revelation: "Medinan",
    meaning: "Mamnuucida",
    audioUrl: "/audio/quran/066.mp3"
  },
  {
    number: 67,
    name: "Al-Mulk",
    arabicName: "الملك",
    englishName: "The Sovereignty",
    verses: 30,
    revelation: "Meccan",
    meaning: "Boqortooyada",
    audioUrl: "/audio/quran/067.mp3"
  },
  {
    number: 68,
    name: "Al-Qalam",
    arabicName: "القلم",
    englishName: "The Pen",
    verses: 52,
    revelation: "Meccan",
    meaning: "Qalinka",
    audioUrl: "/audio/quran/068.mp3"
  },
  {
    number: 69,
    name: "Al-Haaqqah",
    arabicName: "الحاقة",
    englishName: "The Reality",
    verses: 52,
    revelation: "Meccan",
    meaning: "Runta",
    audioUrl: "/audio/quran/069.mp3"
  },
  {
    number: 70,
    name: "Al-Ma'aarij",
    arabicName: "المعارج",
    englishName: "The Ascending Stairways",
    verses: 44,
    revelation: "Meccan",
    meaning: "Jaranjarrada",
    audioUrl: "/audio/quran/070.mp3"
  },
  {
    number: 71,
    name: "Nuuh",
    arabicName: "نوح",
    englishName: "Noah",
    verses: 28,
    revelation: "Meccan",
    meaning: "Nuux",
    audioUrl: "/audio/quran/071.mp3"
  },
  {
    number: 72,
    name: "Al-Jinn",
    arabicName: "الجن",
    englishName: "The Jinn",
    verses: 28,
    revelation: "Meccan",
    meaning: "Jinniga",
    audioUrl: "/audio/quran/072.mp3"
  },
  {
    number: 73,
    name: "Al-Muzzammil",
    arabicName: "المزمل",
    englishName: "The Enshrouded One",
    verses: 20,
    revelation: "Meccan",
    meaning: "Guntada Leh",
    audioUrl: "/audio/quran/073.mp3"
  },
  {
    number: 74,
    name: "Al-Muddaththir",
    arabicName: "المدثر",
    englishName: "The Cloaked One",
    verses: 56,
    revelation: "Meccan",
    meaning: "Dedanada Leh",
    audioUrl: "/audio/quran/074.mp3"
  },
  {
    number: 75,
    name: "Al-Qiyaama",
    arabicName: "القيامة",
    englishName: "The Resurrection",
    verses: 40,
    revelation: "Meccan",
    meaning: "Qiyaamada",
    audioUrl: "/audio/quran/075.mp3"
  },
  {
    number: 76,
    name: "Al-Insaan",
    arabicName: "الإنسان",
    englishName: "The Man",
    verses: 31,
    revelation: "Medinan",
    meaning: "Bini'aadamka",
    audioUrl: "/audio/quran/076.mp3"
  },
  {
    number: 77,
    name: "Al-Mursalaat",
    arabicName: "المرسلات",
    englishName: "The Emissaries",
    verses: 50,
    revelation: "Meccan",
    meaning: "Kuwa la diray",
    audioUrl: "/audio/quran/077.mp3"
  },
  {
    number: 78,
    name: "An-Naba",
    arabicName: "النبأ",
    englishName: "The Tidings",
    verses: 40,
    revelation: "Meccan",
    meaning: "Wararka",
    audioUrl: "/audio/quran/078.mp3"
  },
  {
    number: 79,
    name: "An-Naazi'aat",
    arabicName: "النازعات",
    englishName: "Those who drag forth",
    verses: 46,
    revelation: "Meccan",
    meaning: "Kuwa jiida",
    audioUrl: "/audio/quran/079.mp3"
  },
  {
    number: 80,
    name: "Abasa",
    arabicName: "عبس",
    englishName: "He frowned",
    verses: 42,
    revelation: "Meccan",
    meaning: "Wuu qoslay",
    audioUrl: "/audio/quran/080.mp3"
  },
  {
    number: 81,
    name: "At-Takwiir",
    arabicName: "التكوير",
    englishName: "The Overthrowing",
    verses: 29,
    revelation: "Meccan",
    meaning: "Duubista",
    audioUrl: "/audio/quran/081.mp3"
  },
  {
    number: 82,
    name: "Al-Infitaar",
    arabicName: "الانفطار",
    englishName: "The Cleaving",
    verses: 19,
    revelation: "Meccan",
    meaning: "Dillaacida",
    audioUrl: "/audio/quran/082.mp3"
  },
  {
    number: 83,
    name: "Al-Mutaffifiin",
    arabicName: "المطففين",
    englishName: "The Defrauding",
    verses: 36,
    revelation: "Meccan",
    meaning: "Miisaanka khiyaaneeyaa",
    audioUrl: "/audio/quran/083.mp3"
  },
  {
    number: 84,
    name: "Al-Inshiqaaq",
    arabicName: "الانشقاق",
    englishName: "The Sundering",
    verses: 25,
    revelation: "Meccan",
    meaning: "Kala dillaacida",
    audioUrl: "/audio/quran/084.mp3"
  },
  {
    number: 85,
    name: "Al-Buruuj",
    arabicName: "البروج",
    englishName: "The Mansions of the Stars",
    verses: 22,
    revelation: "Meccan",
    meaning: "Burujada",
    audioUrl: "/audio/quran/085.mp3"
  },
  {
    number: 86,
    name: "At-Taariq",
    arabicName: "الطارق",
    englishName: "The Morning Star",
    verses: 17,
    revelation: "Meccan",
    meaning: "Garaaca",
    audioUrl: "/audio/quran/086.mp3"
  },
  {
    number: 87,
    name: "Al-A'laa",
    arabicName: "الأعلى",
    englishName: "The Most High",
    verses: 19,
    revelation: "Meccan",
    meaning: "Ugu Sarreeya",
    audioUrl: "/audio/quran/087.mp3"
  },
  {
    number: 88,
    name: "Al-Ghaashiya",
    arabicName: "الغاشية",
    englishName: "The Overwhelming",
    verses: 26,
    revelation: "Meccan",
    meaning: "Daboolida",
    audioUrl: "/audio/quran/088.mp3"
  },
  {
    number: 89,
    name: "Al-Fajr",
    arabicName: "الفجر",
    englishName: "The Dawn",
    verses: 30,
    revelation: "Meccan",
    meaning: "Waabarka",
    audioUrl: "/audio/quran/089.mp3"
  },
  {
    number: 90,
    name: "Al-Balad",
    arabicName: "البلد",
    englishName: "The City",
    verses: 20,
    revelation: "Meccan",
    meaning: "Magaalada",
    audioUrl: "/audio/quran/090.mp3"
  },
  {
    number: 91,
    name: "Ash-Shams",
    arabicName: "الشمس",
    englishName: "The Sun",
    verses: 15,
    revelation: "Meccan",
    meaning: "Qoraxda",
    audioUrl: "/audio/quran/091.mp3"
  },
  {
    number: 92,
    name: "Al-Layl",
    arabicName: "الليل",
    englishName: "The Night",
    verses: 21,
    revelation: "Meccan",
    meaning: "Habeenka",
    audioUrl: "/audio/quran/092.mp3"
  },
  {
    number: 93,
    name: "Ad-Duhaa",
    arabicName: "الضحى",
    englishName: "The Morning Hours",
    verses: 11,
    revelation: "Meccan",
    meaning: "Duhurka",
    audioUrl: "/audio/quran/093.mp3"
  },
  {
    number: 94,
    name: "Ash-Sharh",
    arabicName: "الشرح",
    englishName: "The Relief",
    verses: 8,
    revelation: "Meccan",
    meaning: "Balaadhinta",
    audioUrl: "/audio/quran/094.mp3"
  },
  {
    number: 95,
    name: "At-Tiin",
    arabicName: "التين",
    englishName: "The Fig",
    verses: 8,
    revelation: "Meccan",
    meaning: "Berdaha",
    audioUrl: "/audio/quran/095.mp3"
  },
  {
    number: 96,
    name: "Al-Alaq",
    arabicName: "العلق",
    englishName: "The Clot",
    verses: 19,
    revelation: "Meccan",
    meaning: "Dhiigga Urura",
    audioUrl: "/audio/quran/096.mp3"
  },
  {
    number: 97,
    name: "Al-Qadr",
    arabicName: "القدر",
    englishName: "The Power",
    verses: 5,
    revelation: "Meccan",
    meaning: "Qaddarku",
    audioUrl: "/audio/quran/097.mp3"
  },
  {
    number: 98,
    name: "Al-Bayyina",
    arabicName: "البينة",
    englishName: "The Clear Proof",
    verses: 8,
    revelation: "Medinan",
    meaning: "Caddaynta",
    audioUrl: "/audio/quran/098.mp3"
  },
  {
    number: 99,
    name: "Az-Zalzala",
    arabicName: "الزلزلة",
    englishName: "The Earthquake",
    verses: 8,
    revelation: "Medinan",
    meaning: "Dhulgariirka",
    audioUrl: "/audio/quran/099.mp3"
  },
  {
    number: 100,
    name: "Al-Aadiyaat",
    arabicName: "العاديات",
    englishName: "The Courser",
    verses: 11,
    revelation: "Meccan",
    meaning: "Kuwa ordaya",
    audioUrl: "/audio/quran/100.mp3"
  },
  {
    number: 101,
    name: "Al-Qaari'a",
    arabicName: "القارعة",
    englishName: "The Calamity",
    verses: 11,
    revelation: "Meccan",
    meaning: "Dharbada",
    audioUrl: "/audio/quran/101.mp3"
  },
  {
    number: 102,
    name: "At-Takaathur",
    arabicName: "التكاثر",
    englishName: "The Rivalry in world increase",
    verses: 8,
    revelation: "Meccan",
    meaning: "Tabaruca",
    audioUrl: "/audio/quran/102.mp3"
  },
  {
    number: 103,
    name: "Al-Asr",
    arabicName: "العصر",
    englishName: "The Declining Day",
    verses: 3,
    revelation: "Meccan",
    meaning: "Waqtiga",
    audioUrl: "/audio/quran/103.mp3"
  },
  {
    number: 104,
    name: "Al-Humaza",
    arabicName: "الهمزة",
    englishName: "The Traducer",
    verses: 9,
    revelation: "Meccan",
    meaning: "Cay jeeda",
    audioUrl: "/audio/quran/104.mp3"
  },
  {
    number: 105,
    name: "Al-Fiil",
    arabicName: "الفيل",
    englishName: "The Elephant",
    verses: 5,
    revelation: "Meccan",
    meaning: "Maroodyada",
    audioUrl: "/audio/quran/105.mp3"
  },
  {
    number: 106,
    name: "Quraysh",
    arabicName: "قريش",
    englishName: "Quraysh",
    verses: 4,
    revelation: "Meccan",
    meaning: "Quraysh",
    audioUrl: "/audio/quran/106.mp3"
  },
  {
    number: 107,
    name: "Al-Maa'uun",
    arabicName: "الماعون",
    englishName: "The Small kindnesses",
    verses: 7,
    revelation: "Meccan",
    meaning: "Taageerada yar",
    audioUrl: "/audio/quran/107.mp3"
  },
  {
    number: 108,
    name: "Al-Kawthar",
    arabicName: "الكوثر",
    englishName: "The Abundance",
    verses: 3,
    revelation: "Meccan",
    meaning: "Khayrka badan",
    audioUrl: "/audio/quran/108.mp3"
  },
  {
    number: 109,
    name: "Al-Kaafiruun",
    arabicName: "الكافرون",
    englishName: "The Disbelievers",
    verses: 6,
    revelation: "Meccan",
    meaning: "Gaalosha",
    audioUrl: "/audio/quran/109.mp3"
  },
  {
    number: 110,
    name: "An-Nasr",
    arabicName: "النصر",
    englishName: "The Divine Support",
    verses: 3,
    revelation: "Medinan",
    meaning: "Taageerada",
    audioUrl: "/audio/quran/110.mp3"
  },
  {
    number: 111,
    name: "Al-Masad",
    arabicName: "المسد",
    englishName: "The Palm Fibre",
    verses: 5,
    revelation: "Meccan",
    meaning: "Xadhigga",
    audioUrl: "/audio/quran/111.mp3"
  },
  {
    number: 112,
    name: "Al-Ikhlaas",
    arabicName: "الإخلاص",
    englishName: "The Sincerity",
    verses: 4,
    revelation: "Meccan",
    meaning: "Daacadnimada",
    audioUrl: "https://server8.mp3quran.net/afs/112.mp3",
    verses_data: [
      {
        number: 1,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        somali: "Dheh: Waa Allaaha Keligiis ah",
        transliteration: "Qul huwa Allahu ahad"
      },
      {
        number: 2,
        arabic: "اللَّهُ الصَّمَدُ",
        somali: "Allaaha aan u baahnaan waxyaalaha kale",
        transliteration: "Allahu as-samad"
      },
      {
        number: 3,
        arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        somali: "Ma dhalin, mana la dhalin",
        transliteration: "Lam yalid wa lam yoolad"
      },
      {
        number: 4,
        arabic: "وَلَمْ يَكُن لَّهُ كُفُوً�� أَحَدٌ",
        somali: "Mana jiro cid isaga la mid ah",
        transliteration: "Wa lam yakun lahu kufuwan ahad"
      }
    ]
  },
  {
    number: 113,
    name: "Al-Falaq",
    arabicName: "الفلق",
    englishName: "The Daybreak",
    verses: 5,
    revelation: "Meccan",
    meaning: "Waabarka",
    audioUrl: "/audio/quran/113.mp3"
  },
  {
    number: 114,
    name: "An-Naas",
    arabicName: "الناس",
    englishName: "Mankind",
    verses: 6,
    revelation: "Meccan",
    meaning: "Dadka",
    audioUrl: "/audio/quran/114.mp3"
  }
];

export default quranSurahs;
