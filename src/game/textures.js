import { TILE_SIZE } from "./constants";

function seeded(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return v - Math.floor(v);
}

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function bakeGrassTile(seasonId, variant) {
  const c = makeCanvas(TILE_SIZE, TILE_SIZE);
  const ctx = c.getContext("2d");

  const palettes = {
    ilkbahar: {
      base: ["#5fa847", "#5aa142", "#63ad4a", "#5ca545"],
      bladeDark: "#3e782c",
      bladeLight: "#82cc5e",
      speck: "rgba(38, 74, 24, 0.16)",
    },
    yaz: {
      base: ["#58a13f", "#53993b", "#5da642", "#559c3d"],
      bladeDark: "#366e26",
      bladeLight: "#7ec454",
      speck: "rgba(42, 72, 22, 0.16)",
    },
    sonbahar: {
      base: ["#8a993f", "#829139", "#919e44", "#86943c"],
      bladeDark: "#5e6b24",
      bladeLight: "#bdba59",
      speck: "rgba(92, 68, 22, 0.18)",
    },
    kis: {
      base: ["#c9dde3", "#c1d6dd", "#cfe2e8", "#c5dae0"],
      bladeDark: "#98b4bf",
      bladeLight: "#eef7fa",
      speck: "rgba(110, 145, 165, 0.16)",
    },
  };

  const pal = palettes[seasonId] || palettes.ilkbahar;
  ctx.fillStyle = pal.base[variant % pal.base.length];
  ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

  // Yumuşak organik toprak/çim gölge yamaları (dama tahtası hissini yok eder)
  for (let i = 0; i < 6; i++) {
    const s = variant * 100 + i * 17 + seasonId.length * 7;
    const rx = seeded(s) * TILE_SIZE;
    const ry = seeded(s + 1) * TILE_SIZE;
    const rad = 7 + seeded(s + 2) * 11;
    ctx.fillStyle = i % 2 === 0 ? pal.speck : "rgba(255, 255, 210, 0.06)";
    ctx.beginPath();
    ctx.arc(rx, ry, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // İnce çimen bıçakları (doğal çayır dokusu)
  for (let i = 0; i < 18; i++) {
    const s = variant * 211 + i * 29 + 13;
    const gx = 3 + seeded(s) * (TILE_SIZE - 6);
    const gy = 6 + seeded(s + 1) * (TILE_SIZE - 8);
    const h = 4 + seeded(s + 2) * 4.5;
    const lean = (seeded(s + 3) - 0.5) * 4;
    ctx.strokeStyle = i % 3 === 0 ? pal.bladeLight : pal.bladeDark;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + lean * 0.4, gy - h * 0.55, gx + lean, gy - h);
    ctx.stroke();
  }

  return c;
}

function bakePastureTile(variant) {
  const c = makeCanvas(TILE_SIZE, TILE_SIZE);
  const ctx = c.getContext("2d");
  ctx.fillStyle = variant === 0 ? "#6eb84e" : "#68b249";
  ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

  for (let i = 0; i < 16; i++) {
    const s = variant * 97 + i * 31;
    const gx = 3 + seeded(s) * (TILE_SIZE - 6);
    const gy = 6 + seeded(s + 1) * (TILE_SIZE - 8);
    ctx.strokeStyle = i % 2 === 0 ? "#4c8f32" : "#95db6c";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 1.5, gy - 5);
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 2, gy - 4.5);
    ctx.stroke();
  }
  return c;
}

