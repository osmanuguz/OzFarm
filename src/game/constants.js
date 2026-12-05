export const TILE_SIZE = 48;
export const MAP_COLS = 30;
export const MAP_ROWS = 20;

export const SEASONS = [
  { id: "ilkbahar", ad: "İlkbahar", renk: "#67b854", tint: "rgba(130, 220, 120, 0.05)" },
  { id: "yaz", ad: "Yaz", renk: "#e0a93b", tint: "rgba(255, 210, 80, 0.06)" },
  { id: "sonbahar", ad: "Sonbahar", renk: "#d4763c", tint: "rgba(215, 115, 50, 0.09)" },
  { id: "kis", ad: "Kış", renk: "#7cb5d8", tint: "rgba(155, 205, 245, 0.12)" },
];

export const CROPS = {
  bugday: {
    id: "bugday",
    ad: "Buğday",
    tohumAdi: "Buğday Tohumu",
    emoji: "🌾",
    tohumFiyat: 15,
    satisFiyat: 35,
    gun: 2,
    enerji: 12,
    renk: "#e8c454",
    yaprakRenk: "#8ab848",
    aciklama: "Hızlı büyür, 2 günde hasada hazır.",
  },
  havuc: {
    id: "havuc",
    ad: "Havuç",
    tohumAdi: "Havuç Tohumu",
    emoji: "🥕",
    tohumFiyat: 25,
    satisFiyat: 60,
    gun: 3,
    enerji: 18,
    renk: "#f28123",
    yaprakRenk: "#4ca64c",
    aciklama: "Taze ve çıtır, 3 günde olgunlaşır.",
  },
  domates: {
    id: "domates",
    ad: "Domates",
    tohumAdi: "Domates Tohumu",
    emoji: "🍅",
    tohumFiyat: 45,
    satisFiyat: 115,
    gun: 4,
    enerji: 24,
    renk: "#e03e36",
    yaprakRenk: "#3c9142",
    aciklama: "Güneşi sever, yüksek kâr bırakır.",
  },
  cilek: {
    id: "cilek",
    ad: "Çilek",
    tohumAdi: "Çilek Fidesi",
    emoji: "🍓",
    tohumFiyat: 70,
    satisFiyat: 185,
    gun: 4,
    enerji: 30,
    renk: "#e83b64",
    yaprakRenk: "#3b9452",
    aciklama: "Kasabanın gözdesi! Tatlı ve değerli.",
  },
  balkabagi: {
    id: "balkabagi",
    ad: "Balkabağı",
    tohumAdi: "Balkabağı Tohumu",
    emoji: "🎃",
    tohumFiyat: 110,
    satisFiyat: 310,
    gun: 5,
    enerji: 40,
    renk: "#e87a1e",
    yaprakRenk: "#3c7a38",
    aciklama: "Büyük hasat, 5 günde dev kazanç.",
  },
  kavun: {
    id: "kavun",
    ad: "Altın Kavun",
    tohumAdi: "Altın Kavun Tohumu",
    emoji: "🍈",
    tohumFiyat: 180,
    satisFiyat: 520,
    gun: 6,
    enerji: 55,
    renk: "#f4ce42",
    yaprakRenk: "#4aa157",
    aciklama: "Bereket Vadisi'nin nadir ve çok kârlı mahsulü.",
  },
  misir: {
    id: "misir",
    ad: "Altın Mısır",
    tohumAdi: "Mısır Tohumu",
    emoji: "🌽",
    tohumFiyat: 35,
    satisFiyat: 95,
    gun: 3,
    enerji: 22,
    renk: "#f5d042",
    yaprakRenk: "#4c9e44",
    aciklama: "Güneşi sever, 3 günde bol kazanç getirir.",
  },
  aycicegi: {
    id: "aycicegi",
    ad: "Güneş Ayçiçeği",
    tohumAdi: "Ayçiçeği Tohumu",
    emoji: "🌻",
    tohumFiyat: 55,
    satisFiyat: 155,
    gun: 3,
    enerji: 20,
    renk: "#ffd22e",
    yaprakRenk: "#3f8c3a",
    aciklama: "Tarlanı altın sarısına boyar, yağlık çok değerlidir.",
  },
  uzum: {
    id: "uzum",
    ad: "Mor Vadi Üzümü",
    tohumAdi: "Üzüm Fidesi",
    emoji: "🍇",
    tohumFiyat: 85,
    satisFiyat: 235,
    gun: 4,
    enerji: 32,
    renk: "#7c3fa8",
    yaprakRenk: "#3b8244",
    aciklama: "Salkım salkım tatlı mor üzüm, şıra yapımında birebir!",
  },
  yildiz_meyvesi: {
    id: "yildiz_meyvesi",
    ad: "Yıldız Meyvesi",
    tohumAdi: "Yıldız Meyvesi Tohumu",
    emoji: "⭐",
    tohumFiyat: 260,
    satisFiyat: 790,
    gun: 6,
    enerji: 65,
    renk: "#ffe84d",
    yaprakRenk: "#52b862",
    aciklama: "Efsanevi egzotik meyve! Vadinin en yüksek kârlı tarla mahsulü.",
  },
};

export const FERTILIZER_PRICE = 30;

export const ANIMAL_PRODUCTS = {
  yumurta: { id: "yumurta", ad: "Taze Yumurta", emoji: "🥚", satisFiyat: 55, enerji: 22 },
  sut: { id: "sut", ad: "Çiftlik Sütü", emoji: "🥛", satisFiyat: 120, enerji: 35 },
  yun: { id: "yun", ad: "Doğal Yün", emoji: "🧶", satisFiyat: 145, enerji: 0 },
  bal: { id: "bal", ad: "Vadi Balı", emoji: "🍯", satisFiyat: 115, enerji: 36 },
  tuy: { id: "tuy", ad: "Altın Ördek Tüyü", emoji: "🪶", satisFiyat: 140, enerji: 0 },
  keci_sutu: { id: "keci_sutu", ad: "Dağ Keçisi Sütü", emoji: "🥛", satisFiyat: 165, enerji: 42 },
};

export const MINERALS = {
  tas: { id: "tas", ad: "Vadi Taşı", emoji: "🪨", satisFiyat: 18, enerji: 0, xp: 6, nadirlik: "Yaygın" },
  bakir: { id: "bakir", ad: "Bakır Cevheri", emoji: "🧱", satisFiyat: 55, enerji: 0, xp: 14, nadirlik: "Orta" },
  kuvars: { id: "kuvars", ad: "Kuvars Kristali", emoji: "🔮", satisFiyat: 95, enerji: 0, xp: 22, nadirlik: "Nadir" },
  altin_cevher: { id: "altin_cevher", ad: "Altın Cevheri", emoji: "🪙", satisFiyat: 165, enerji: 0, xp: 34, nadirlik: "Çok Nadir" },
  zumrut: { id: "zumrut", ad: "Vadi Zümrüdü", emoji: "💎", satisFiyat: 340, enerji: 0, xp: 60, nadirlik: "Efsanevi" },
};

