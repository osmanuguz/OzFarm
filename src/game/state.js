import {
  ANIMAL_PRODUCTS,
  ANIMAL_TYPES,
  ARTISAN_RECIPES,
  COOKING_RECIPES,
  CROPS,
  FISH_TYPES,
  FORAGE_ITEMS,
  MAP_COLS,
  MAP_ROWS,
  MINERALS,
  QUESTS,
  SEASONS,
  TILE_SIZE,
  createBeachTiles,
  createForestTiles,
  createGreenhouseTiles,
  createHouseTiles,
  createInitialTiles,
  createMountainTiles,
  getMaxSoilForLevel,
  getXpNeededForLevel,
  isFestivalDay,
} from "./constants";
import { createInitialNpcs, generateDailyRequests } from "./npcs";

export const SAVE_KEY = "ozfarm_save_v2";

export function hasSavedGame() {
  try {
    return Boolean(localStorage.getItem(SAVE_KEY));
  } catch {
    return false;
  }
}

export function createInitialState(farmerName = "Çiftçi", shirtColor = "#d9534f") {
  const cropKeys = Object.keys(CROPS);
  return {
    farmerName: farmerName || "Çiftçi",
    shirtColor: shirtColor || "#d9534f",
    day: 1,
    seasonIndex: 0,
    minutes: 360, // 06:00
    weather: "gunesli", // gunesli | bulutlu | yagmurlu
    tomorrowWeather: "bulutlu",
    dailyLuck: "normal", // normal | sansli | bereketli
    currentZone: "farm", // farm | forest | beach
    visitedZones: ["farm"],
    wishedToday: false,
    campRestedToday: false,
    hotspringUsedToday: false,
    festivalDoneToday: false,
    trophies: 0,
    partnerId: null,
    gold: 160,
    level: 1,
    xp: 0,
    unlockedParcels: ["p_start"],
    energy: 100,
    maxEnergy: 100,
    water: 12,
    maxWater: 12,
    selectedSlot: 0,
    bonusCropId: cropKeys[0],
    player: {
      x: 5.5 * TILE_SIZE,
      y: 6.5 * TILE_SIZE,
      dir: "down", // up | down | left | right
      step: 0,
    },
    tiles: createInitialTiles(),
    forestTiles: createForestTiles(),
    beachTiles: createBeachTiles(),
    mountainTiles: createMountainTiles(),
    houseTiles: createHouseTiles(),
    greenhouseTiles: createGreenhouseTiles(),
    greenhouseRepaired: false,
    houseDecor: {
      hali: false,
      bitki: false,
      tablo: false,
      somine: false,
      koltuk: false,
      kitaplik: false,
      kupa_rafi: false,
    },
    seeds: {
      bugday: 6,
      havuc: 2,
      domates: 0,
      cilek: 0,
      balkabagi: 0,
      kavun: 0,
      misir: 0,
      aycicegi: 0,
      uzum: 0,
      yildiz_meyvesi: 0,
    },
    produce: {
      bugday: 0,
      havuc: 0,
      domates: 0,
      cilek: 0,
      balkabagi: 0,
      kavun: 0,
      misir: 0,
      aycicegi: 0,
      uzum: 0,
      yildiz_meyvesi: 0,
      yumurta: 0,
      sut: 0,
      yun: 0,
      bal: 0,
      tuy: 0,
      keci_sutu: 0,
      alabalik: 0,
      sazan: 0,
      levrek: 0,
      istakoz: 0,
      yayin: 0,
      ekmek: 0,
      salca: 0,
      recel: 0,
      peynir: 0,
      tatli: 0,
      serbet: 0,
      balli_corek: 0,
      yun_kazak: 0,
      zumrut_yuzuk: 0,
      truf_corba: 0,
      inci_kolye: 0,
      tuy_yastik: 0,
      safir_tac: 0,
      aycicek_yagi: 0,
      uzum_sirasi: 0,
      yildiz_iksiri: 0,
      tas: 0,
      bakir: 0,
      kuvars: 0,
      altin_cevher: 0,
      zumrut: 0,
      bogurtlen: 0,
      kir_cicegi: 0,
      mantar: 0,
      truf: 0,
      sifali_ot: 0,
      inci: 0,
      denizyildizi: 0,
      mercan: 0,
      buz_cicegi: 0,
      safir: 0,
      elma: 0,
      kiraz: 0,
      omlet: 0,
      havuc_kek: 0,
      balik_izgara: 0,
      menemen: 0,
      orman_guvec: 0,
    },
    discovered: [],
    museumDonations: [],
    museumClaimed: [],
    sprinklers: 0,
    beehives: 0,
    fertilizers: 0,
    lanterns: 0,
    scarecrows: 0,
    saplings: { elma_agaci: 0, kiraz_agaci: 0 },
    maxMineFloor: 1,
    pet: {
      name: "Karabaş",
      x: 3.4 * TILE_SIZE,
      y: 6.4 * TILE_SIZE,
      vx: 0,
      vy: 0,
      dir: "right",
      pettedToday: false,
      giftFoundToday: false,
    },
    upgrades: {
      bot: false,
      sulama2: false,
      enerji2: false,
      at: false,
      yardimci: false,
      altin_anit: false,
    },
    skills: {
      toprak_ustasi: false,
      gol_efsanesi: false,
      maden_kasifi: false,
      zanaat_dehasi: false,
    },
    ridingHorse: false,
    animals: [], // { id, type, name, x, y, vx, vy, hasProduct, pettedToday }
    npcs: generateDailyRequests(createInitialNpcs(), 1, false),
    shippingBin: {}, // { itemId: qty }
    completedQuests: [],
    completedBoardOrders: [],
    stats: {
      tilled: 0,
      planted: 0,
      watered: 0,
      harvested: 0,
      sprinklersPlaced: 0,
      totalEarned: 0,
      fishCaught: 0,
      crafted: 0,
      requestsFulfilled: 0,
      mined: 0,
      foraged: 0,
      beehivesPlaced: 0,
      dogPetted: 0,
      goldQuality: 0,
    },
  };
}