function bakePathTile(variant) {
  const c = makeCanvas(TILE_SIZE, TILE_SIZE);
  const ctx = c.getContext("2d");

  // Harç & toprak tabanı
  ctx.fillStyle = "#8a7558";
  ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

  // Harç içinde minik yosun ve kum taneleri
  for (let i = 0; i < 20; i++) {
    const s = variant * 53 + i * 19;
    ctx.fillStyle = i % 4 === 0 ? "rgba(86, 128, 56, 0.35)" : "rgba(62, 48, 32, 0.25)";
    ctx.fillRect(seeded(s) * TILE_SIZE, seeded(s + 1) * TILE_SIZE, 2, 2);
  }

  const stones =
    variant === 0
      ? [
          [3, 3, 20, 17, "#d4c3a3", "#b8a382"],
          [26, 4, 19, 15, "#c9b694", "#a89474"],
          [4, 23, 16, 21, "#c4b08d", "#a38f6e"],
          [23, 22, 22, 22, "#d8c8a9", "#baa584"],
        ]
      : [
          [3, 4, 17, 19, "#cbb896", "#ab9776"],
          [23, 3, 22, 16, "#d7c7a8", "#b8a483"],
          [4, 26, 21, 18, "#d2c09f", "#b09c7c"],
          [28, 22, 17, 22, "#c6b290", "#a49070"],
        ];

  for (const [sx, sy, sw, sh, topCol, botCol] of stones) {
    // Taş alt gölgesi
    ctx.fillStyle = "rgba(38, 28, 18, 0.38)";
    ctx.beginPath();
    ctx.roundRect(sx + 1, sy + 2, sw, sh, 5);
    ctx.fill();

    // Taş gövdesi gradyanı
    const g = ctx.createLinearGradient(sx, sy, sx, sy + sh);
    g.addColorStop(0, topCol);
    g.addColorStop(1, botCol);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(sx, sy, sw, sh, 5);
    ctx.fill();

    // Üst güneş kenarlığı
    ctx.strokeStyle = "rgba(255, 248, 230, 0.45)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(sx + 4, sy + 1.5);
    ctx.lineTo(sx + sw - 4, sy + 1.5);
    ctx.stroke();

    // Mineral pütürü
    ctx.fillStyle = "rgba(75, 58, 38, 0.16)";
    ctx.fillRect(sx + sw * 0.3, sy + sh * 0.45, 2, 2);
    ctx.fillRect(sx + sw * 0.65, sy + sh * 0.65, 2, 1.5);
  }
  return c;
}

function bakeSoilRawTile(variant) {
  const c = makeCanvas(TILE_SIZE, TILE_SIZE);
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, TILE_SIZE);
  g.addColorStop(0, variant === 0 ? "#bd9362" : "#b88e5e");
  g.addColorStop(1, variant === 0 ? "#ae8454" : "#aa8050");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

  // Organik toprak tanecikleri & minik çakıllar
  for (let i = 0; i < 36; i++) {
    const s = variant * 131 + i * 23;
    const px = seeded(s) * TILE_SIZE;
    const py = seeded(s + 1) * TILE_SIZE;
    const sz = 1.2 + seeded(s + 2) * 2;
    ctx.fillStyle =
      i % 4 === 0
        ? "rgba(245, 220, 180, 0.28)"
        : i % 3 === 0
          ? "rgba(92, 58, 26, 0.28)"
          : "rgba(128, 84, 42, 0.22)";
    ctx.fillRect(px, py, sz, sz);
  }

  // Çok ince kenar çizgisi
  ctx.strokeStyle = "rgba(98, 62, 28, 0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
  return c;
}