export const FORAGE_ITEMS = {
  bogurtlen: { id: "bogurtlen", ad: "Yabani Böğürtlen", emoji: "🫐", satisFiyat: 42, enerji: 24, xp: 10 },
  kir_cicegi: { id: "kir_cicegi", ad: "Vadi Çiçeği", emoji: "🌼", satisFiyat: 48, enerji: 14, xp: 10 },
  mantar: { id: "mantar", ad: "Orman Mantarı", emoji: "🍄", satisFiyat: 75, enerji: 34, xp: 15 },
  truf: { id: "truf", ad: "Nadir Trüf Mantarı", emoji: "🪵", satisFiyat: 195, enerji: 45, xp: 28 },
  sifali_ot: { id: "sifali_ot", ad: "Altın Şifalı Ot", emoji: "🌿", satisFiyat: 130, enerji: 55, xp: 22 },
  inci: { id: "inci", ad: "Okyanus İncisi", emoji: "🦪", satisFiyat: 240, enerji: 0, xp: 34 },
  denizyildizi: { id: "denizyildizi", ad: "Denizyıldızı", emoji: "⭐", satisFiyat: 115, enerji: 0, xp: 18 },
  mercan: { id: "mercan", ad: "Kırmızı Mercan", emoji: "🪸", satisFiyat: 145, enerji: 0, xp: 22 },
  buz_cicegi: { id: "buz_cicegi", ad: "Buz Çiçeği", emoji: "❄️", satisFiyat: 210, enerji: 45, xp: 32 },
  safir: { id: "safir", ad: "Zirve Safiri", emoji: "💠", satisFiyat: 360, enerji: 0, xp: 52 },
  elma: { id: "elma", ad: "Kırmızı Elma", emoji: "🍎", satisFiyat: 90, enerji: 28, xp: 16 },
  kiraz: { id: "kiraz", ad: "Vadi Kirazı", emoji: "🍒", satisFiyat: 115, enerji: 32, xp: 20 },
};

export const FRUIT_TREES = {
  elma_agaci: {
    id: "elma_agaci",
    ad: "Elma Fidanı",
    emoji: "🍎",
    fiyat: 260,
    urun: "elma",
    renk: "#e0362f",
    aciklama: "Tarlana dik; 3 günde büyür, sonra her 2 günde taze Elma verir!",
  },
  kiraz_agaci: {
    id: "kiraz_agaci",
    ad: "Kiraz Fidanı",
    emoji: "🍒",
    fiyat: 320,
    urun: "kiraz",
    renk: "#c91e4a",
    aciklama: "Tarlana dik; 3 günde büyür, sonra her 2 günde değerli Kiraz verir!",
  },
};

export const LANTERN_PRICE = 95;
export const SCARECROW_PRICE = 180;

export const ZONES = {
  farm: {
    id: "farm",
    ad: "Bereket Vadisi",
    emoji: "🏡",
    aciklama: "Ana çiftliğin, tarlaların, pazar ve maden.",
  },
  forest: {
    id: "forest",
    ad: "Zümrüt Orman Vadisi",
    emoji: "🌲",
    aciklama: "Nadir trüf mantarları, şifalı otlar ve Dilek Çeşmesi.",
  },
  beach: {
    id: "beach",
    ad: "Güneşli Kumsal Vadisi",
    emoji: "🏖️",
    aciklama: "Okyanus incileri, mercanlar ve derin deniz balıkçılığı.",
  },
  mountain: {
    id: "mountain",
    ad: "Karlı Zirve Vadisi",
    emoji: "⛰️",
    aciklama: "Sıcak kaplıca, buz çiçekleri ve kristal mağarası.",
  },
  house: {
    id: "house",
    ad: "Çiftlik Evi",
    emoji: "🏠",
    aciklama: "Sıcak evin: yatakta uyu, mutfakta yemek pişir.",
  },
  greenhouse: {
    id: "greenhouse",
    ad: "Bereket Serası",
    emoji: "🌿",
    aciklama: "Her mevsimde 2 kat hızlı büyüyen 36 karelik özel cam sera!",
  },
};

export const GREENHOUSE_COST_GOLD = 600;
export const GREENHOUSE_COST_STONE = 5;

export const HOUSE_DECOR = {
  hali: { id: "hali", ad: "Anadolu Kilimi", emoji: "🧶", fiyat: 180, aciklama: "Salonun ortasına püsküllü sıcak dokuma kilim serer." },
  bitki: { id: "bitki", ad: "Salon Saksısı", emoji: "🪴", fiyat: 120, aciklama: "Pencere kenarına büyük terakota saksıda salon bitkisi ekler." },
  tablo: { id: "tablo", ad: "Vadi Tablosu", emoji: "🖼️", fiyat: 220, aciklama: "Duvara altın çerçeveli Bereket Vadisi manzara tablosu asar." },
  somine: { id: "somine", ad: "Taş Şömine", emoji: "🔥", fiyat: 320, aciklama: "Kuzey duvara odayı sıcak ışıkla aydınlatan taş şömine kurar." },
  koltuk: { id: "koltuk", ad: "Kadife Koltuk", emoji: "🛋️", fiyat: 260, aciklama: "Şömine karşısına yumuşak yastıklı rahat okuma koltuğu koyar." },
  kitaplik: { id: "kitaplik", ad: "Antika Kitaplık", emoji: "📚", fiyat: 190, aciklama: "Sol duvara tarım kitaplarıyla dolu ahşap kitaplık ekler." },
  kupa_rafi: { id: "kupa_rafi", ad: "Kupa & Hazine Vitrini", emoji: "🏆", fiyat: 150, aciklama: "Sağ duvara kazandığın kupaları sergileyen ışıklı vitrin kurar." },
};

export const COOKING_RECIPES = {
  omlet: {
    id: "omlet",
    ad: "Köy Omleti",
    emoji: "🍳",
    satisFiyat: 165,
    enerji: 68,
    xp: 26,
    gerekli: { yumurta: 1, sut: 1 },
    aciklama: "1× Yumurta + 1× Süt ile sıcacık sabah kahvaltısı.",
  },
  havuc_kek: {
    id: "havuc_kek",
    ad: "Havuçlu Kek",
    emoji: "🍰",
    satisFiyat: 215,
    enerji: 75,
    xp: 30,
    gerekli: { havuc: 1, bugday: 1 },
    aciklama: "1× Havuç + 1× Buğday ile mis kokulu ev keki.",
  },
  balik_izgara: {
    id: "balik_izgara",
    ad: "Izgara Alabalık",
    emoji: "🍽️",
    satisFiyat: 245,
    enerji: 85,
    xp: 34,
    gerekli: { alabalik: 1 },
    aciklama: "1× Dere Alabalığı'ndan çıtır ızgara ziyafeti.",
  },
  menemen: {
    id: "menemen",
    ad: "Sıcak Menemen",
    emoji: "🥘",
    satisFiyat: 265,
    enerji: 82,
    xp: 35,
    gerekli: { domates: 1, yumurta: 1 },
    aciklama: "1× Domates + 1× Yumurta ile klasik köy menemeni.",
  },
  orman_guvec: {
    id: "orman_guvec",
    ad: "Orman Güveci",
    emoji: "🍲",
    satisFiyat: 420,
    enerji: 115,
    xp: 48,
    gerekli: { mantar: 1, havuc: 1, domates: 1 },
    aciklama: "1× Mantar + 1× Havuç + 1× Domates ile doyurucu güveç.",
  },
};

