interface ChatResponse {
  message: string;
  type: 'islamic' | 'culture' | 'history' | 'general';
  suggestions?: string[];
}

export class ChatbotService {
  private islamicResponses = {
    // Prayer times and Salah
    'salada': 'Salaaddu waa tiirka labaad ee Islaamka. Waxay ka kooban tahay shan waqti: Subax (10:42), Duhur (12:15), Casar (15:15), Magrib (18:10), iyo Cishaa (19:15). Qof kasta oo Muslim ah waa inuu tukanaa salaadahan si waqtigooda ah.',
    'waqtiga salaadda': 'Waqtiga salaadda maanta: Subax 10:42, Duhur 12:15, Casar 15:15, Magrib 18:10, Cishaa 19:15. Waqtigan wuu isbeddelaa maalin walba.',
    'subax': 'Salaadda Subaxdu (Fajr) waqtigeeda maanta waa 10:42. Waa salaadda ugu muhiimsan ee maalinta, waxaana lagu akhriyaa labada raka\'ah.',
    'duhur': 'Salaadda Duhurka waqtigeeda maanta waa 12:15. Waa salaadda ugu dheer ee maalinta, waxaana lagu akhriyaa afar raka\'ah.',
    'casar': 'Salaadda Casarku waqtigeeda maanta waa 15:15. Waxaana lagu akhriyaa afar raka\'ah.',
    'magrib': 'Salaadda Magribka waqtigeeda maanta waa 18:10. Waxaana lagu akhriyaa saddex raka\'ah.',
    'cishaa': 'Salaadda Cishaada waqtigeeda maanta waa 19:15. Waxaana lagu akhriyaa afar raka\'ah.',
    'ducooyin': 'Ducada waa cilaaqa u dhexeeya Allaaha iyo addoonka. Ducooyin muhiim ah: "Subxaanallahi wa bihamdihi", "Laa ilaaha illa Allah", "Allaahu akbar", "Istighfaar", iyo ducooyinka subaxda iyo fiidka.',
    'istighfaar': 'Istighfaarku waa weydiistu dembidhaafka Allaaha. "Astaghfirullaha rabbii min kulli dhanbin wa atoobu ilayh" - Waxaan ka dalbadayaa Allaaha Rabbi inuu ii dhaafto dembi kasta, waxaanan u soo noqdaa.',

    // Quran related
    'quraanka': 'Qur\'aanka Kariimka waa erayga Allaaha ee kama dambeeyda ah oo lagu soo dejiyay Rasuulka Muhammad (SAW). Wuxuu ka kooban yahay 114 suuradood iyo 6,236 aayado. App-kaagan waxaad ka dhageysanaysaa dhammaan 114 suuradood.',
    'suradaha': 'Suuradaha Qur\'aanka waa 114. Suuradaha ugu muhiimsan: Al-Faatiha (furista), Al-Baqara (suuradda ugu weyn), Yaasiin (qalbiga Qur\'aanka), Al-Mulk, Al-Ikhlaas, Al-Falaq, An-Naas.',
    'al-fatiha': 'Al-Faatiha waa suuradda kowaad ee Qur\'aanka, waxaana loo yaqaan "Ummul Qur\'aan" (hooyadda Qur\'aanka). Waa suurad aad u muhiim ah oo salaad kasta lagu akhriyo.',
    'yaasiin': 'Suuratul Yaasiin waxaa loo yaqaan "Qalbiga Qur\'aanka". Waa mid aad u fadli badan, gaar ahaan markii la akhriyo meydka agtiisa ama habeen Jimco.',
    'al-mulk': 'Suuratul Mulk waxay ka ilaaliso cadaabta qabriga. Rasuulku (SAW) wuxuu yiri: "Waxaa jirta suurad Qur\'aanka ah oo 30 aayad leh, waxayna ka jeceshahay qofka ilaa inta uu jannada gala - waa Tabaarakalladhii biyadihi al-mulk".',

    // Islamic knowledge
    'fiqi': 'Fiqhiga waa fahanka diinta ee ku saabsan camalka. Waxa uu ka kooban yahay: Caabudaha (salaadda, soonka, siyaax, xajka), Mu\'aamalada (ganacsiga, guurka), iyo Jinayaadka (xukunnada).',
    'tawhiid': 'Tawhiidku waa asaaska diinta Islaamka. Waa rumaysadka in Allaaha uu yahay Ilaah keliya, aan shariik lahayn. Wuxuu u qaybsamaa saddex qaybood: Tawhiidul Rubuubiyyah, Tawhiidul Uluuhiyyah, iyo Tawhiidul Asmaa\' was-Sifaat.',
    'iman': 'Imaanku waa in la rumayn jiray: Allaaha, Malaa\'igiisa, Buugagiisa, Rasuulladiisa, Maalinta Aakhiro, iyo Qadarkiisa wanaagsan iyo xumadiisa.',
    'islam': 'Islaamku waa in la qabto: Shahaadada (La ilaaha illa Allah, Muhammadur rasuulullah), Salaadda, Sakada, Soonka Ramadaan, iyo Xajka (haddii la awodo).',

    // Islamic history and figures
    'rasuulka': 'Rasuulka Muhammad (SAW) waa khatamul anbiyaa (dhammaadka nabiyada). Wuxuu ku dhashay Makka sannadkii 571 CE, wuxuuna dhintay Madiina sannadkii 632 CE. Waa tusaalaha ugu fiican ee bani\'aadamka.',
    'khulafada': 'Khulafada Raashidka: Abu Bakr (2 sano), Cumar ibn Al-Khattaab (10 sano), Cuthmaan ibn Caffaan (12 sano), iyo Cali ibn Abi Taalib (5 sano). Dhammaantood waxay ahaayeen saaxiibo Rasuulka.',
    'abu bakr': 'Abu Bakr (RC) waa kii ugu horeeyay ee Islaamka qaata ragga dhexdooda, wuxuuna ahaa saaxiibkii ugu dhowaa Rasuulka. Wuxuu ahaa Khaliifadii kowaad.',
    'cumar': 'Cumar ibn Al-Khattaab (RC) waa Khaliifadii labaad, wuxuuna ahaa mid adag oo cadaalad jecel. Wuxuu balaadhiyay dowladda Islaamka ilaa Faaris iyo Ruumta.',
    'makkah': 'Makka waa magaalada quduuska ah ee Islaamka, halkaas oo Rasuulka (SAW) ku dhashay. Waxay ku taal Sacuudi Carabiya, waxaana ku taal Ka\'bada oo ah xarunta Xajka.',
    'madinah': 'Madiina waa magaalada labaad ee quduuska ah ee Islaamka. Halkaas ayaa Rasuulka (SAW) u hijraday, waxaana halkaas ku yaal Masjidka Nabiga iyo qabrigiisa.'
  };

