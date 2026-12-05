import {
  ANIMAL_PRODUCTS,
  ARTISAN_RECIPES,
  COOKING_RECIPES,
  CROPS,
  FISH_TYPES,
  FORAGE_ITEMS,
  MINERALS,
  TILE_SIZE,
} from "./constants";

export const NPC_DEFS = [
  {
    id: "ayse",
    ad: "Ayşe Teyze",
    rol: "Fırıncı Komşu",
    emoji: "👩‍🍳",
    sacRenk: "#8a5a44",
    kiyafetRenk: "#d96b6b",
    onlukRenk: "#fff8eb",
    homeX: 11.5 * TILE_SIZE,
    homeY: 6.3 * TILE_SIZE,
    minX: 9.5 * TILE_SIZE,
    maxX: 14.5 * TILE_SIZE,
    minY: 5.8 * TILE_SIZE,
    maxY: 6.8 * TILE_SIZE,
    sevdikleri: ["bugday", "havuc", "yumurta", "balkabagi"],
    sohbetler: [
      "Günaydın evladım! Fırından mis gibi ekmek kokusu geliyor, tarlan çok bereketli görünüyor.",
      "Çiftlik işi sabır ister ama toprağa emek verirsen seni asla yarı yolda bırakmaz.",
      "Eğer nakliye sandığına ürün koyarsan gece kasabadan gelip hepsini topluyoruz, haberin olsun!",
    ],
    yagmurSohbeti: "Yağmur yağıyor ne güzel! Bugün tarlaları sulamakla uğraşmana gerek kalmadı.",
    istekMetinleri: {
      bugday: "Sabah sıcak köy ekmeği yapacağım ama unum azaldı. Bana taze Buğday getirebilir misin?",
      havuc: "Torunlara havuçlu kek sözü verdim, elinde taze Havuç varsa çok makbule geçer!",
      yumurta: "Fırındaki börekler için köy yumurtasına ihtiyacım var, senden alabilir miyim?",
      balkabagi: "Kışlık kabak tatlısı hazırlıyorum, taze Balkabağı getirirsen bol altın veririm!",
    },
    tesekkur: "Ellerine sağlık evladım, ne kadar taze! İşte hakkın olan altınlar, görüşmek üzere!",
  },
  {
    id: "demir",
    ad: "Demir Usta",
    rol: "Marangoz & Komşu",
    emoji: "🧔",
    sacRenk: "#3d2b1f",
    kiyafetRenk: "#4a7856",
    onlukRenk: "#7d4c24",
    homeX: 18.2 * TILE_SIZE,
    homeY: 6.5 * TILE_SIZE,
    minX: 16.5 * TILE_SIZE,
    maxX: 19.2 * TILE_SIZE,
    minY: 5.5 * TILE_SIZE,
    maxY: 8.5 * TILE_SIZE,
    sevdikleri: ["havuc", "domates", "sut", "bugday"],
    sohbetler: [
      "Selam komşu! Ahırın çitlerini sağlam yaptım, hayvanların gönül rahatlığıyla otlayabilir.",
      "Yeni araziler satın aldıkça çiftliğin gerçek bir bereket vadisine dönüşecek.",
      "Pazardaki Bakır Sulama Kabı'nı alırsan tek seferde 3 kareyi sulayabilirsin, benden söylemesi!",
    ],
    yagmurSohbeti: "Yağmurda odun kesilmez, ben de biraz nefeslenip çay içiyorum.",
    istekMetinleri: {
      havuc: "Öğle yemeği için güveç yapacağım, birkaç taze Havuç getirebilir misin?",
      domates: "Bahçedeki işten acıktım, güzel bir menemen için taze Domates lazım!",
      sut: "Atölyede çalışırken buz gibi çiftlik sütü iyi giderdi, elinde Süt var mı?",
      bugday: "Atölye kapısına saman balyası lazım, bana biraz Buğday ayırabilir misin?",
    },
    tesekkur: "Sağ olasın komşu! Tam aradığım kalite, emeğinin karşılığı fazlasıyla senin olsun!",
  },
  {
    id: "elif",
    ad: "Elif",
    rol: "Botanikçi & Gezgin",
    emoji: "👩‍🌾",
    sacRenk: "#b55d2c",
    kiyafetRenk: "#5b8fd9",
    onlukRenk: "#d4eefc",
    homeX: 18.5 * TILE_SIZE,
    homeY: 13.5 * TILE_SIZE,
    minX: 18.0 * TILE_SIZE,
    maxX: 20.2 * TILE_SIZE,
    minY: 12.2 * TILE_SIZE,
    maxY: 15.5 * TILE_SIZE,
    sevdikleri: ["cilek", "kavun", "domates", "havuc"],
    sohbetler: [
      "Merhaba! Göl kenarındaki nilüferleri inceliyordum, bu vadinin toprağı gerçekten çok verimli.",
      "Her gün pazarda bir mahsul %35 primli satılıyor, satış yapmadan önce mutlaka kontrol et!",
      "Fıskiyeler tarlayı senin yerine suluyor, seviye atladıkça çok işine yarayacak.",
    ],
    yagmurSohbeti: "Yağmur damlalarının göletteki sesi o kadar huzurlu ki...",
    istekMetinleri: {
      cilek: "Vadi bitkileri günlüğüm için taze Çilek örneği arıyorum, bana getirebilir misin?",
      kavun: "Altın Kavun yetiştirdiğini duydum! Bir tanesini incelemek için satın alabilir miyim?",
      domates: "Doğal tohum analizi yapıyorum, elinde taze Domates varsa paylaşır mısın?",
      havuc: "Toprak mineral ölçümü için taze Havuç lazım, karşılığını fazlasıyla öderim!",
    },
    tesekkur: "Harika görünüyor, çok teşekkür ederim! Araştırmamda çok işime yarayacak!",
  },
  {
    id: "hasan",
    ad: "Hasan Dede",
    rol: "Vadi Bilgesi",
    emoji: "👴",
    sacRenk: "#d9dce0",
    kiyafetRenk: "#7c5cbf",
    onlukRenk: "#ede4ff",
    homeX: 6.8 * TILE_SIZE,
    homeY: 6.4 * TILE_SIZE,
    minX: 4.5 * TILE_SIZE,
    maxX: 8.8 * TILE_SIZE,
    minY: 6.1 * TILE_SIZE,
    maxY: 7.1 * TILE_SIZE,
    sevdikleri: ["bugday", "domates", "yumurta", "balkabagi"],
    sohbetler: [
      "Hoş geldin genç çiftçi! Evinin önünden geçerken bir hal hatır sorayım dedim.",
      "1. seviyede 5 toprakla başlarsın ama hasat edip seviye atladıkça toprağın hızla büyür.",
      "Yorulduğunda evinin kapısına gelip dinlenmeyi unutma, yeni gün yeni bereket getirir.",
    ],
    yagmurSohbeti: "Rahmet yağıyor, toprağın yüzü gülüyor bugün!",
    istekMetinleri: {
      bugday: "Eski günler hatırına tarhana çorbası yapacağım, bana biraz Buğday getirebilir misin?",
      domates: "Yazdan kalma bir salata canım çekti, taze Domatesin varsa alayım evlat.",
      yumurta: "Sabah kahvaltısına taze köy yumurtası iyi giderdi, elinde var mı?",
      balkabagi: "Komşularla paylaşmak için Balkabağı çorbası yapacağım, yardımcı olur musun?",
    },
    tesekkur: "Berhudar ol evladım! Senin gibi çalışkan bir komşumuz olduğu için çok şanslıyız.",
  },
  {
    id: "ozan",
    zone: "forest",
    ad: "Bilge Ozan",
    rol: "Orman Korucusu",
    emoji: "🧙‍♂️",
    sacRenk: "#5e432c",
    kiyafetRenk: "#2f7a47",
    onlukRenk: "#c8e6b8",
    homeX: 11.2 * TILE_SIZE,
    homeY: 8.6 * TILE_SIZE,
    minX: 9.2 * TILE_SIZE,
    maxX: 12.8 * TILE_SIZE,
    minY: 7.5 * TILE_SIZE,
    maxY: 10.2 * TILE_SIZE,
    sevdikleri: ["truf", "sifali_ot", "mantar", "bal"],
    sohbetler: [
      "Zümrüt Ormanı'na hoş geldin! Çam ağaçlarının gölgesinde her sabah nadir Trüf Mantarı biter.",
      "Yorulduysan kamp ateşinin yanında biraz dinlen, ya da Dilek Çeşmesi'nden şans dile!",
      "Orman Pazarı'ndan topladıklarını hemen satabilir, çiftlik tohumlarını da buradan alabilirsin.",
    ],
    yagmurSohbeti: "Yağmur sonrası ormanda mantarlar coşar, gözünü dört aç!",
    istekMetinleri: {
      truf: "Orman çorbası için taze Trüf Mantarı arıyorum, bana getirir misin?",
      sifali_ot: "Şifalı çay hazırlıyorum, elinde Altın Şifalı Ot varsa paylaşır mısın?",
      mantar: "Akşam ateşte közlemek için Orman Mantarı lazım!",
    },
    tesekkur: "Doğanın bereketi seninle olsun dostum, çok teşekkür ederim!",
  },
  {
    id: "mert",
    zone: "beach",
    ad: "Kaptan Mert",
    rol: "Kumsal Balıkçısı",
    emoji: "⚓",
    sacRenk: "#2d3a4a",
    kiyafetRenk: "#2b6cb0",
    onlukRenk: "#f5e6c8",
    homeX: 16.2 * TILE_SIZE,
    homeY: 7.4 * TILE_SIZE,
    minX: 15.0 * TILE_SIZE,
    maxX: 18.5 * TILE_SIZE,
    minY: 6.5 * TILE_SIZE,
    maxY: 9.2 * TILE_SIZE,
    sevdikleri: ["inci", "mercan", "levrek", "istakoz"],
    sohbetler: [
      "Ahoy çiftçi! Güneşli Kumsal'da sabah dalgaları kıyıya inci ve mercan bırakır.",
      "Uzun okyanus iskelesinden olta atmayı dene, buranın balıkları çok bereketli!",
      "Kumsal Pazarı'nda deniz hazinelerini anında altına çevirebilirsin.",
    ],
    yagmurSohbeti: "Deniz biraz dalgalı ama gerçek denizci yağmurdan korkmaz!",
    istekMetinleri: {
      inci: "Koleksiyonum için parlak bir Okyanus İncisi arıyorum, elinde var mı?",
      mercan: "Deniz fenerini süslemek için Kırmızı Mercan getirir misin?",
      levrek: "Akşam ızgara yapacağım, taze Göl Levreği varsa çok sevinirim!",
    },
    tesekkur: "Harikasın tayfa! Rüzgarın hep arkandan essin!",
  },
];