export const FISH_TYPES = {
  alabalik: {
    id: "alabalik",
    ad: "Dere Alabalığı",
    emoji: "🐟",
    satisFiyat: 55,
    enerji: 20,
    zorluk: 1,
    nadirlik: "Yaygın",
    xp: 16,
  },
  sazan: {
    id: "sazan",
    ad: "Altın Sazan",
    emoji: "🐠",
    satisFiyat: 95,
    enerji: 28,
    zorluk: 2,
    nadirlik: "Orta",
    xp: 24,
  },
  levrek: {
    id: "levrek",
    ad: "Göl Levreği",
    emoji: "🐡",
    satisFiyat: 145,
    enerji: 35,
    zorluk: 3,
    nadirlik: "Nadir",
    xp: 32,
  },
  istakoz: {
    id: "istakoz",
    ad: "Tatlısu Istakozu",
    emoji: "🦐",
    satisFiyat: 220,
    enerji: 45,
    zorluk: 4,
    nadirlik: "Çok Nadir",
    xp: 45,
  },
  yayin: {
    id: "yayin",
    ad: "Efsanevi Vadi Yayını",
    emoji: "🐋",
    satisFiyat: 380,
    enerji: 65,
    zorluk: 5,
    nadirlik: "Efsanevi",
    xp: 70,
  },
};

export const ARTISAN_RECIPES = {
  ekmek: {
    id: "ekmek",
    ad: "Köy Ekmeği",
    emoji: "🍞",
    satisFiyat: 125,
    enerji: 45,
    xp: 24,
    gerekli: { bugday: 2 },
    aciklama: "2× Buğday'dan taş fırında sıcacık ekmek.",
  },
  salca: {
    id: "salca",
    ad: "Ev Yapımı Salça",
    emoji: "🥫",
    satisFiyat: 310,
    enerji: 50,
    xp: 35,
    gerekli: { domates: 2 },
    aciklama: "2× Domates'ten yoğun güneş salçası.",
  },
  recel: {
    id: "recel",
    ad: "Çilek Reçeli",
    emoji: "🍓",
    satisFiyat: 470,
    enerji: 60,
    xp: 42,
    gerekli: { cilek: 2 },
    aciklama: "2× Çilek'ten kavanoz dolusu doğal reçel.",
  },
  peynir: {
    id: "peynir",
    ad: "Taze Kaşar Peyniri",
    emoji: "🧀",
    satisFiyat: 290,
    enerji: 55,
    xp: 34,
    gerekli: { sut: 1 },
    aciklama: "1× Çiftlik Sütü'nden olgunlaştırılmış peynir.",
  },
  tatli: {
    id: "tatli",
    ad: "Balkabağı Tatlısı",
    emoji: "🥧",
    satisFiyat: 540,
    enerji: 75,
    xp: 50,
    gerekli: { balkabagi: 1, yumurta: 1 },
    aciklama: "1× Balkabağı + 1× Yumurta ile şölen tatlısı.",
  },
  serbet: {
    id: "serbet",
    ad: "Altın Kavun Şerbeti",
    emoji: "🍹",
    satisFiyat: 890,
    enerji: 95,
    xp: 65,
    gerekli: { kavun: 1 },
    aciklama: "1× Altın Kavun'dan vadinin en kıymetli içeceği.",
  },
  balli_corek: {
    id: "balli_corek",
    ad: "Ballı Çörek",
    emoji: "🥐",
    satisFiyat: 290,
    enerji: 70,
    xp: 38,
    gerekli: { bugday: 1, bal: 1 },
    aciklama: "1× Buğday + 1× Vadi Balı ile enfes fırın çöreği.",
  },
  yun_kazak: {
    id: "yun_kazak",
    ad: "El Örmesi Kazak",
    emoji: "🧥",
    satisFiyat: 490,
    enerji: 0,
    xp: 48,
    gerekli: { yun: 2 },
    aciklama: "2× Doğal Yün'den sıcacık el emeği kazak.",
  },
  zumrut_yuzuk: {
    id: "zumrut_yuzuk",
    ad: "Zümrüt Yüzük",
    emoji: "💍",
    satisFiyat: 820,
    enerji: 0,
    xp: 75,
    gerekli: { altin_cevher: 1, zumrut: 1 },
    aciklama: "1× Altın Cevheri + 1× Vadi Zümrüdü ile ustalık eseri mücevher.",
  },
  truf_corba: {
    id: "truf_corba",
    ad: "Trüflü Orman Çorbası",
    emoji: "🍲",
    satisFiyat: 560,
    enerji: 95,
    xp: 58,
    gerekli: { truf: 1, mantar: 1 },
    aciklama: "1× Nadir Trüf + 1× Orman Mantarı ile şifalı gurme çorba.",
  },
  inci_kolye: {
    id: "inci_kolye",
    ad: "İnci Kolye",
    emoji: "📿",
    satisFiyat: 780,
    enerji: 0,
    xp: 68,
    gerekli: { inci: 1, mercan: 1 },
    aciklama: "1× Okyanus İncisi + 1× Kırmızı Mercan ile göz alıcı kolye.",
  },
  tuy_yastik: {
    id: "tuy_yastik",
    ad: "Kuş Tüyü Yastık",
    emoji: "🛏️",
    satisFiyat: 480,
    enerji: 0,
    xp: 52,
    gerekli: { tuy: 2 },
    aciklama: "2× Altın Ördek Tüyü'nden bulut gibi lüks yastık.",
  },
  safir_tac: {
    id: "safir_tac",
    ad: "Zirve Safir Tacı",
    emoji: "👑",
    satisFiyat: 1050,
    enerji: 0,
    xp: 95,
    gerekli: { safir: 1, altin_cevher: 1 },
    aciklama: "1× Zirve Safiri + 1× Altın Cevheri — vadinin en kıymetli mücevheri!",
  },
  aycicek_yagi: {
    id: "aycicek_yagi",
    ad: "Soğuk Sıkım Ayçiçek Yağı",
    emoji: "🌻",
    satisFiyat: 360,
    enerji: 0,
    xp: 40,
    gerekli: { aycicegi: 2 },
    aciklama: "2× Güneş Ayçiçeği'nden altın rengi doğal yağ.",
  },
  uzum_sirasi: {
    id: "uzum_sirasi",
    ad: "Vadi Üzüm Şırası",
    emoji: "🍷",
    satisFiyat: 560,
    enerji: 70,
    xp: 56,
    gerekli: { uzum: 2 },
    aciklama: "2× Mor Vadi Üzümü'nden dinlendirilmiş şıra.",
  },
  yildiz_iksiri: {
    id: "yildiz_iksiri",
    ad: "Efsanevi Yıldız İksiri",
    emoji: "✨",
    satisFiyat: 1480,
    enerji: 140,
    xp: 120,
    gerekli: { yildiz_meyvesi: 1, bal: 1 },
    aciklama: "1× Yıldız Meyvesi + 1× Vadi Balı — vadinin en efsanevi içeceği!",
  },
};