export function loadSavedState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.tiles) || parsed.tiles.length !== MAP_ROWS) {
      return createInitialState();
    }
    // Eski kayıtlara yeni harita mekanlarını (Değirmen, Maden & Balıkçı İskelesi) sorunsuz yansıt
    let existingForage = 0;
    const migratedTiles = parsed.tiles.map((row, r) =>
      row.map((cell, c) => {
        if (cell.forage) existingForage += 1;
        const base = {
          beehive: false,
          hasHoney: false,
          forage: null,
          ...cell,
        };
        if (r >= 2 && r <= 3 && c >= 10 && c <= 11) return { ...base, type: "mill" };
        if (r >= 2 && r <= 3 && c >= 18 && c <= 19) return { ...base, type: "mine" };
        if (r === 15 && (c === 21 || c === 22)) return { ...base, type: "pier" };
        if (r >= 13 && r <= 14 && c >= 1 && c <= 2) {
          return { ...base, type: r === 14 && c === 2 ? "greenhouse_door" : "greenhouse_wall", forage: null };
        }
        if (c === 0 && (r === 9 || r === 10)) return { ...base, type: "gate_forest" };
        if (r === MAP_ROWS - 1 && (c === 13 || c === 14)) return { ...base, type: "gate_beach" };
        if (r === 0 && (c === 11 || c === 12)) return { ...base, type: "gate_mountain" };
        if (
          (c === 10 && r >= 4 && r <= 6) ||
          (c === 18 && r >= 4 && r <= 6) ||
          (r === 15 && c >= 18 && c <= 20) ||
          (r === 9 && c >= 1 && c <= 3) ||
          (c === 13 && r >= 17 && r <= 18) ||
          (c === 12 && r >= 1 && r <= 6)
        ) {
          return { ...base, type: "path" };
        }
        if (r === 2 && c === 9) return { ...base, type: "tree" };
        return base;
      })
    );
    if (existingForage === 0) {
      if (migratedTiles[13]?.[2]?.type === "grass") migratedTiles[13][2].forage = "bogurtlen";
      if (migratedTiles[16]?.[2]?.type === "grass") migratedTiles[16][2].forage = "kir_cicegi";
      if (migratedTiles[11]?.[22]?.type === "grass") migratedTiles[11][22].forage = "mantar";
    }

    const initial = createInitialState();

    // Orman ve Kumsal haritalarına yeni market/kamp ateşi/fener göçü
    const migratedForest = (
      Array.isArray(parsed.forestTiles) && parsed.forestTiles.length === MAP_ROWS
        ? parsed.forestTiles
        : createForestTiles()
    ).map((row, r) =>
      row.map((cell, c) => {
        if (r >= 4 && r <= 5 && c >= 20 && c <= 22) return { ...cell, type: "forest_shop", forage: null };
        if (r === 11 && c === 10) return { ...cell, type: "campfire", forage: null };
        if (c === 21 && r >= 6 && r <= 9) return { ...cell, type: "path", forage: null };
        return cell;
      })
    );

    const migratedBeach = (
      Array.isArray(parsed.beachTiles) && parsed.beachTiles.length === MAP_ROWS
        ? parsed.beachTiles
        : createBeachTiles()
    ).map((row, r) =>
      row.map((cell, c) => {
        if (r >= 4 && r <= 5 && c >= 19 && c <= 21) return { ...cell, type: "beach_shop", forage: null };
        if (r >= 2 && r <= 4 && c >= 4 && c <= 5) return { ...cell, type: "lighthouse", forage: null };
        if (r === 6 && c >= 15 && c <= 20) return { ...cell, type: "path", forage: null };
        return cell;
      })
    );

    // Yeni vadi NPC'lerini (Bilge Ozan & Kaptan Mert) mevcut kayıtlı NPC listesine ekle
    const baseNpcs = Array.isArray(parsed.npcs) && parsed.npcs.length > 0
      ? parsed.npcs
      : generateDailyRequests(createInitialNpcs(), Math.max(1, Number(parsed.level) || 1), (parsed.animals || []).length > 0);
    const defaultNpcs = createInitialNpcs();
    const existingIds = new Set(baseNpcs.map((n) => n.id));
    const mergedNpcs = [...baseNpcs, ...defaultNpcs.filter((n) => !existingIds.has(n.id))].map((n) =>
      n.id === "hasan" && n.x < 7.2 * TILE_SIZE
        ? { ...n, x: 8.6 * TILE_SIZE, y: 6.9 * TILE_SIZE }
        : n
    );

    return {
      ...initial,
      ...parsed,
      farmerName: parsed.farmerName || "Çiftçi",
      shirtColor: parsed.shirtColor || "#d9534f",
      tiles: migratedTiles,
      forestTiles: migratedForest,
      beachTiles: migratedBeach,
      mountainTiles: Array.isArray(parsed.mountainTiles) && parsed.mountainTiles.length === MAP_ROWS
        ? parsed.mountainTiles
        : createMountainTiles(),
      houseTiles: createHouseTiles(),
      greenhouseTiles: Array.isArray(parsed.greenhouseTiles) && parsed.greenhouseTiles.length === MAP_ROWS
        ? parsed.greenhouseTiles
        : createGreenhouseTiles(),
      greenhouseRepaired: Boolean(parsed.greenhouseRepaired),
      hotspringUsedToday: Boolean(parsed.hotspringUsedToday),
      festivalDoneToday: Boolean(parsed.festivalDoneToday),
      trophies: Math.max(0, Number(parsed.trophies) || 0),
      partnerId: parsed.partnerId || null,
      houseDecor: { ...initial.houseDecor, ...(parsed.houseDecor || {}) },
      currentZone: parsed.currentZone || "farm",
      visitedZones: Array.isArray(parsed.visitedZones) && parsed.visitedZones.length > 0
        ? parsed.visitedZones
        : ["farm"],
      wishedToday: Boolean(parsed.wishedToday),
      campRestedToday: Boolean(parsed.campRestedToday),
      level: Math.max(1, Number(parsed.level) || 1),
      xp: Math.max(0, Number(parsed.xp) || 0),
      beehives: Math.max(0, Number(parsed.beehives) || 0),
      fertilizers: Math.max(0, Number(parsed.fertilizers) || 0),
      lanterns: Math.max(0, Number(parsed.lanterns) || 0),
      scarecrows: Math.max(0, Number(parsed.scarecrows) || 0),
      saplings: { ...initial.saplings, ...(parsed.saplings || {}) },
      maxMineFloor: Math.max(1, Number(parsed.maxMineFloor) || 1),
      pet: parsed.pet ? { ...initial.pet, ...parsed.pet } : initial.pet,
      discovered: Array.isArray(parsed.discovered) ? parsed.discovered : [],
      museumDonations: Array.isArray(parsed.museumDonations) ? parsed.museumDonations : [],
      museumClaimed: Array.isArray(parsed.museumClaimed) ? parsed.museumClaimed : [],
      completedBoardOrders: Array.isArray(parsed.completedBoardOrders) ? parsed.completedBoardOrders : [],
      unlockedParcels: Array.isArray(parsed.unlockedParcels) && parsed.unlockedParcels.length > 0
        ? parsed.unlockedParcels
        : ["p_start"],
      npcs: mergedNpcs,
      seeds: { ...initial.seeds, ...(parsed.seeds || {}) },
      produce: { ...initial.produce, ...(parsed.produce || {}) },
      upgrades: { ...initial.upgrades, ...(parsed.upgrades || {}) },
      skills: { ...initial.skills, ...(parsed.skills || {}) },
      stats: { ...initial.stats, ...(parsed.stats || {}) },
    };
  } catch {
    return createInitialState();
  }
}