export function getItemInfo(itemId) {
  if (CROPS[itemId]) return CROPS[itemId];
  if (ANIMAL_PRODUCTS[itemId]) return ANIMAL_PRODUCTS[itemId];
  if (FISH_TYPES[itemId]) return FISH_TYPES[itemId];
  if (ARTISAN_RECIPES[itemId]) return ARTISAN_RECIPES[itemId];
  if (COOKING_RECIPES[itemId]) return COOKING_RECIPES[itemId];
  if (MINERALS[itemId]) return MINERALS[itemId];
  if (FORAGE_ITEMS[itemId]) return FORAGE_ITEMS[itemId];
  return null;
}

export function createInitialNpcs() {
  return NPC_DEFS.map((def) => ({
    id: def.id,
    x: def.homeX,
    y: def.homeY,
    vx: 0,
    vy: 0,
    dir: "down",
    moveTimer: 1.2 + Math.random() * 2,
    friendship: 0, // 0..5 kalp
    talkedToday: false,
    request: null, // { itemId, qty, rewardGold, rewardXp, completed }
  }));
}

// Gün başında 1-2 komşuya oyuncunun seviyesine uygun makul bir istek oluşturur
export function generateDailyRequests(npcs, level = 1, hasAnimals = false) {
  const availableItemsByLevel = ["bugday", "havuc"];
  if (level >= 2) availableItemsByLevel.push("domates", "cilek");
  if (level >= 3) availableItemsByLevel.push("balkabagi");
  if (level >= 4) availableItemsByLevel.push("kavun");
  if (hasAnimals) availableItemsByLevel.push("yumurta", "sut");

  // Rastgele 2 komşuyu seç
  const indices = npcs.map((_, i) => i).sort(() => Math.random() - 0.5);
  const chosen = new Set(indices.slice(0, 2));

  return npcs.map((npc, idx) => {
    const def = NPC_DEFS.find((d) => d.id === npc.id);
    if (!chosen.has(idx) || !def) {
      return { ...npc, talkedToday: false, request: null };
    }

    const candidates = def.sevdikleri.filter((id) => availableItemsByLevel.includes(id));
    const pool = candidates.length > 0 ? candidates : ["bugday", "havuc"];
    const itemId = pool[Math.floor(Math.random() * pool.length)];
    const info = getItemInfo(itemId);
    const qty = itemId === "kavun" || itemId === "balkabagi" ? 1 : level >= 2 ? 2 : 1;
    const basePrice = info?.satisFiyat || 35;
    // Komşu istekleri normal pazardan %60 daha kârlı + ekstra XP!
    const rewardGold = Math.round(basePrice * qty * 1.6) + 25;
    const rewardXp = 25 + qty * 10;

    return {
      ...npc,
      talkedToday: false,
      request: {
        itemId,
        qty,
        rewardGold,
        rewardXp,
        completed: false,
      },
    };
  });
}