export const ACHIEVEMENTS = [
  { id: "ach_gold", emoji: "💰", ad: "Altın Tüccar", aciklama: "Toplam 2.000 🪙 kazan", kontrol: (s) => (s.stats?.totalEarned || 0) >= 2000 },
  {
    id: "ach_valleys",
    emoji: "🗺️",
    ad: "4 Vadi Fatihi",
    aciklama: "4 vadiyi de keşfet",
    kontrol: (s) =>
      ["farm", "forest", "beach", "mountain"].every((z) => (s.visitedZones || []).includes(z)),
  },
  { id: "ach_quality", emoji: "🌟", ad: "Altın Hasatçı", aciklama: "5 Altın Kalite ürün çıkar", kontrol: (s) => (s.stats?.goldQuality || 0) >= 5 },
  { id: "ach_miner", emoji: "⛏️", ad: "Derin Madenci", aciklama: "Madende Kat 5'e in", kontrol: (s) => (s.maxMineFloor || 1) >= 5 },
  { id: "ach_museum", emoji: "🏛️", ad: "Kültür Hamisi", aciklama: "Müzeye 5 eser bağışla", kontrol: (s) => (s.museumDonations || []).length >= 5 },
  { id: "ach_legend", emoji: "👑", ad: "Vadi Efsanesi", aciklama: "Seviye 6'ya ulaş", kontrol: (s) => (s.level || 1) >= 6 },
];

export const ANIMAL_TYPES = {
  tavuk: {
    id: "tavuk",
    ad: "Tavuk",
    emoji: "🐔",
    fiyat: 220,
    urun: "yumurta",
    aciklama: "Her sabah taze yumurta verir.",
  },
  ordek: {
    id: "ordek",
    ad: "Göl Ördeği",
    emoji: "🦆",
    fiyat: 360,
    urun: "tuy",
    aciklama: "Her sabah değerli Altın Ördek Tüyü (🪶) verir.",
  },
  koyun: {
    id: "koyun",
    ad: "Yün Koyunu",
    emoji: "🐑",
    fiyat: 440,
    urun: "yun",
    aciklama: "Her sabah değerli doğal yün verir.",
  },
  keci: {
    id: "keci",
    ad: "Dağ Keçisi",
    emoji: "🐐",
    fiyat: 490,
    urun: "keci_sutu",
    aciklama: "Her sabah besleyici ve pahalı Dağ Keçisi Sütü verir.",
  },
  inek: {
    id: "inek",
    ad: "Süt İneği",
    emoji: "🐄",
    fiyat: 550,
    urun: "sut",
    aciklama: "Her sabah değerli çiftlik sütü verir.",
  },
};

export const UPGRADES = {
  bot: {
    id: "bot",
    ad: "Çiftlik Botları",
    emoji: "🥾",
    fiyat: 240,
    aciklama: "Tarlada %35 daha hızlı yürümeni sağlar.",
  },
  sulama2: {
    id: "sulama2",
    ad: "Bakır Sulama Kabı",
    emoji: "🚿",
    fiyat: 350,
    aciklama: "Tek hamlede baktığın yöndeki 3 kareyi birden sular ve kapasitesi 20'ye çıkar.",
  },
  enerji2: {
    id: "enerji2",
    ad: "Bereket Tılsımı",
    emoji: "✨",
    fiyat: 450,
    aciklama: "Maksimum enerjini 100'den 160'a yükseltir.",
  },
  at: {
    id: "at",
    ad: "Çiftlik Atı",
    emoji: "🐴",
    fiyat: 750,
    aciklama: "Tek tuşla [H] binip tüm vadiler arasında neredeyse 2 kat hızlı gez!",
  },
  yardimci: {
    id: "yardimci",
    ad: "Mini Çiftlik Yardımcısı",
    emoji: "🤖",
    fiyat: 1200,
    aciklama: "Her sabah olgunlaşmış mahsulleri, meyveleri, balı ve hayvan ürünlerini otomatik toplayıp çantana koyar!",
  },
  altin_anit: {
    id: "altin_anit",
    ad: "Bereket Vadisi Altın Anıtı",
    emoji: "🏛️",
    fiyat: 5000,
    aciklama: "Oyunun en büyük efsane hedefi! Meydana Altın Anıt diker ve tüm satış gelirlerini kalıcı +%15 artırır!",
  },
};

export const SPRINKLER_PRICE = 140;
export const BEEHIVE_PRICE = 220;

export function isFestivalDay(day) {
  return day > 0 && day % 7 === 0;
}

export function isMerchantDay(day) {
  return day === 1 || (day > 0 && day % 5 === 0);
}

export const SKILLS = [
  {
    id: "toprak_ustasi",
    ad: "Toprak Ustası",
    emoji: "🌾",
    aciklama: "Tüm tarla mahsulleri +%20 daha yüksek fiyata satılır!",
  },
  {
    id: "gol_efsanesi",
    ad: "Göl Efsanesi",
    emoji: "🎣",
    aciklama: "Balık tutarken yeşil yakalama alanı %35 büyür ve balıklar +%20 daha değerli olur!",
  },
  {
    id: "maden_kasifi",
    ad: "Maden Kaşifi",
    emoji: "⛏️",
    aciklama: "Madende kaya kırmak 3 yerine 2 ⚡ harcar ve %30 şansla çift cevher çıkar!",
  },
  {
    id: "zanaat_dehasi",
    ad: "Zanaat Dehası",
    emoji: "🏭",
    aciklama: "Değirmen atölyesi ürünleri ve ev yemekleri +%25 daha pahalı satılır!",
  },
];

export const BOARD_ORDERS = [
  {
    id: "bo_firin",
    baslik: "Fırın Büyük Siparişi",
    isteyen: "Ayşe Teyze",
    gerekli: { bugday: 5, yumurta: 2 },
    odulGold: 520,
    odulXp: 65,
  },
  {
    id: "bo_manav",
    baslik: "Kasaba Manavı Teslimatı",
    isteyen: "Köy Kooperatifi",
    gerekli: { havuc: 4, domates: 3 },
    odulGold: 680,
    odulXp: 80,
  },
  {
    id: "bo_balikci",
    baslik: "Liman Lokantası Menüsü",
    isteyen: "Kaptan Mert",
    gerekli: { alabalik: 3, sazan: 2 },
    odulGold: 720,
    odulXp: 85,
  },
  {
    id: "bo_maden",
    baslik: "Demirci Cevher İhtiyacı",
    isteyen: "Demir Usta",
    gerekli: { bakir: 4, kuvars: 2 },
    odulGold: 850,
    odulXp: 95,
  },
  {
    id: "bo_zanaat",
    baslik: "Vadi Şöleni Hazırlığı",
    isteyen: "Hasan Dede",
    gerekli: { ekmek: 2, recel: 1 },
    odulGold: 1050,
    odulXp: 110,
  },
  {
    id: "bo_kraliyet",
    baslik: "Kraliyet Mücevher Siparişi",
    isteyen: "Gezgin Tüccar",
    gerekli: { inci: 2, safir: 1 },
    odulGold: 1450,
    odulXp: 150,
  },
];