  private cultureResponses = {
    // Poetry and literature
    'gabay': 'Gabaygu waa suugaanta ugu muhiimsan ee dhaqanka Soomaaliyeed. Waxaa jira afar nooc oo waaweyn: Gabay (dheer), Geeraar (dagaal), Buraanbur (haween), iyo Masafo (gaaban). Qof walba oo Soomaali ah ayaa garanaya gabay.',
    'buraanbur': 'Buraanburku waa gabayga haweenka Soomaaliyeed oo keliya. Wuxuu ka hadlaa jacayl, guurka, carruurta, nolol maalmeedka, iyo xasuuqyada haweenka. Haawo Tako iyo Ebla Ahmad ayaa caanka ah.',
    'geeraar': 'Geeraarku waa gabayga dagaalka iyo geesinnimada. Wuxuu dhiirigelin jiray ragga dagaalka, wuxuuna ka hadlaa sharaf, geesinnimo, iyo difaaca dhulka.',
    'masafo': 'Masafadu waa gabay kooban oo 2-4 xariir ah. Waa gabay hawl yar oo si fudud loo dhageysto, wuxuuna leeyahay macne qoto dheer.',
    'gabayaaga': 'Gabayaayaasha caanka ah: Sayid Maxamed Cabdille Xasan (Sayidka), Raage Ugaas Warfaa, Hadrawi, Timacade, Qamaan Bulxan, Salaan Carrabey, Cigaal Shihaab.',
    'hadrawi': 'Hadrawi (1943-2022) wuxuu ahaa abihii suugaanta casriga ah. Gabayaadkiisa caanka ah: "Soomaali ma gumbo", "Jacayl iyo fanaan", "Danab".',
    'sayidka': 'Sayid Maxamed Cabdille Xasan wuxuu ahaa gabayaa, hoggaamiye, iyo islaam-yaqaan. Gabayaadkiisu waxay ahaayeen hub dagaal oo maanka ah oo ka dhanka ah gumeysiga.',

    // Traditional practices
    'aroosyo': 'Aroosyada Soomaaliyeed: Meher (marka aabbaha ka wada hadlaan), Aroosaad (maalinta rasmiga ah), Soo dhawayn (dabaal degga), Casho aroosaad, iyo Haween-aroosaad.',
    'meher': 'Meheru waa heshiiska guurka ee labada qoys. Wuxuu ka kooban yahay: qiimaha guurka, dhaqamada la raacinayo, iyo qaabka guurka loo qaban doono.',
    'ciyaaraha dhaqanka': 'Ciyaaraha dhaqameed: Shirib (chess Soomaali), Carraayad (ciyaar haween), Galol (ciyaar carruur), Jilib (ciyaar kayn), Dabakoor.',
    'shirib': 'Shiribu waa ciyaar maskaxeed oo ay dadka waayeelu ciyaaran jireen. Wuxuu leeyahay xeerarro gaar ah oo ka duwan chess-ka caadiga ah.',
    'cuntada dhaqanka': 'Cuntada Soomaaliyeed: Bariis iyo hilib ari, Soor iyo maraq, Anjero iyo shaah, Cambuulo iyo sukkar, Caano geel, Muufo iyo maraq, Baasto.',
    'anjero': 'Anjeradu waa cuntada ugu caadiga ah ee subaxda Soomaalida. Waxay ka sameysan tahay digirta la qoyay, waxaana lala cunaa shaah iyo sonkor.',
    'caano geel': 'Caano geelu waa cabbitaanka ugu muhiimsan ee Soomaalida reer-guuraaga ah. Waa mid caafimaad leh oo lagu noolaado cidlada.',

    // Music and dance
    'heesaha dhaqameed': 'Heesaha dhaqameed: Dhaanto (cayaar), Jaandheer (hees hore), Saar (caabuud), Heesaha caruurta, Heesaha shaqada, Heesaha aroosyada.',
    'dhaanto': 'Dhaantu waa cayaar iyo hees dhaqameed oo ay Soomaalidu ku caan baxday. Waxay ka kooban tahay heeso, cayaar jidh-dhaqdhaqaaq, iyo tub.',
    'jaandheer': 'Jaandheerku waa hees hore oo dhaqameed ah. Wuxuu ka hadlaa taariikhda, jacaylka, geesinnimada, iyo dhaqanka.',
    'qaadka': 'Qaaduhu waa dhaqan hore oo Soomaalidu ku caan baxday goobaha shaaha. Wuxuu ahaa hab loo diirado, loo dhaleeciyo dhaqanka, taariikhda, iyo suugaanta.',
    'dhaqanka guurka': 'Dhaqanka guurka Soomaaliyeed: Doorsashada, Khudbadda, Meherta, Aroosaada, Guriga cusub, iyo dhaqamada danbe.',
    'dhaqanka dhalashada': 'Dhaqanka dhalashada: Adhaan (dhegta midig), Iqaamad (dhegta bidix), Casho dhalin, Magac bixin (toddobaad), Xiidho (wiil), ama dhakamad (gabadh).',
    'xeer dhaqameed': 'Xeerka dhaqameed ee Soomaalida: Gu\'eed (talo), Waranle (difaac), Odayaal (xukun), Mag (diya), iyo Heshiis (nabad).',
    'wadajir': 'Wadajirku waa dhaqankii wax wadajir ah loo qaban jiray sida: biyobax, guri dhis, beergoynta, iyo shaqooyinka kale oo bulsho.',
    'banaanbax': 'Banaanbaxu waa munaasabad dhaqameed oo la qabto xilliyo gaar ah: roobka markuu da\'o, beergoynta, iyo dabaal degga guud.'
  };