export function saveGameState(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    // Depolama doluysa sessizce geç
  }
}

export function countTilledTiles(tiles) {
  let total = 0;
  for (let r = 0; r < tiles.length; r++) {
    for (let c = 0; c < tiles[r].length; c++) {
      if (tiles[r][c].tilled) total += 1;
    }
  }
  return total;
}

export function applyXp(draft, amount) {
  if (!amount || amount <= 0) return { leveledUp: false, newLevel: draft.level };
  draft.xp = (draft.xp || 0) + amount;
  let leveledUp = false;
  while (draft.xp >= getXpNeededForLevel(draft.level)) {
    draft.xp -= getXpNeededForLevel(draft.level);
    draft.level += 1;
    leveledUp = true;
  }
  return {
    leveledUp,
    newLevel: draft.level,
    newMaxSoil: getMaxSoilForLevel(draft.level),
  };
}

export function markDiscovered(draft, itemId) {
  if (!itemId) return;
  if (!Array.isArray(draft.discovered)) draft.discovered = [];
  if (!draft.discovered.includes(itemId)) {
    draft.discovered = [...draft.discovered, itemId];
  }
}

export function getSellPrice(itemId, bonusCropId, isFestival = false, skills = null) {
  let price = 10;
  if (CROPS[itemId]) {
    const base = CROPS[itemId].satisFiyat;
    price = itemId === bonusCropId ? Math.round(base * 1.35) : base;
    if (skills?.toprak_ustasi) price = Math.round(price * 1.2);
  } else if (ANIMAL_PRODUCTS[itemId]) {
    price = ANIMAL_PRODUCTS[itemId].satisFiyat;
  } else if (FISH_TYPES[itemId]) {
    price = FISH_TYPES[itemId].satisFiyat;
    if (skills?.gol_efsanesi) price = Math.round(price * 1.2);
  } else if (ARTISAN_RECIPES[itemId]) {
    price = ARTISAN_RECIPES[itemId].satisFiyat;
    if (skills?.zanaat_dehasi) price = Math.round(price * 1.25);
  } else if (COOKING_RECIPES[itemId]) {
    price = COOKING_RECIPES[itemId].satisFiyat;
    if (skills?.zanaat_dehasi) price = Math.round(price * 1.25);
  } else if (MINERALS[itemId]) {
    price = MINERALS[itemId].satisFiyat;
  } else if (FORAGE_ITEMS[itemId]) {
    price = FORAGE_ITEMS[itemId].satisFiyat;
  }
  return isFestival ? Math.round(price * 1.25) : price;
}