export const MUSEUM_ITEM_IDS = [
  "kuvars",
  "altin_cevher",
  "zumrut",
  "safir",
  "inci",
  "mercan",
  "truf",
  "buz_cicegi",
  "istakoz",
  "yayin",
];

export const MUSEUM_MILESTONES = [
  { count: 2, baslik: "Genç Koleksiyoner", odulYazi: "+350 🪙 & 1× 💦 Fıskiye", gold: 350, sprinkler: 1 },
  { count: 5, baslik: "Vadi Arkeoloğu", odulYazi: "+700 🪙, 1× 🍎 Elma Fidanı & 1× 🐝 Kovan", gold: 700, sapling: "elma_agaci", beehive: 1 },
  { count: 8, baslik: "Efsanevi Müze Ustası", odulYazi: "+1.500 🪙 & +150 XP", gold: 1500, xp: 150 },
];

export const MERCHANT_DEALS = [
  {
    id: "indirim_fiskiye",
    ad: "İndirimli Otomatik Fıskiye",
    emoji: "💦",
    fiyat: 95,
    aciklama: "Normalde 140 🪙 — sadece bugün Gezgin Tüccar'da 95 🪙!",
  },
  {
    id: "indirim_elma",
    ad: "İndirimli Elma Fidanı",
    emoji: "🍎",
    fiyat: 185,
    aciklama: "Normalde 260 🪙 — hızlı meyve bahçesi kurmak için fırsat!",
  },
  {
    id: "enerji_iksiri",
    ad: "Vadi Enerji İksiri",
    emoji: "🧪",
    fiyat: 110,
    aciklama: "İçtiğin anda enerjini %100 doldurur ve +20 XP kazandırır!",
  },
  {
    id: "gizemli_sandik",
    ad: "Gizemli Hazine Sandığı",
    emoji: "🎁",
    fiyat: 210,
    aciklama: "İçinden rastgele nadir bir hazine çıkar (Zümrüt, Safir, İnci veya Altın Kavun)!",
  },
];

// Seviyeye göre maksimum çapalanabilir toprak hakkı:
// Lv 1 = 5, Lv 2 = 8 (+3), Lv 3 = 14 (+6), Lv 4 = 23 (+9), Lv 5 = 35 (+12)...
export function getMaxSoilForLevel(level) {
  const L = Math.max(1, Number(level) || 1);
  return 5 + Math.floor((3 * (L - 1) * L) / 2);
}

// Bir sonraki seviye için gereken XP
export function getXpNeededForLevel(level) {
  const L = Math.max(1, Number(level) || 1);
  return 60 + (L - 1) * 45;
}

// Satın alınabilir tarla parselleri (toplam 14x9 = 126 kare)
export const LAND_PARCELS = [
  {
    id: "p_start",
    ad: "Başlangıç Tarlası",
    fiyat: 0,
    minCol: 4,
    maxCol: 8,
    minRow: 8,
    maxRow: 11,
    aciklama: "İlk ekimlerin için hazır 20 karelik verimli toprak.",
  },
  {
    id: "p_east",
    ad: "Doğu Tarlası",
    fiyat: 250,
    minCol: 9,
    maxCol: 13,
    minRow: 8,
    maxRow: 11,
    aciklama: "Pazara yakın 20 karelik güneşli genişleme parseli.",
  },
  {
    id: "p_far_east",
    ad: "Otlak Yanı Bahçesi",
    fiyat: 450,
    minCol: 14,
    maxCol: 17,
    minRow: 8,
    maxRow: 11,
    aciklama: "Hayvan otlağına komşu 16 karelik bereketli bahçe.",
  },
  {
    id: "p_south_west",
    ad: "Güney Ovası",
    fiyat: 600,
    minCol: 4,
    maxCol: 8,
    minRow: 12,
    maxRow: 16,
    aciklama: "25 karelik geniş güney tarım arazisi.",
  },
  {
    id: "p_south_mid",
    ad: "Bereket Parseli",
    fiyat: 850,
    minCol: 9,
    maxCol: 13,
    minRow: 12,
    maxRow: 16,
    aciklama: "Fıskiye düzenleri için ideal 25 karelik merkez parsel.",
  },
  {
    id: "p_lakeside",
    ad: "Göl Kenarı Arazisi",
    fiyat: 1200,
    minCol: 14,
    maxCol: 17,
    minRow: 12,
    maxRow: 16,
    aciklama: "Gölete komşu 20 karelik özel su kenarı toprağı.",
  },
];

export function getParcelAt(r, c) {
  return LAND_PARCELS.find(
    (p) => c >= p.minCol && c <= p.maxCol && r >= p.minRow && r <= p.maxRow
  );
}