function bakeSoilWildTile(variant) {
  const c = makeCanvas(TILE_SIZE, TILE_SIZE);
  const ctx = c.getContext("2d");

  ctx.fillStyle = variant === 0 ? "#5a8c41" : "#53843c";
  ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

  // Yabani ot kümeleri & küçük taşlar
  for (let i = 0; i < 14; i++) {
    const s = variant * 173 + i * 19;
    const gx = 4 + seeded(s) * (TILE_SIZE - 8);
    const gy = 8 + seeded(s + 1) * (TILE_SIZE - 10);
    ctx.strokeStyle = i % 2 === 0 ? "#3b6327" : "#73a854";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 2, gy - 6);
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 2, gy - 5);
    ctx.stroke();
  }
  if (variant === 1) {
    ctx.fillStyle = "#7f7b72";
    ctx.beginPath();
    ctx.ellipse(29, 31, 5.5, 3.8, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.ellipse(27.5, 29.8, 2.5, 1.3, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }
  return c;
}

function bakeTilledTile(watered) {
  const c = makeCanvas(TILE_SIZE, TILE_SIZE);
  const ctx = c.getContext("2d");

  // Çevrede hafif toprak çerçevesi
  ctx.fillStyle = watered ? "#3d2514" : "#7a4e2a";
  ctx.beginPath();
  ctx.roundRect(2, 2, TILE_SIZE - 4, TILE_SIZE - 4, 6);
  ctx.fill();

  // İç 3D toprak dolgusu
  const grad = ctx.createLinearGradient(0, 3, 0, TILE_SIZE - 3);
  grad.addColorStop(0, watered ? "#4a2e19" : "#8f5e36");
  grad.addColorStop(1, watered ? "#382010" : "#754a27");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(4, 4, TILE_SIZE - 8, TILE_SIZE - 8, 5);
  ctx.fill();

  // Gerçekçi 3D kabartmalı tarla karıkları
  for (let y = 10; y < TILE_SIZE - 7; y += 9) {
    // Derin karık gölgesi
    ctx.fillStyle = watered ? "#29160a" : "#5c381b";
    ctx.fillRect(6, y, TILE_SIZE - 12, 3);
    // Karık üst sırt ışığı
    ctx.fillStyle = watered ? "rgba(135, 185, 225, 0.24)" : "rgba(235, 190, 140, 0.28)";
    ctx.fillRect(6, y - 2, TILE_SIZE - 12, 2);
  }

  // Toprak kesekleri / granülleri
  for (let i = 0; i < 24; i++) {
    const s = (watered ? 500 : 200) + i * 17;
    ctx.fillStyle = watered ? "rgba(20, 10, 4, 0.35)" : "rgba(65, 36, 14, 0.28)";
    ctx.fillRect(6 + seeded(s) * (TILE_SIZE - 12), 6 + seeded(s + 1) * (TILE_SIZE - 12), 2, 2);
  }

  return c;
}

function bakeTreeSprite(seasonId) {
  // 64x64 yüksek detaylı gerçekçi ağaç sprite'ı (48x48 kareye ortalanır)
  const w = 64;
  const h = 64;
  const c = makeCanvas(w, h);
  const ctx = c.getContext("2d");

  // Yumuşak çok katmanlı zemin gölgesi
  const shGrad = ctx.createRadialGradient(34, 54, 4, 34, 54, 24);
  shGrad.addColorStop(0, "rgba(12, 24, 10, 0.42)");
  shGrad.addColorStop(1, "rgba(12, 24, 10, 0)");
  ctx.fillStyle = shGrad;
  ctx.beginPath();
  ctx.ellipse(34, 54, 24, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kökleri toprağa yayılan kabuk dokulu gövde
  const trunkGrad = ctx.createLinearGradient(23, 0, 41, 0);
  trunkGrad.addColorStop(0, "#7c4e2b");
  trunkGrad.addColorStop(0.55, "#5e381d");
  trunkGrad.addColorStop(1, "#3b210e");
  ctx.fillStyle = trunkGrad;
  ctx.beginPath();
  ctx.moveTo(21, 56);
  ctx.quadraticCurveTo(26, 48, 26, 33);
  ctx.lineTo(38, 33);
  ctx.quadraticCurveTo(38, 48, 43, 56);
  ctx.quadraticCurveTo(32, 58, 21, 56);
  ctx.closePath();
  ctx.fill();

  // Kabuk olukları
  ctx.strokeStyle = "rgba(35, 18, 8, 0.48)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(29, 36);
  ctx.lineTo(28, 53);
  ctx.moveTo(34, 38);
  ctx.lineTo(36, 54);
  ctx.stroke();

  const palettes = {
    ilkbahar: {
      deep: "#1a4a22",
      dark: "#26632f",
      mid: "#398a3f",
      light: "#5cb852",
      hi: "#8ce072",
      blossom: "#ffb7cc",
    },
    yaz: {
      deep: "#143d1c",
      dark: "#1f5728",
      mid: "#2f7a37",
      light: "#4ca34b",
      hi: "#7bd164",
      blossom: null,
    },
    sonbahar: {
      deep: "#5e220c",
      dark: "#8c3814",
      mid: "#bf581d",
      light: "#e3842b",
      hi: "#f7bc45",
      blossom: null,
    },
    kis: {
      deep: "#345463",
      dark: "#4d7485",
      mid: "#709bab",
      light: "#a7cad6",
      hi: "#f0f9fc",
      blossom: null,
    },
  };
  const pal = palettes[seasonId] || palettes.ilkbahar;

  // 1. Derin alt yaprak gölgesi
  ctx.fillStyle = pal.deep;
  [
    [32, 31, 18],
    [19, 34, 12],
    [45, 34, 12],
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 2. Koyu yaprak gövdesi
  ctx.fillStyle = pal.dark;
  [
    [32, 26, 18],
    [19, 30, 12],
    [45, 30, 12],
    [25, 19, 12],
    [39, 20, 12],
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3. Orta ton yaprak kümeleri
  ctx.fillStyle = pal.mid;
  [
    [31, 23, 15],
    [20, 27, 10],
    [43, 27, 10],
    [26, 16, 11],
    [38, 17, 10],
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 4. Güneş gören üst-sol yapraklar
  ctx.fillStyle = pal.light;
  [
    [27, 16, 10],
    [36, 18, 8],
    [20, 23, 7],
    [31, 12, 7.5],
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 5. İnce yaprak dokusu & güneş parıltıları
  for (let i = 0; i < 26; i++) {
    const s = i * 41 + seasonId.length * 19;
    const ang = seeded(s) * Math.PI * 2;
    const dist = seeded(s + 1) * 18;
    const lx = 31 + Math.cos(ang) * dist;
    const ly = 22 + Math.sin(ang) * dist * 0.78;
    ctx.fillStyle = i % 4 === 0 ? pal.hi : i % 3 === 0 ? pal.light : pal.dark;
    ctx.beginPath();
    ctx.ellipse(lx, ly, 3.2, 2, seeded(s + 2) * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // İlkbaharda ağaçta hafif pembe çiçek tomurcukları
  if (pal.blossom) {
    ctx.fillStyle = pal.blossom;
    [
      [23, 17],
      [35, 14],
      [41, 25],
      [27, 26],
      [19, 28],
    ].forEach(([bx, by]) => {
      ctx.beginPath();
      ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  return c;
}

function bakeSandTile(variant) {
  const c = makeCanvas(TILE_SIZE, TILE_SIZE);
  const ctx = c.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, TILE_SIZE, TILE_SIZE);
  g.addColorStop(0, variant === 0 ? "#ebd49e" : "#e6ce95");
  g.addColorStop(1, variant === 0 ? "#dec283" : "#d9bc7c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

  // Rüzgarlı kum dalgaları
  ctx.strokeStyle = "rgba(186, 148, 86, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(4, 14 + variant * 4);
  ctx.quadraticCurveTo(24, 10 + variant * 4, 44, 15 + variant * 4);
  ctx.moveTo(6, 34 - variant * 3);
  ctx.quadraticCurveTo(24, 30 - variant * 3, 42, 35 - variant * 3);
  ctx.stroke();

  // İnce kum tanecikleri ve minik kabuk kırıntıları
  for (let i = 0; i < 28; i++) {
    const s = variant * 151 + i * 27;
    ctx.fillStyle =
      i % 5 === 0
        ? "rgba(255, 252, 240, 0.45)"
        : "rgba(155, 118, 62, 0.24)";
    ctx.fillRect(seeded(s) * TILE_SIZE, seeded(s + 1) * TILE_SIZE, 1.8, 1.8);
  }
  return c;
}

function bakePineSprite() {
  const w = 64;
  const h = 64;
  const c = makeCanvas(w, h);
  const ctx = c.getContext("2d");

  // Yumuşak zemin gölgesi
  const shGrad = ctx.createRadialGradient(34, 55, 4, 34, 55, 22);
  shGrad.addColorStop(0, "rgba(10, 22, 12, 0.44)");
  shGrad.addColorStop(1, "rgba(10, 22, 12, 0)");
  ctx.fillStyle = shGrad;
  ctx.beginPath();
  ctx.ellipse(34, 55, 22, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Çam gövdesi
  ctx.fillStyle = "#59351c";
  ctx.fillRect(28, 38, 8, 18);
  ctx.fillStyle = "#3b200d";
  ctx.fillRect(33, 38, 3, 18);

  // 4 katmanlı gerçekçi iğne yapraklı çam üçgenleri (koyudan açığa)
  const layers = [
    { y: 44, hw: 22, h: 17, dark: "#133b22", light: "#1e5932" },
    { y: 34, hw: 18, h: 16, dark: "#174729", light: "#256b3d" },
    { y: 24, hw: 14, h: 15, dark: "#1c5732", light: "#2f824b" },
    { y: 15, hw: 9.5, h: 13, dark: "#246b3e", light: "#44a162" },
  ];
  for (const L of layers) {
    ctx.fillStyle = L.dark;
    ctx.beginPath();
    ctx.moveTo(32, L.y - L.h);
    ctx.lineTo(32 - L.hw, L.y);
    ctx.lineTo(32 + L.hw, L.y);
    ctx.closePath();
    ctx.fill();

    // Sol üst güneş vuran iğne yaprak tarafı
    ctx.fillStyle = L.light;
    ctx.beginPath();
    ctx.moveTo(32, L.y - L.h);
    ctx.lineTo(32 - L.hw, L.y);
    ctx.lineTo(32 - 1, L.y - 2);
    ctx.closePath();
    ctx.fill();
  }
  return c;
}

function bakePalmSprite() {
  const w = 64;
  const h = 64;
  const c = makeCanvas(w, h);
  const ctx = c.getContext("2d");

  // Kum üstü yumuşak palmiye gölgesi
  const shGrad = ctx.createRadialGradient(38, 55, 3, 38, 55, 22);
  shGrad.addColorStop(0, "rgba(74, 52, 22, 0.34)");
  shGrad.addColorStop(1, "rgba(74, 52, 22, 0)");
  ctx.fillStyle = shGrad;
  ctx.beginPath();
  ctx.ellipse(38, 55, 22, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eğimli boğumlu palmiye gövdesi
  ctx.strokeStyle = "#8f6239";
  ctx.lineWidth = 7.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(28, 55);
  ctx.quadraticCurveTo(25, 38, 33, 21);
  ctx.stroke();
  ctx.strokeStyle = "#694322";
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const ty = 50 - i * 6;
    ctx.beginPath();
    ctx.moveTo(24 + i * 1.1, ty);
    ctx.lineTo(31 + i * 1.1, ty - 1);
    ctx.stroke();
  }

  // Hindistan cevizleri
  ctx.fillStyle = "#5c3415";
  ctx.beginPath();
  ctx.arc(31, 24, 3.2, 0, Math.PI * 2);
  ctx.arc(36, 24, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // 6 uzun sarkık tropikal palmiye yaprağı
  const fronds = [
    [-22, -6, "#2c7d36", "#4db34b"],
    [-19, 8, "#256e2e", "#3fa13e"],
    [-6, -15, "#348f3e", "#61c75c"],
    [12, -14, "#2f8539", "#57bd53"],
    [23, -3, "#277330", "#46ab44"],
    [18, 10, "#216329", "#389138"],
  ];
  for (const [dx, dy, dark, light] of fronds) {
    ctx.strokeStyle = dark;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(33, 20);
    ctx.quadraticCurveTo(33 + dx * 0.55, 13 + dy * 0.35, 33 + dx, 20 + dy);
    ctx.stroke();

    ctx.strokeStyle = light;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(33, 19);
    ctx.quadraticCurveTo(33 + dx * 0.55, 12 + dy * 0.35, 33 + dx, 19 + dy);
    ctx.stroke();
  }
  return c;
}

let cachedAtlas = null;

export function getTextureAtlas() {
  if (cachedAtlas) return cachedAtlas;
  const seasons = ["ilkbahar", "yaz", "sonbahar", "kis"];
  const grass = {};
  const tree = {};
  for (const s of seasons) {
    grass[s] = [0, 1, 2, 3].map((v) => bakeGrassTile(s, v));
    tree[s] = bakeTreeSprite(s);
  }
  cachedAtlas = {
    grass,
    tree,
    pine: bakePineSprite(),
    palm: bakePalmSprite(),
    sand: [bakeSandTile(0), bakeSandTile(1)],
    pasture: [bakePastureTile(0), bakePastureTile(1)],
    path: [bakePathTile(0), bakePathTile(1)],
    soilRaw: [bakeSoilRawTile(0), bakeSoilRawTile(1)],
    soilWild: [bakeSoilWildTile(0), bakeSoilWildTile(1)],
    soilTilledDry: bakeTilledTile(false),
    soilTilledWet: bakeTilledTile(true),
  };
  return cachedAtlas;
}