  private historyResponses = {
    // Historical figures
    'sayidka': 'Sayid Maxamed Cabdille Xasan (1856-1920) waa halyeeyga qaranka Soomaaliyeed. Wuxuu hoggaaminayay dagaalka Dervishta 21 sano (1899-1920) ee ka dhanka ah gumeysiga Ingiriiska, Talyaaniga, iyo Itoobiya. Gabayaadkiisu waxay ahaayeen hub dagaal.',
    'sayid maxamed': 'Sayid Maxamed Cabdille Xasan wuxuu ahaa hoggaamiye, gabayaa, islaam-yaqaan. Wuxuu dhisay dawladda Dervishta, aasaasay magaalada Taleex, tiriyay gabayo badan. Wuxuu ku dhintay Iimi 1920.',
    'dervishta': 'Dervishtu waxay ahayd dhaqdhaqaaq xornimo ee hoggaaminayay Sayidka. Waxay la dagaallameen gumeysayaasha 21 sano. Waxay lahaayeen ciidan adag, qalcado dhaadheer, iyo hub casri ah.',
    'carawelo': 'Boqorad Carawelo waxay ahayd hoggaamiye haween ah oo ku noolaa qarnigii 15aad. Waxay maamuli jirtay qayb ka mid ah Koonfur Soomaaliya. Sheekooyinkeeda waa kuwo aad u caan ah.',
    'axmed gurey': 'Imam Axmed Ibrahim al-Ghaazi "Axmed Gurey" (1506-1543) waa hoggaamiyaha Sultanadda Adal. Wuxuu qabsaday qayb weyn oo Itoobiya ah (1529-1543). Wuxuu ku dhintay dagaalkii Wayna Daga.',
    'cismaan diigsi': 'Suldaan Cismaan Maxamoud Diigsi (1735-1798) waa aasaasaha Sultanadda Majeerteen. Wuxuu dhisay magaalada Bandar Qasim, horumarin badanna ku sameeyay dhulkiisa.',
    'aadan cadde': 'Aadan Cabdulle Cismaan "Aadan Cadde" (1908-1982) waa madaxweynihii kowaad ee Soomaaliya (1960-1967). Wuxuu door weyn ka ciyaaray xornimada iyo midowga labada Soomaaliyood.',
    'cabdirashiid': 'Cabdirashiid Cali Sharma\'arke waa Raysal Wasaarihii labaad ee Soomaaliya (1967-1969). Wuxuu ahaa madax siyaasadeed caqli badan. Wuxuu ku dhintay toogasho Laascaanood 1969.',
    'siyaad barre': 'Maxamed Siyaad Barre (1919-1995) waa kacaankii Oktoobar (1969-1991). Wuxuu maamulayay Soomaaliya 22 sano. Dagaalkii Ogaadeen (1977-78) ayuu khasaaray.',

    // Historical periods
    'boqortooyooyinka': 'Boqortooyooyinka Soomaalida: Ajuuraan (1200s-1600s), Ifat (1285-1415), Adal (1415-1577), Warsangali, Majeerteen, Geledi, Hobyo. Kuwaas oo dhisay dhaqan iyo dhaxal.',
    'ajuuraan': 'Boqortooyada Ajuuraan (13aad-17aad qarniyood) waxay ku taagnaa Shabelle. Waxay caan ku ahaayeen biyaha, dhaqaalaha, iyo ganacsiga. Waxay dhiseen hawd iyo biyo-xidheen badan.',
    'ifat': 'Sultanadda Ifat (1285-1415) waa mid ka mid ah dowladihii ugu horeeyay ee Soomaalida. Caasimaddeeda waxay ahayd Zaylac. Waxay gacanta ku haysay ganacsiga Badda Cas.',
    'adal': 'Sultanadda Adal (1415-1577) waxay ka dambaysay Ifat. Waxay hoggaaminaysay Axmed Gurey markuu la dagaalamayay Itoobiya. Caasimaddeeda waxay ahayd Harer.',
    'gumeysiga': 'Gumeysiga Soomaaliya: Ingiriiska Somaliland (1884-1960), Talyaaniga Koonfur (1889-1960), Faransiiska Djibouti (1884-1977). Dadkii waxay ka soo horjeedi jireen gumeysiga.',
    'scramble for africa': 'Qeybinta Afrika (1884-1885) ayaa keentay gumeysiga Soomaaliya. Shirka Berlin ayaa go\'aamiyay in Yurub ay ku qeybinayso Afrika. Soomaaliya waxaa loo qeybiyay shan qeyb.',
    'xornimada': 'Xornimada Soomaaliya: Somaliland 26 Juun 1960, Soomaaliya Talyaaniga 1 Luulyo 1960. Labada ayaa iskugu yimid 1 Luulyo 1960 oo dhisay Jamhuuriyadda Soomaaliya.',
    'kacaanka': 'Kacaankii Oktoobar 21, 1969 ayaa horseeday Maxamed Siyaad Barre. Wuxuu ku yimid baahi siyaasadeed. Wuxuu dhaqan-geliyay hanti-wadaag iyo qoraalka af-Soomaaliga.',
    'burburka dawladda': 'Burburkii dawladda dhexe (1991) ayaa keenay dagaallo sokeeye. USC, SNM, SPM, iyo kooxo kale ayaa la dagaalamay dawladda dhexe. Waddamku wuxuu noqday mid aan dowlad lahayn.',

    // Geography and regions
    'shan soomaaliyeed': 'Shan Soomaaliyeed: 1) Soomaaliya (Muqdisho), 2) Somaliland (Hargeysa), 3) Soomaali Galbeed/Ogaadeen (Jigjiga), 4) NFD/Soomaali Shimaal (Gaariisa), 5) Djibouti (Jabuuti).',
    'soomaaliya': 'Jamhuuriyadda Soomaaliya: Caasimada Muqdisho, 17 milyan oo qof, 637,657 km². Waxay ka kooban tahay 18 gobol. Luqadda rasmiga ah: Af-Soomaali iyo Carabi.',
    'somaliland': 'Somaliland: Go\'doomisay 1991, caasimada Hargeysa, 4 milyan oo qof. Waxay ka kooban tahay 6 gobol: Awdal, Woqooyi Galbeed, Togdheer, Sool, Sanaag, Saaxil.',
    'soomaali galbeed': 'Soomaali Galbeed (Ogaadeen): Gobolka 5aad ee Itoobiya, caasimada Jigjiga, 8 milyan oo qof. Waxaa ku dhaca magaalooyinka: Jigjiga, Godey, Qabridahar, Wardheer.',
    'nfd': 'NFD (Northern Frontier District): Waqooyiga Bariga Kenya, caasimada Gaariisa, 2.5 milyan oo qof. Waxaa ku dhaca: Gaariisa, Mandhera, Wajeer, Iisiyoolo.',
    'djibouti': 'Jamhuuriyadda Djibouti: Xornimo 1977, caasimada Jabuuti, 1 milyan oo qof, 23,200 km². Dekadda ugu muhiimsan ee Geeska Afrika.',
    'qabiilada': 'Qabiilada Soomaalida: Daarood (Majeerteen, Ogaadeen, Dhulbahante, Mareexaan), Hawiye (Habar Gidir, Abgaal, Murusade), Isaaq, Dir (Ciise, Gadabuursi), Digil-Mirifle (Rahanweyn).',
    'daarood': 'Qabiilka Daarood: Waxay degaan Puntland, Jubaland, Soomaali Galbeed, NFD. Waxaa ka tirsan: Majeerteen, Ogaadeen, Dhulbahante, Mareexaan, Warsangali.',
    'hawiye': 'Qabiilka Hawiye: Waxay degaan Gobolada Dhexe, Shabeellaha, Banaadir. Waxaa ka tirsan: Habar Gidir, Abgaal, Murusade, Hawadle.',
    'isaaq': 'Qabiilka Isaaq: Waxay degaan Somaliland. Waxaa ka tirsan: Habar Awal, Garhajis, Habar Yoonis, Arab, Ayuub.',

    // Wars and conflicts
    'dagaalkii ogaadeen': 'Dagaalkii Ogaadeen (1977-1978): Soomaaliya vs Itoobiya iyo xulafadeeda (USSR, Cuba). Soomaaliya way khasaartay, taasi oo keentay mashaakil badan.',
    'dagaalka labaad ee adduunka': 'Dagaalka Labaad ee Adduunka Soomaaliya: Talyaaniga ayaa la wareegay Somaliland Ingiriiska (1940-1941). Ingiriiska ayaa dib u qabsaday 1941.',
    'dagaallo sokeeye': 'Dagaallada sokeeye (1991-hada): Ka dib burburkii dawladda, kooxo hubeysan ayaa is dagaalamay. USC, Al-Shabaab, iyo kooxo kale ayaa dagaallo wadday.'
  };