export const QUESTS = [
  {
    id: "q_till",
    baslik: "Toprağı Hazırla",
    aciklama: "Çapa ile en az 4 tarla karesini çapala.",
    odul: 80,
    kontrol: (s) => s.stats.tilled >= 4,
    ilerleme: (s) => `${Math.min(4, s.stats.tilled)} / 4`,
  },
  {
    id: "q_plant",
    baslik: "İlk Tohumlar",
    aciklama: "Tarlaya en az 4 tohum ek ve sula.",
    odul: 100,
    kontrol: (s) => s.stats.planted >= 4 && s.stats.watered >= 4,
    ilerleme: (s) => `Ekim ${Math.min(4, s.stats.planted)}/4 • Sulama ${Math.min(4, s.stats.watered)}/4`,
  },
  {
    id: "q_harvest",
    baslik: "İlk Hasat Sevinci",
    aciklama: "Olgunlaşmış en az 3 mahsul hasat et.",
    odul: 150,
    kontrol: (s) => s.stats.harvested >= 3,
    ilerleme: (s) => `${Math.min(3, s.stats.harvested)} / 3`,
  },
  {
    id: "q_animal",
    baslik: "Çiftlik Dostu",
    aciklama: "Pazardan ilk tavuğunu veya ineğini al.",
    odul: 180,
    kontrol: (s) => s.animals.length >= 1,
    ilerleme: (s) => `${Math.min(1, s.animals.length)} / 1`,
  },
  {
    id: "q_sprinkler",
    baslik: "Otomatik Sulama",
    aciklama: "Pazardan bir Fıskiye alıp tarlaya yerleştir.",
    odul: 200,
    kontrol: (s) => s.stats.sprinklersPlaced >= 1,
    ilerleme: (s) => `${Math.min(1, s.stats.sprinklersPlaced)} / 1`,
  },
  {
    id: "q_gold",
    baslik: "Bereketli Tüccar",
    aciklama: "Toplam 1.000 Altın satış geliri elde et.",
    odul: 400,
    kontrol: (s) => s.stats.totalEarned >= 1000,
    ilerleme: (s) => `${Math.min(1000, s.stats.totalEarned)} / 1000 🪙`,
  },
  {
    id: "q_fish",
    baslik: "Göl Balıkçısı",
    aciklama: "Balıkçı iskelesinden en az 3 balık tut.",
    odul: 160,
    kontrol: (s) => (s.stats.fishCaught || 0) >= 3,
    ilerleme: (s) => `${Math.min(3, s.stats.fishCaught || 0)} / 3`,
  },
  {
    id: "q_craft",
    baslik: "Usta Zanaatkar",
    aciklama: "Değirmen Atölyesi'nde en az 2 ürün üret.",
    odul: 220,
    kontrol: (s) => (s.stats.crafted || 0) >= 2,
    ilerleme: (s) => `${Math.min(2, s.stats.crafted || 0)} / 2`,
  },
  {
    id: "q_land",
    baslik: "Toprak Ağası",
    aciklama: "En az 1 yeni tarla parseli satın al.",
    odul: 250,
    kontrol: (s) => (s.unlockedParcels || []).length >= 2,
    ilerleme: (s) => `${Math.max(0, (s.unlockedParcels || []).length - 1)} / 1`,
  },
  {
    id: "q_neighbor",
    baslik: "Sevilen Komşu",
    aciklama: "Komşuların en az 2 isteğini yerine getir.",
    odul: 240,
    kontrol: (s) => (s.stats.requestsFulfilled || 0) >= 2,
    ilerleme: (s) => `${Math.min(2, s.stats.requestsFulfilled || 0)} / 2`,
  },
  {
    id: "q_mine",
    baslik: "Vadi Madencisi",
    aciklama: "Vadi Madeni'nden en az 6 cevher veya taş çıkar.",
    odul: 210,
    kontrol: (s) => (s.stats.mined || 0) >= 6,
    ilerleme: (s) => `${Math.min(6, s.stats.mined || 0)} / 6`,
  },
  {
    id: "q_forage",
    baslik: "Doğa Kaşifi",
    aciklama: "Çayırlardan en az 3 yabani ürün (böğürtlen, çiçek, mantar) topla.",
    odul: 140,
    kontrol: (s) => (s.stats.foraged || 0) >= 3,
    ilerleme: (s) => `${Math.min(3, s.stats.foraged || 0)} / 3`,
  },
  {
    id: "q_beehive",
    baslik: "Bal Üreticisi",
    aciklama: "Tarlana bir Arı Kovanı yerleştir ve bal üret.",
    odul: 230,
    kontrol: (s) => (s.stats.beehivesPlaced || 0) >= 1,
    ilerleme: (s) => `${Math.min(1, s.stats.beehivesPlaced || 0)} / 1`,
  },
  {
    id: "q_dog",
    baslik: "Sadık Dost",
    aciklama: "Çiftlik köpeğin Karabaş'ı en az 2 kez sev.",
    odul: 120,
    kontrol: (s) => (s.stats.dogPetted || 0) >= 2,
    ilerleme: (s) => `${Math.min(2, s.stats.dogPetted || 0)} / 2`,
  },
  {
    id: "q_forest",
    baslik: "Zümrüt Orman Kaşifi",
    aciklama: "Batı Kapısı'ndan geçerek Zümrüt Orman Vadisi'ni keşfet.",
    odul: 160,
    kontrol: (s) => (s.visitedZones || []).includes("forest"),
    ilerleme: (s) => ((s.visitedZones || []).includes("forest") ? "1 / 1" : "0 / 1"),
  },
  {
    id: "q_beach",
    baslik: "Kumsal Gezgini",
    aciklama: "Güney Kapısı'ndan geçerek Güneşli Kumsal Vadisi'ni keşfet.",
    odul: 160,
    kontrol: (s) => (s.visitedZones || []).includes("beach"),
    ilerleme: (s) => ((s.visitedZones || []).includes("beach") ? "1 / 1" : "0 / 1"),
  },
  {
    id: "q_mountain",
    baslik: "Zirve Dağcısı",
    aciklama: "Kuzey Kapısı'ndan geçerek Karlı Zirve Vadisi'ni keşfet.",
    odul: 200,
    kontrol: (s) => (s.visitedZones || []).includes("mountain"),
    ilerleme: (s) => ((s.visitedZones || []).includes("mountain") ? "1 / 1" : "0 / 1"),
  },
];