export function advanceDay(prev) {
  const nextDay = prev.day + 1;
  const nextSeasonIndex = Math.floor((nextDay - 1) / 7) % SEASONS.length;

  // Hava durumu: önceden tahmin edilen yarının havası bugün olur, yeni yarın havası belirlenir
  const rollWeather = () => {
    const r = Math.random();
    return r < 0.28 ? "yagmurlu" : r < 0.52 ? "bulutlu" : "gunesli";
  };
  const nextWeather = prev.tomorrowWeather || rollWeather();
  const nextTomorrowWeather = rollWeather();
  const luckRoll = Math.random();
  const nextLuck = luckRoll < 0.22 ? "bereketli" : luckRoll < 0.55 ? "sansli" : "normal";

  // Nakliye sandığındaki ürünleri sat
  const wasFestival = isFestivalDay(prev.day);
  let binEarned = 0;
  let binCount = 0;
  const soldItems = [];
  for (const [itemId, qty] of Object.entries(prev.shippingBin || {})) {
    if (qty > 0) {
      const unit = getSellPrice(itemId, prev.bonusCropId, wasFestival);
      const total = unit * qty;
      binEarned += total;
      binCount += qty;
      soldItems.push({ itemId, qty, total });
    }
  }

  // Tarlaları büyüt
  let grownCount = 0;
  let readyCount = 0;
  const nextTiles = prev.tiles.map((row) =>
    row.map((cell) => ({
      ...cell,
      crop: cell.crop ? { ...cell.crop } : null,
      fruitTree: cell.fruitTree ? { ...cell.fruitTree } : null,
    }))
  );

  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      const cell = nextTiles[r][c];
      if (cell.fruitTree) {
        cell.fruitTree.age += 1;
        if (cell.fruitTree.age >= 3 && (cell.fruitTree.age - 3) % 2 === 0) {
          cell.fruitTree.hasFruit = true;
        }
      }
      if (cell.crop && cell.watered) {
        const cropDef = CROPS[cell.crop.id];
        if (cropDef && cell.crop.age < cropDef.gun) {
          const growthStep = cell.fertilized ? 2 : 1;
          cell.crop.age = Math.min(cropDef.gun, cell.crop.age + growthStep);
          grownCount += 1;
          if (cell.crop.age >= cropDef.gun) readyCount += 1;
        }
      }
      // Ertesi sabah sulamayı sıfırla (yağmurluysa otomatik sulansın!)
      cell.watered = cell.tilled && nextWeather === "yagmurlu";
    }
  }

  // Fıskiyelerin etrafındaki 8 kareyi otomatik sula
  let sprinklerWatered = 0;
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      if (nextTiles[r][c].sprinkler) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < MAP_ROWS && nc >= 0 && nc < MAP_COLS) {
              if (nextTiles[nr][nc].tilled && !nextTiles[nr][nc].watered) {
                nextTiles[nr][nc].watered = true;
                sprinklerWatered += 1;
              }
            }
          }
        }
      }
    }
  }

  // Arı kovanları her sabah bal üretsin & çayırlarda yeni yabani ürünler çıksın
  let honeyReady = 0;
  let currentForageCount = 0;
  const grassSpots = [];
  for (let r = 1; r < MAP_ROWS - 1; r++) {
    for (let c = 1; c < MAP_COLS - 1; c++) {
      const cell = nextTiles[r][c];
      if (cell.beehive) {
        cell.hasHoney = true;
        honeyReady += 1;
      }
      if (cell.forage) currentForageCount += 1;
      if (cell.type === "grass" && !cell.forage && !cell.decor) {
        grassSpots.push([r, c]);
      }
    }
  }

  // En fazla 6 yabani ürün olacak şekilde 2-3 yeni yabani ürün ekle
  const seasonId = SEASONS[nextSeasonIndex]?.id || "ilkbahar";
  const foragePool =
    seasonId === "ilkbahar" || seasonId === "yaz"
      ? ["bogurtlen", "kir_cicegi", "mantar"]
      : ["mantar", "bogurtlen", "kir_cicegi"];
  const toSpawn = Math.max(0, Math.min(3, 6 - currentForageCount));
  for (let i = 0; i < toSpawn && grassSpots.length > 0; i++) {
    const idx = Math.floor(Math.random() * grassSpots.length);
    const [fr, fc] = grassSpots.splice(idx, 1)[0];
    nextTiles[fr][fc].forage = foragePool[Math.floor(Math.random() * foragePool.length)];
  }

  // Her sabah 2 adet parlayan gizli hazine kazı noktası oluştur (en fazla 3 adet)
  let treasureCount = 0;
  for (let r = 1; r < MAP_ROWS - 1; r++) {
    for (let c = 1; c < MAP_COLS - 1; c++) {
      if (nextTiles[r][c].treasure) treasureCount += 1;
    }
  }
  const addTreasures = Math.max(0, Math.min(2, 3 - treasureCount));
  for (let i = 0; i < addTreasures && grassSpots.length > 0; i++) {
    const idx = Math.floor(Math.random() * grassSpots.length);
    const [tr, tc] = grassSpots.splice(idx, 1)[0];
    nextTiles[tr][tc].treasure = true;
  }

  // Sera içi mahsulleri her sabah 2 KAT HIZLI (+2 gün) büyüsün!
  const nextGreenhouseTiles = (prev.greenhouseTiles || createGreenhouseTiles()).map((row) =>
    row.map((cell) => ({ ...cell, crop: cell.crop ? { ...cell.crop } : null }))
  );
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      const cell = nextGreenhouseTiles[r][c];
      if (cell.crop && cell.watered) {
        const cropDef = CROPS[cell.crop.id];
        if (cropDef && cell.crop.age < cropDef.gun) {
          cell.crop.age = Math.min(cropDef.gun, cell.crop.age + 2);
          grownCount += 1;
          if (cell.crop.age >= cropDef.gun) readyCount += 1;
        }
      }
      cell.watered = false;
    }
  }
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      if (nextGreenhouseTiles[r][c].sprinkler) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nextGreenhouseTiles[nr]?.[nc]?.tilled) {
              nextGreenhouseTiles[nr][nc].watered = true;
            }
          }
        }
      }
    }
  }

  // Hayvanlar her sabah ürün versin
  let animalProductsReady = 0;
  const nextAnimals = prev.animals.map((a) => {
    animalProductsReady += 1;
    return {
      ...a,
      hasProduct: true,
      pettedToday: false,
    };
  });

  // Yeni günün primli mahsulü
  const cropKeys = Object.keys(CROPS);
  const nextBonusCropId = cropKeys[Math.floor(Math.random() * cropKeys.length)];

  const maxEnergy = prev.upgrades.enerji2 ? 160 : 100;
  const maxWater = prev.upgrades.sulama2 ? 20 : 12;

  // Yeni günün komşu istekleri
  const nextNpcs = generateDailyRequests(
    prev.npcs && prev.npcs.length > 0 ? prev.npcs : createInitialNpcs(),
    prev.level || 1,
    nextAnimals.length > 0
  );
  const activeRequestsCount = nextNpcs.filter((n) => n.request && !n.request.completed).length;

  const nextPet = prev.pet
    ? { ...prev.pet, pettedToday: false, giftFoundToday: false }
    : createInitialState().pet;

  // Orman ve Kumsal vadilerinde her sabah taze nadir ürünler çıksın
  const respawnZoneForage = (zoneTiles, tileType, pool, maxItems = 7) => {
    const cloned = (zoneTiles || []).map((row) => row.map((cell) => ({ ...cell })));
    let cur = 0;
    const spots = [];
    for (let r = 1; r < MAP_ROWS - 1; r++) {
      for (let c = 1; c < MAP_COLS - 1; c++) {
        if (cloned[r][c].forage) cur += 1;
        else if (cloned[r][c].type === tileType && !cloned[r][c].decor) spots.push([r, c]);
      }
    }
    const add = Math.max(0, Math.min(3, maxItems - cur));
    for (let i = 0; i < add && spots.length > 0; i++) {
      const idx = Math.floor(Math.random() * spots.length);
      const [fr, fc] = spots.splice(idx, 1)[0];
      cloned[fr][fc].forage = pool[Math.floor(Math.random() * pool.length)];
    }
    return cloned;
  };

  const nextForestTiles = respawnZoneForage(
    prev.forestTiles || createForestTiles(),
    "grass",
    ["truf", "sifali_ot", "mantar", "bogurtlen"],
    7
  );
  const nextBeachTiles = respawnZoneForage(
    prev.beachTiles || createBeachTiles(),
    "sand",
    ["inci", "denizyildizi", "mercan"],
    7
  );
  const nextMountainTiles = respawnZoneForage(
    prev.mountainTiles || createMountainTiles(),
    "grass",
    ["buz_cicegi", "safir"],
    6
  );

  // Eğer başka vadide uyuduysa sabah çiftlik evinin önünde uyansın
  const nextPlayer =
    prev.currentZone && prev.currentZone !== "farm"
      ? { ...prev.player, x: 5.5 * TILE_SIZE, y: 6.5 * TILE_SIZE, dir: "down" }
      : prev.player;

  // Mini Çiftlik Yardımcısı aktifse olgunlaşmış mahsulleri, balı, meyveleri ve hayvan ürünlerini otomatik topla!
  let autoCollected = 0;
  const nextProduceAuto = { ...prev.produce };
  let nextHarvestedStat = prev.stats.harvested || 0;
  if (prev.upgrades?.yardimci) {
    const collectGrid = (grid) => {
      for (let r = 0; r < MAP_ROWS; r++) {
        for (let c = 0; c < MAP_COLS; c++) {
          const cell = grid[r][c];
          if (cell.crop) {
            const def = CROPS[cell.crop.id];
            if (def && cell.crop.age >= def.gun) {
              nextProduceAuto[def.id] = (nextProduceAuto[def.id] || 0) + 1;
              cell.crop = null;
              autoCollected += 1;
              nextHarvestedStat += 1;
            }
          }
          if (cell.beehive && cell.hasHoney) {
            nextProduceAuto.bal = (nextProduceAuto.bal || 0) + 1;
            cell.hasHoney = false;
            autoCollected += 1;
          }
          if (cell.fruitTree && cell.fruitTree.hasFruit) {
            const fId = cell.fruitTree.id === "kiraz_agaci" ? "kiraz" : "elma";
            nextProduceAuto[fId] = (nextProduceAuto[fId] || 0) + 1;
            cell.fruitTree.hasFruit = false;
            autoCollected += 1;
          }
        }
      }
    };
    collectGrid(nextTiles);
    collectGrid(nextGreenhouseTiles);
    for (const a of nextAnimals) {
      if (a.hasProduct) {
        const uId = ANIMAL_TYPES[a.type]?.urun;
        if (uId) {
          nextProduceAuto[uId] = (nextProduceAuto[uId] || 0) + 1;
          a.hasProduct = false;
          autoCollected += 1;
        }
      }
    }
  }

  // Çiftlik Ortağı varsa her sabah kahvaltı hazırlar ve %45 ihtimalle tarlaları otomatik sular!
  let partnerHelped = false;
  if (prev.partnerId) {
    nextProduceAuto.omlet = (nextProduceAuto.omlet || 0) + 1;
    if (Math.random() < 0.45) {
      partnerHelped = true;
      for (let r = 0; r < MAP_ROWS; r++) {
        for (let c = 0; c < MAP_COLS; c++) {
          if (nextTiles[r][c].tilled) nextTiles[r][c].watered = true;
        }
      }
    }
  }

  const nextState = {
    ...prev,
    day: nextDay,
    seasonIndex: nextSeasonIndex,
    minutes: 360, // 06:00
    weather: nextWeather,
    tomorrowWeather: nextTomorrowWeather,
    dailyLuck: nextLuck,
    currentZone: "farm",
    wishedToday: false,
    campRestedToday: false,
    hotspringUsedToday: false,
    festivalDoneToday: false,
    player: nextPlayer,
    gold: prev.gold + binEarned,
    energy: maxEnergy,
    maxEnergy,
    maxWater,
    bonusCropId: nextBonusCropId,
    produce: nextProduceAuto,
    tiles: nextTiles,
    forestTiles: nextForestTiles,
    beachTiles: nextBeachTiles,
    mountainTiles: nextMountainTiles,
    greenhouseTiles: nextGreenhouseTiles,
    animals: nextAnimals,
    npcs: nextNpcs,
    pet: nextPet,
    shippingBin: {},
    stats: {
      ...prev.stats,
      harvested: nextHarvestedStat,
      totalEarned: prev.stats.totalEarned + binEarned,
    },
  };

  // Görev tamamlama kontrolü
  let questBonus = 0;
  const newlyCompleted = [];
  const completedSet = new Set(nextState.completedQuests);
  for (const q of QUESTS) {
    if (!completedSet.has(q.id) && q.kontrol(nextState)) {
      completedSet.add(q.id);
      questBonus += q.odul;
      newlyCompleted.push(q);
    }
  }
  if (questBonus > 0) {
    nextState.gold += questBonus;
    nextState.completedQuests = Array.from(completedSet);
  }

  const summary = {
    day: nextDay,
    season: SEASONS[nextSeasonIndex].ad,
    weather: nextWeather,
    binEarned,
    binCount,
    soldItems,
    grownCount,
    readyCount,
    sprinklerWatered,
    animalProductsReady,
    honeyReady,
    autoCollected,
    isFestival: isFestivalDay(nextDay),
    activeRequestsCount,
    bonusCrop: CROPS[nextBonusCropId],
    newlyCompleted,
  };

  return { nextState, summary };
}