  public async getResponse(query: string): Promise<ChatResponse> {
    const normalizedQuery = query.toLowerCase().trim();

    // Enhanced matching - check for multiple keywords and partial matches
    const findBestMatch = (responses: Record<string, string>, type: 'islamic' | 'culture' | 'history') => {
      let bestMatch = '';
      let bestScore = 0;

      for (const [key, response] of Object.entries(responses)) {
        const keywords = key.split(' ');
        let score = 0;

        // Check for exact key match first
        if (normalizedQuery.includes(key)) {
          score = 100;
        } else {
          // Check individual keywords
          for (const keyword of keywords) {
            if (normalizedQuery.includes(keyword)) {
              score += 50 / keywords.length;
            }
          }
        }

        // Boost score for common question words
        if (normalizedQuery.includes('waa maxay') || normalizedQuery.includes('sharax') ||
            normalizedQuery.includes('sheeg') || normalizedQuery.includes('yaa') ||
            normalizedQuery.includes('maxaa') || normalizedQuery.includes('sidee')) {
          score += 10;
        }

        if (score > bestScore && score > 30) {
          bestScore = score;
          bestMatch = response;
        }
      }

      if (bestMatch) {
        return {
          message: bestMatch,
          type: type,
          suggestions: type === 'islamic' ? this.getIslamicSuggestions() :
                      type === 'culture' ? this.getCultureSuggestions() :
                      this.getHistorySuggestions()
        };
      }
      return null;
    };

    // Try Islamic responses first
    const islamicMatch = findBestMatch(this.islamicResponses, 'islamic');
    if (islamicMatch) return islamicMatch;

    // Try culture responses
    const cultureMatch = findBestMatch(this.cultureResponses, 'culture');
    if (cultureMatch) return cultureMatch;

    // Try history responses
    const historyMatch = findBestMatch(this.historyResponses, 'history');
    if (historyMatch) return historyMatch;

    // Handle specific question patterns
    if (normalizedQuery.includes('waqti') && normalizedQuery.includes('salad')) {
      return {
        message: 'Waqtiga salaadda maanta: Subax 10:42, Duhur 12:15, Casar 15:15, Magrib 18:10, Cishaa 19:15. Waqtigan wuu isbeddelaa maalin walba marka qoraxdu soo baxdo ama dhacdo.',
        type: 'islamic',
        suggestions: this.getIslamicSuggestions()
      };
    }

    // Generic responses for common greetings
    if (normalizedQuery.includes('salaan') || normalizedQuery.includes('assalaam') ||
        normalizedQuery.includes('malaab') || normalizedQuery.includes('nabadgelyo')) {
      return {
        message: 'Wa alaykum salaam wa rahmatullaahi wa barakaatuh! 🌟 Soo dhawoow chatbot-ka Soomaaliya App.\n\nWaxaan kaa jawaabi karaa su\'aalaha ku saabsan:\n\n📿 **Diinta Islaamka** - Salaado, Qur\'aan, ducooyin, fiqhi\n🏺 **Dhaqanka Soomaaliyeed** - Gabayo, aroosyo, cunto, heeso\n📚 **Taariikhda Soomaalida** - Halyeeyada, boqorooyin, dagaallo\n\nSi fudud u weydiiso: "Waa maxay salaadda?", "Yaa ahaa Sayidka?", "Maxaa ka mid ah gabayaayaasha?"',
        type: 'general',
        suggestions: ['Waqtiga salaadda maanta?', 'Yaa ahaa Sayidka?', 'Maxaa ka mid ah gabayaayaasha caanka ah?']
      };
    }

    // Handle "who" questions
    if (normalizedQuery.includes('yaa ahaa') || normalizedQuery.includes('who')) {
      return {
        message: 'Waxaan kaa jawaabi karaa su\'aalaha "Yaa ahaa...?" oo ku saabsan:\n\n👑 **Halyeeyada**: Sayidka, Axmed Gurey, Carawelo, Cismaan Diigsi\n📖 **Gabayaayaasha**: Hadrawi, Timacade, Raage Ugaas, Qamaan Bulxan\n🕌 **Culumada**: Rasuulka (SAW), Khulafada Raashidka\n\nTusaale: "Yaa ahaa Sayidka?" ama "Yaa ahaa Hadrawi?"',
        type: 'general',
        suggestions: ['Yaa ahaa Sayidka?', 'Yaa ahaa Hadrawi?', 'Yaa ahaa Axmed Gurey?']
      };
    }

    // Handle "what" questions
    if (normalizedQuery.includes('waa maxay') || normalizedQuery.includes('maxaa') || normalizedQuery.includes('what')) {
      return {
        message: 'Waxaan kaa jawaabi karaa su\'aalaha "Waa maxay...?" oo ku saabsan:\n\n📿 **Diinta**: Salaadda, soonka, xajka, sakada, shahaadada\n🏺 **Dhaqanka**: Gabayga, buraanbur, aroosyada, cuntada\n📚 **Taariikhda**: Boqortooyooyinka, gumeysiga, xornimada\n\nTusaale: "Waa maxay gabayga?" ama "Waa maxay Dervishta?"',
        type: 'general',
        suggestions: ['Waa maxay gabayga?', 'Waa maxay salaadda?', 'Waa maxay Dervishta?']
      };
    }

    // Handle "how" questions
    if (normalizedQuery.includes('sidee') || normalizedQuery.includes('sida loo') || normalizedQuery.includes('how')) {
      return {
        message: 'Waxaan kaa jawaabi karaa su\'aalaha "Sidee...?" oo ku saabsan:\n\n🕌 **Caabudaha**: Sida loo tukado, loo duceeyaa, loo akhristo Qur\'aanka\n🎭 **Dhaqanka**: Sida loo qabto aroosyo, loo cuno cunto dhaqameed\n📖 **Barashada**: Sida loo barto gabay, loo fahmo taariikh\n\nTusaale: "Sidee loo tukadaa?" ama "Sidee loo qoraa gabay?"',
        type: 'general',
        suggestions: ['Sidee loo tukadaa?', 'Sidee loo qabaa aroos?', 'Sidee loo akhriyaa Qur\'aan?']
      };
    }

    // Default comprehensive response
    return {
      message: `Mahadsanid su'aalkaaga: "${query}" 🤔\n\nWaxaan leeyahay aqoon ballaadhan oo ku saabsan:\n\n📿 **DIINTA ISLAAMKA**\n• Salaadaha 5-ta, waqtigooda, sida loo tukado\n• Qur'aanka 114 suuradood, macnaheeda\n• Ducooyin, dhikir, fiqhi, tawhiid\n• Rasuulka (SAW), saaxiibada, taariikhda Islaamka\n\n🏺 **DHAQANKA SOOMAALIYEED**\n• Gabayga (gabay, buraanbur, geeraar, masafo)\n• Gabayaayaasha caanka ah (Sayidka, Hadrawi, Raage)\n• Aroosyada, cuntada, heesaha, ciyaaraha\n• Dhaqamada, caadooyinka, suugaanta\n\n📚 **TAARIIKHDA SOOMAALIDA**\n• Halyeeyada (Sayidka, Axmed Gurey, Carawelo)\n• Boqortooyooyinka (Ajuuraan, Ifat, Adal)\n• Gumeysiga, xornimada, dagaallada\n• Shan Soomaaliyeed, qabiilada, magaalooyinka\n\n💡 **Tusaalooyin Su'aalaha**:\n"Waa maxay salaadda Duhur?", "Yaa ahaa Hadrawi?", "Sidee loo qabaa aroos Soomaali ah?", "Sharax Dagaalkii Ogaadeen"`,
      type: 'general',
      suggestions: ['Waqtiga salaadda', 'Gabayaayaasha caanka ah', 'Taariikhda Sayidka', 'Dhaqanka aroosyada']
    };
  }
  
  private getIslamicSuggestions(): string[] {
    return [
      'Waqtiga salaadda maanta?',
      'Sida loo duceeyaa?',
      'Suuradaha muhiimka ah?',
      'Fiqi Islaameed',
      'Taariikhda Rasuulka'
    ];
  }
  
  private getCultureSuggestions(): string[] {
    return [
      'Gabayaayaasha caanka ah?',
      'Aroosyada Soomaaliyeed?',
      'Cuntada dhaqameed?',
      'Heesaha dhaqanka?',
      'Ciyaaraha carruurta?'
    ];
  }
  
  private getHistorySuggestions(): string[] {
    return [
      'Taariikhda Sayidka?',
      'Boqortooyooyinka Soomaalida?',
      'Xornimada Soomaaliya?',
      'Shan Soomaaliyeed?',
      'Halyeeyada qaranka?'
    ];
  }
}

export const chatbotService = new ChatbotService();