// Harita kare tipleri:
// grass, path, soil (ekilebilir alan), water, house, house_door, shop, bin, fence, pasture, tree
export function createInitialTiles() {
  const tiles = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    const row = [];
    for (let c = 0; c < MAP_COLS; c++) {
      let type = "grass";

      // Harita çevresi ağaç sınırı
      if (r === 0 || r === MAP_ROWS - 1 || c === 0 || c === MAP_COLS - 1) {
        type = "tree";
      }

      // Çiftlik Evi (sol üst: cols 3..7, rows 2..5)
      if (r >= 2 && r <= 5 && c >= 3 && c <= 7) {
        type = r === 5 && c === 5 ? "house_door" : "house";
      }

      // Nakliye Sandığı (evin hemen sağı: col 8, row 5)
      if (r === 5 && c === 8) {
        type = "bin";
      }

      // Değirmen & Üretim Atölyesi (cols 10..11, rows 2..3)
      if (r >= 2 && r <= 3 && c >= 10 && c <= 11) {
        type = "mill";
      }

      // Pazar Tezgahı (üst orta: cols 13..16, rows 2..3)
      if (r >= 2 && r <= 3 && c >= 13 && c <= 16) {
        type = "shop";
      }

      // Vadi Madeni Girişi (pazarın sağı: cols 18..19, rows 2..3)
      if (r >= 2 && r <= 3 && c >= 18 && c <= 19) {
        type = "mine";
      }

      // Taş yollar
      if (
        (r === 6 && c >= 4 && c <= 18) ||
        (c === 14 && r >= 4 && r <= 6) ||
        (c === 10 && r >= 4 && r <= 6) ||
        (c === 18 && r >= 4 && r <= 6) ||
        (c === 5 && r >= 6 && r <= 8) ||
        (r === 15 && c >= 18 && c <= 20) ||
        (r === 9 && c >= 1 && c <= 3) ||
        (c === 13 && r >= 17 && r <= 18) ||
        (c === 12 && r >= 1 && r <= 6)
      ) {
        type = "path";
      }

      // Kuzey Kapısı -> Karlı Zirve Vadisi (r = 0, cols 11..12)
      if (r === 0 && (c === 11 || c === 12)) {
        type = "gate_mountain";
      }

      // Batı Kapısı -> Zümrüt Orman Vadisi (c = 0, rows 9..10)
      if (c === 0 && (r === 9 || r === 10)) {
        type = "gate_forest";
      }

      // Güney Kapısı -> Güneşli Kumsal Vadisi (r = 19, cols 13..14)
      if (r === MAP_ROWS - 1 && (c === 13 || c === 14)) {
        type = "gate_beach";
      }

      // Geniş Ekilebilir Tarla Alanı (cols 4..17, rows 8..16)
      if (r >= 8 && r <= 16 && c >= 4 && c <= 17) {
        type = "soil";
      }

      // Hayvan Otlağı (sağ üst: cols 20..27, rows 3..10)
      if (r >= 3 && r <= 10 && c >= 20 && c <= 27) {
        const isBorder = r === 3 || r === 10 || c === 20 || c === 27;
        const isGate = (c === 20 && (r === 6 || r === 7));
        type = isBorder && !isGate ? "fence" : "pasture";
      }

      // Gölet (sağ alt: cols 21..26, rows 13..17)
      if (r >= 13 && r <= 17 && c >= 21 && c <= 26) {
        const corner =
          (r === 13 && c === 21) ||
          (r === 13 && c === 26) ||
          (r === 17 && c === 21) ||
          (r === 17 && c === 26);
        if (!corner) type = "water";
      }

      // Balıkçı İskelesi (göletin soluna uzanan ahşap iskele: cols 21..22, row 15)
      if (r === 15 && (c === 21 || c === 22)) {
        type = "pier";
      }

      // Eski / Bereket Serası (sol alt: cols 1..2, rows 13..14)
      if (r >= 13 && r <= 14 && c >= 1 && c <= 2) {
        type = r === 14 && c === 2 ? "greenhouse_door" : "greenhouse_wall";
      }

      // Dekoratif birkaç ağaç
      if (
        (r === 2 && c === 9) ||
        (r === 17 && c === 2) ||
        (r === 11 && c === 2) ||
        (r === 14 && c === 28) ||
        (r === 12 && c === 19)
      ) {
        type = "tree";
      }

      // Başlangıçta hazır 3 küçük yabani ot / çiçek süsü
      const decor =
        type === "grass" && ((r * 13 + c * 7) % 11 === 0)
          ? ((r + c) % 2 === 0 ? "flower_yellow" : "flower_pink")
          : null;

      row.push({
        type,
        decor,
        tilled: false,
        watered: false,
        crop: null, // { id, age }
        sprinkler: false,
        beehive: false,
        hasHoney: false,
        forage: null, // "bogurtlen" | "kir_cicegi" | "mantar" | null
      });
    }
    tiles.push(row);
  }

  // Oyuncuya başlangıçta 2 adet hazır çapalanmış kare bırak (1. seviye 5 hakka kadar çapalabilir)
  tiles[9][5].tilled = true;
  tiles[9][6].tilled = true;

  // Başlangıçta çayırlarda 3 adet yabani ürün ve 2 gizli hazine noktası olsun
  tiles[13][2].forage = "bogurtlen";
  tiles[16][2].forage = "kir_cicegi";
  tiles[11][22].forage = "mantar";
  tiles[12][3].treasure = true;
  tiles[17][19].treasure = true;

  return tiles;
}

export function createForestTiles() {
  const tiles = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    const row = [];
    for (let c = 0; c < MAP_COLS; c++) {
      let type = "grass";

      // Çevre orman sınırı
      if (r === 0 || r === MAP_ROWS - 1 || c === 0 || c === MAP_COLS - 1) {
        type = "tree";
      }

      // Doğu Kapısı -> Bereket Vadisi'ne dönüş (c = 29, rows 9..10)
      if (c === MAP_COLS - 1 && (r === 9 || r === 10)) {
        type = "gate_farm_from_forest";
      }

      // Orman deresi (dikey berrak dere, cols 14..16)
      if (r >= 1 && r <= MAP_ROWS - 2 && c >= 14 && c <= 16) {
        type = "water";
      }

      // Dere üstü ahşap köprü (rows 9..10, cols 14..16)
      if ((r === 9 || r === 10) && c >= 14 && c <= 16) {
        type = "pier";
      }

      // Orman patikası (kapıdan köprüye, Dilek Çeşmesi'ne ve Orman Pazarı'na)
      if (
        (r === 9 && c >= 8 && c <= 13) ||
        (r === 9 && c >= 17 && c <= 28) ||
        (c === 8 && r >= 7 && r <= 9) ||
        (c === 21 && r >= 6 && r <= 9)
      ) {
        type = "path";
      }

      // Dilek Çeşmesi (cols 7..8, rows 5..6)
      if (r >= 5 && r <= 6 && c >= 7 && c <= 8) {
        type = "fountain";
      }

      // Orman Pazarı & Doğa Tezgahı (cols 20..22, rows 4..5)
      if (r >= 4 && r <= 5 && c >= 20 && c <= 22) {
        type = "forest_shop";
      }

      // Sıcak Kamp Ateşi (col 10, row 11)
      if (r === 11 && c === 10) {
        type = "campfire";
      }

      // İç orman ağaç kümeleri
      if (
        type === "grass" &&
        ((r === 3 && (c === 3 || c === 5 || c === 11 || c === 20 || c === 24)) ||
          (r === 6 && (c === 3 || c === 19 || c === 25)) ||
          (r === 13 && (c === 4 || c === 9 || c === 19 || c === 23 || c === 26)) ||
          (r === 16 && (c === 6 || c === 11 || c === 21 || c === 25)))
      ) {
        type = "tree";
      }

      const decor =
        type === "grass" && (r * 11 + c * 5) % 9 === 0
          ? (r + c) % 2 === 0
            ? "flower_yellow"
            : "flower_pink"
          : null;

      row.push({
        type,
        decor,
        tilled: false,
        watered: false,
        crop: null,
        sprinkler: false,
        beehive: false,
        hasHoney: false,
        forage: null,
      });
    }
    tiles.push(row);
  }

  // Başlangıç nadir orman ürünleri
  tiles[4][4].forage = "truf";
  tiles[12][6].forage = "sifali_ot";
  tiles[15][9].forage = "truf";
  tiles[5][22].forage = "mantar";
  tiles[14][21].forage = "sifali_ot";
  tiles[17][24].forage = "bogurtlen";

  return tiles;
}