// Hasat/balık kalite zarı: seviye, günlük şans ve 5x5 korkuluk menziline göre Normal / Gümüş ⭐ / Altın 🌟
export function rollHarvestQuality(state, tileR = null, tileC = null) {
  let nearScarecrow = false;
  if (tileR !== null && tileC !== null && state.tiles) {
    for (let dr = -2; dr <= 2 && !nearScarecrow; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        if (state.tiles[tileR + dr]?.[tileC + dc]?.scarecrow) {
          nearScarecrow = true;
          break;
        }
      }
    }
  }
  const luckBonus = state.dailyLuck === "bereketli" ? 0.14 : state.dailyLuck === "sansli" ? 0.07 : 0;
  const levelBonus = Math.min(0.22, ((state.level || 1) - 1) * 0.045);
  const scareBonus = nearScarecrow ? 0.18 : 0;
  const fertBonus = tileR !== null && tileC !== null && state.tiles?.[tileR]?.[tileC]?.fertilized ? 0.22 : 0;
  const r = Math.random();
  const goldChance = 0.08 + levelBonus * 0.6 + luckBonus + scareBonus + fertBonus;
  const silverChance = goldChance + 0.18 + levelBonus * 0.4 + luckBonus * 0.5;
  if (r < goldChance) return { tier: "gold", label: "🌟 Altın Kalite", mult: 0.5, xpBonus: 12 };
  if (r < silverChance) return { tier: "silver", label: "⭐ Gümüş Kalite", mult: 0.25, xpBonus: 6 };
  return { tier: "normal", label: "", mult: 0, xpBonus: 0 };
}

export function spawnAnimal(typeId, existingCount) {
  const def = ANIMAL_TYPES[typeId];
  const isimler =
    typeId === "tavuk"
      ? ["Pamuk", "Çilli", "Gıdak", "Altın", "Boncuk", "Limon"]
      : typeId === "ordek"
        ? ["Vakvak", "Maviş", "Gölge", "Zümrüt", "Çıtır", "Poyraz"]
        : typeId === "koyun"
          ? ["Yumak", "Bulut", "Kar", "Puf", "Kuzu", "İnci"]
          : typeId === "keci"
            ? ["Kaya", "Oğlak", "Sakallı", "Zirve", "Boz", "Yamaç"]
            : ["Sarıkız", "Benekli", "Sütlaç", "Papatya", "Karakız", "Badem"];
  const x = (21.5 + Math.random() * 4.5) * TILE_SIZE;
  const y = (4.5 + Math.random() * 4.5) * TILE_SIZE;
  return {
    id: `${typeId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    type: typeId,
    name: isimler[existingCount % isimler.length] || def.ad,
    x,
    y,
    vx: 0,
    vy: 0,
    moveTimer: 1 + Math.random() * 2,
    hasProduct: true,
    pettedToday: false,
    hearts: 0,
  };
}