export function createBeachTiles() {
  const tiles = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    const row = [];
    for (let c = 0; c < MAP_COLS; c++) {
      let type = r >= 12 ? "water" : "sand";

      // Sol ve sağ kayalık/ağaç kenarları + kuzey sınırı
      if (r === 0 || c === 0 || c === MAP_COLS - 1) {
        type = r >= 12 ? "water" : "tree";
      }

      // Kuzey Kapısı -> Bereket Vadisi'ne dönüş (r = 0, cols 13..14)
      if (r === 0 && (c === 13 || c === 14)) {
        type = "gate_farm_from_beach";
      }

      // Kumsal patikası (kapıdan iskeleye ve Kumsal Pazarı'na)
      if (
        ((c === 13 || c === 14) && r >= 1 && r <= 10) ||
        (r === 6 && c >= 15 && c <= 20)
      ) {
        type = "path";
      }

      // Kumsal Pazarı & Balıkçı Tezgahı (cols 19..21, rows 4..5)
      if (r >= 4 && r <= 5 && c >= 19 && c <= 21) {
        type = "beach_shop";
      }

      // Kumsal Deniz Feneri (cols 4..5, rows 2..4)
      if (r >= 2 && r <= 4 && c >= 4 && c <= 5) {
        type = "lighthouse";
      }

      // Uzun Okyanus Balık İskelesi (cols 13..14, rows 11..15)
      if ((c === 13 || c === 14) && r >= 11 && r <= 15) {
        type = "pier";
      }

      // Kıyı ağaçları
      if (
        type === "sand" &&
        ((r === 3 && (c === 4 || c === 9 || c === 20 || c === 25)) ||
          (r === 6 && (c === 6 || c === 23)))
      ) {
        type = "tree";
      }

      row.push({
        type,
        decor: null,
        tilled: false,
        watered: false,
        crop: null,
        sprinkler: false,
        beehive: false,
        hasHoney: false,
        forage: null,
      });
    }
    tiles.push(row);
  }

  // Başlangıç kumsal hazineleri
  tiles[9][5].forage = "inci";
  tiles[10][9].forage = "denizyildizi";
  tiles[8][18].forage = "mercan";
  tiles[10][22].forage = "inci";
  tiles[7][26].forage = "denizyildizi";
  tiles[11][7].forage = "mercan";

  return tiles;
}

export function createMountainTiles() {
  const tiles = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    const row = [];
    for (let c = 0; c < MAP_COLS; c++) {
      let type = "grass";
      if (r === 0 || r === MAP_ROWS - 1 || c === 0 || c === MAP_COLS - 1) {
        type = "tree";
      }
      // Güney Kapısı -> Bereket Vadisi'ne dönüş (r = 19, cols 11..12)
      if (r === MAP_ROWS - 1 && (c === 11 || c === 12)) {
        type = "gate_farm_from_mountain";
      }
      // Taş patika (kapıdan kaplıcaya ve Zirve Pazarı'na)
      if (
        (c === 12 && r >= 10 && r <= 18) ||
        (r === 11 && c >= 6 && c <= 20) ||
        (c === 6 && r >= 6 && r <= 11) ||
        (c === 20 && r >= 6 && r <= 11)
      ) {
        type = "path";
      }
      // Sıcak Kaplıca (cols 10..13, rows 7..9)
      if (r >= 7 && r <= 9 && c >= 10 && c <= 13) {
        type = "hotspring";
      }
      // Zirve Pazarı (cols 5..7, rows 4..5)
      if (r >= 4 && r <= 5 && c >= 5 && c <= 7) {
        type = "mountain_shop";
      }
      // Kristal Mağara / Maden (cols 19..20, rows 4..5)
      if (r >= 4 && r <= 5 && c >= 19 && c <= 20) {
        type = "mine";
      }
      // Karlı çam ağaçları
      if (
        type === "grass" &&
        ((r === 3 && (c === 3 || c === 10 || c === 15 || c === 24)) ||
          (r === 8 && (c === 3 || c === 23 || c === 26)) ||
          (r === 14 && (c === 4 || c === 8 || c === 17 || c === 24)))
      ) {
        type = "tree";
      }
      row.push({
        type,
        decor: null,
        tilled: false,
        watered: false,
        crop: null,
        sprinkler: false,
        beehive: false,
        hasHoney: false,
        forage: null,
      });
    }
    tiles.push(row);
  }
  tiles[6][3].forage = "buz_cicegi";
  tiles[13][6].forage = "safir";
  tiles[15][19].forage = "buz_cicegi";
  tiles[6][24].forage = "safir";
  tiles[16][22].forage = "buz_cicegi";
  return tiles;
}

export function createHouseTiles() {
  const tiles = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    const row = [];
    for (let c = 0; c < MAP_COLS; c++) {
      let type = "void";
      // Evin sıcak iç mekanı (cols 9..20, rows 5..14)
      if (r >= 5 && r <= 14 && c >= 9 && c <= 20) {
        const isWall = r === 5 || r === 14 || c === 9 || c === 20;
        type = isWall ? "wall" : "wood_floor";
      }
      // Çıkış kapısı paspası (alt orta: r=14, cols 14..15)
      if (r === 14 && (c === 14 || c === 15)) {
        type = "gate_farm_from_house";
      }
      // Yatak (sol üst: cols 10..11, rows 6..7)
      if ((r === 6 || r === 7) && (c === 10 || c === 11)) {
        type = "bed";
      }
      // Mutfak Ocağı & Tezgah (sağ üst: cols 17..19, row 6)
      if (r === 6 && c >= 17 && c <= 19) {
        type = "stove";
      }
      // Retro Vadi TV (hava durumu & şans tahmini: col 13, row 6)
      if (r === 6 && c === 13) {
        type = "tv";
      }
      row.push({
        type,
        decor: null,
        tilled: false,
        watered: false,
        crop: null,
        sprinkler: false,
        beehive: false,
        hasHoney: false,
        forage: null,
      });
    }
    tiles.push(row);
  }
  return tiles;
}

export function createGreenhouseTiles() {
  const tiles = [];
  for (let r = 0; r < MAP_ROWS; r++) {
    const row = [];
    for (let c = 0; c < MAP_COLS; c++) {
      let type = "void";
      if (r >= 5 && r <= 14 && c >= 9 && c <= 20) {
        const isWall = r === 5 || r === 14 || c === 9 || c === 20;
        type = isWall ? "wall" : "path";
      }
      // Ortada 6x6 = 36 karelik 2× hızlı sera toprağı (cols 12..17, rows 7..12)
      if (r >= 7 && r <= 12 && c >= 12 && c <= 17) {
        type = "soil";
      }
      // Çıkış kapısı (alt orta)
      if (r === 14 && (c === 14 || c === 15)) {
        type = "gate_farm_from_greenhouse";
      }
      row.push({
        type,
        decor: null,
        tilled: type === "soil",
        watered: false,
        crop: null,
        sprinkler: false,
        beehive: false,
        hasHoney: false,
        forage: null,
      });
    }
    tiles.push(row);
  }
  return tiles;
}

export function isTileSolid(tile) {
  if (!tile) return true;
  return (
    tile.type === "tree" ||
    tile.type === "water" ||
    tile.type === "house" ||
    tile.type === "greenhouse_wall" ||
    tile.type === "shop" ||
    tile.type === "forest_shop" ||
    tile.type === "beach_shop" ||
    tile.type === "mountain_shop" ||
    tile.type === "mill" ||
    tile.type === "mine" ||
    tile.type === "fountain" ||
    tile.type === "hotspring" ||
    tile.type === "campfire" ||
    tile.type === "lighthouse" ||
    tile.type === "void" ||
    tile.type === "wall" ||
    tile.type === "bed" ||
    tile.type === "stove" ||
    tile.type === "tv" ||
    tile.type === "bin" ||
    tile.type === "fence"
  );
}
