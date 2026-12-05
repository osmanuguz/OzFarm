import {
  CROPS,
  FRUIT_TREES,
  LAND_PARCELS,
  MAP_COLS,
  MAP_ROWS,
  SEASONS,
  TILE_SIZE,
  ZONES,
  getParcelAt,
  isFestivalDay,
  isMerchantDay,
} from "./constants";
import { NPC_DEFS } from "./npcs";
import { getTextureAtlas } from "./textures";

// Deterministik hafif gürültü (kare dokusu için)
function hash2(r, c, salt = 0) {
  const v = Math.sin(r * 127.1 + c * 311.7 + salt * 74.7) * 43758.5453;
  return v - Math.floor(v);
}

function drawTree(ctx, x, y, time, seasonId, r, c, atlas, zoneId = "farm") {
  const sprite =
    zoneId === "forest"
      ? atlas.pine
      : zoneId === "beach"
        ? atlas.palm
        : zoneId === "mountain"
          ? atlas.tree.kis
          : atlas.tree[seasonId] || atlas.tree.ilkbahar;
  const sway = Math.sin(time * 1.3 + r * 0.7 + c * 0.5) * 1.1;
  ctx.drawImage(sprite, x - 8 + sway, y - 14);
}

function drawFenceTile(ctx, tiles, r, c, x, y) {
  const hasLeft = c > 0 && tiles[r][c - 1]?.type === "fence";
  const hasRight = c < MAP_COLS - 1 && tiles[r][c + 1]?.type === "fence";
  const hasUp = r > 0 && tiles[r - 1][c]?.type === "fence";
  const hasDown = r < MAP_ROWS - 1 && tiles[r + 1][c]?.type === "fence";

  // Çit gölgesi
  ctx.fillStyle = "rgba(25, 32, 18, 0.22)";
  ctx.fillRect(x + 4, y + 34, TILE_SIZE - 8, 6);

  // Yatay bağlantılar
  if (hasLeft || hasRight) {
    const startX = hasLeft ? x : x + 16;
    const endX = hasRight ? x + TILE_SIZE : x + 32;
    const w = endX - startX;
    // Üst ve alt ahşap çıta
    ctx.fillStyle = "#966135";
    ctx.fillRect(startX, y + 16, w, 6);
    ctx.fillRect(startX, y + 27, w, 6);
    ctx.fillStyle = "#b57c4a";
    ctx.fillRect(startX, y + 16, w, 2);
    ctx.fillRect(startX, y + 27, w, 2);
    ctx.fillStyle = "#613b1c";
    ctx.fillRect(startX, y + 21, w, 1.5);
    ctx.fillRect(startX, y + 32, w, 1.5);
  }

  // Dikey bağlantılar
  if (hasUp || hasDown) {
    const startY = hasUp ? y : y + 12;
    const endY = hasDown ? y + TILE_SIZE : y + 36;
    const h = endY - startY;
    ctx.fillStyle = "#8a562d";
    ctx.fillRect(x + 20, startY, 8, h);
    ctx.fillStyle = "#ad7544";
    ctx.fillRect(x + 20, startY, 2.5, h);
    ctx.fillStyle = "#5c371a";
    ctx.fillRect(x + 26, startY, 2, h);
  }

  // Ana ahşap kazık
  ctx.fillStyle = "#7d4c24";
  ctx.fillRect(x + 18, y + 9, 12, 28);
  ctx.fillStyle = "#a86f3d";
  ctx.fillRect(x + 19, y + 10, 4, 26);
  // Kazık üst şapkası
  ctx.fillStyle = "#c48a54";
  ctx.fillRect(x + 17, y + 7, 14, 4);
  ctx.strokeStyle = "#4d2c13";
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x + 18, y + 9, 12, 28);
  // Çivi başları
  ctx.fillStyle = "#3b281c";
  ctx.fillRect(x + 23, y + 18, 2, 2);
  ctx.fillRect(x + 23, y + 29, 2, 2);
}

function drawCrop(ctx, x, y, crop, time) {
  const def = CROPS[crop.id];
  if (!def) return;
  const progress = Math.min(1, crop.age / def.gun);

  if (progress <= 0) {
    // Aşama 1: Toprağa gömülü tohumlar
    ctx.fillStyle = "#d9c293";
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 18, 3, 2, 0.3, 0, Math.PI * 2);
    ctx.ellipse(x + 30, y + 17, 3, 2, -0.3, 0, Math.PI * 2);
    ctx.ellipse(x + 22, y + 30, 3, 2, 0.2, 0, Math.PI * 2);
    ctx.ellipse(x + 33, y + 29, 2.6, 1.8, -0.2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (progress < 0.5) {
    // Aşama 2: Taze filiz
    ctx.fillStyle = "#2f6e32";
    ctx.fillRect(x + 22.5, y + 23, 3, 11);
    ctx.fillStyle = def.yaprakRenk;
    ctx.beginPath();
    ctx.ellipse(x + 18, y + 22, 6, 3.2, -0.45, 0, Math.PI * 2);
    ctx.ellipse(x + 30, y + 22, 6, 3.2, 0.45, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (progress < 1) {
    // Aşama 3: Gür yapraklı büyüyen bitki
    const sway = Math.sin(time * 2.2 + x * 0.08) * 1.2;
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 35, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#2a6930";
    ctx.beginPath();
    ctx.ellipse(x + 15 + sway, y + 27, 9, 5, -0.35, 0, Math.PI * 2);
    ctx.ellipse(x + 33 + sway, y + 27, 9, 5, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = def.yaprakRenk;
    ctx.beginPath();
    ctx.ellipse(x + 24 + sway, y + 19, 8.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // Aşama 4: Her mahsule özel gerçekçi olgun çizim + gölge & parıltı
  const bob = Math.sin(time * 3 + x * 0.1) * 1.2;
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 37, 13, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (crop.id === "bugday") {
    // Altın buğday başakları
    const sway = Math.sin(time * 2.8 + x * 0.1) * 2.5;
    ctx.strokeStyle = "#b88a28";
    ctx.lineWidth = 2.2;
    [-8, -2, 4, 9].forEach((ox) => {
      ctx.beginPath();
      ctx.moveTo(x + 24 + ox, y + 36);
      ctx.quadraticCurveTo(x + 24 + ox + sway * 0.5, y + 24, x + 24 + ox + sway, y + 12);
      ctx.stroke();
      ctx.fillStyle = "#f2cf57";
      ctx.beginPath();
      ctx.ellipse(x + 24 + ox + sway, y + 13, 3.2, 6, 0.15, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (crop.id === "havuc") {
    // Gür yeşil yaprak + topraktan görünen turuncu havuç omzu
    ctx.fillStyle = "#3f9442";
    ctx.beginPath();
    ctx.ellipse(x + 17, y + 19 + bob, 7, 4, -0.5, 0, Math.PI * 2);
    ctx.ellipse(x + 31, y + 19 + bob, 7, 4, 0.5, 0, Math.PI * 2);
    ctx.ellipse(x + 24, y + 15 + bob, 5, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f27f1b";
    ctx.beginPath();
    ctx.moveTo(x + 17, y + 24 + bob);
    ctx.lineTo(x + 31, y + 24 + bob);
    ctx.lineTo(x + 24, y + 38 + bob);
    ctx.closePath();
    ctx.fill();
  } else if (crop.id === "domates") {
    // Salkım domates çalısı
    ctx.fillStyle = "#2f7d36";
    ctx.beginPath();
    ctx.arc(x + 24, y + 24, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#419c48";
    ctx.beginPath();
    ctx.arc(x + 21, y + 20, 9, 0, Math.PI * 2);
    ctx.fill();
    [
      [17, 25],
      [29, 26],
      [23, 17],
    ].forEach(([dx, dy]) => {
      ctx.fillStyle = "#e0362f";
      ctx.beginPath();
      ctx.arc(x + dx, y + dy + bob * 0.6, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.arc(x + dx - 1.5, y + dy - 1.5 + bob * 0.6, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (crop.id === "cilek") {
    // Çilek çalısı + beyaz çiçekler
    ctx.fillStyle = "#338547";
    ctx.beginPath();
    ctx.arc(x + 24, y + 26, 13, 0, Math.PI * 2);
    ctx.fill();
    [
      [17, 27],
      [29, 26],
      [23, 19],
    ].forEach(([dx, dy]) => {
      ctx.fillStyle = "#e8355f";
      ctx.beginPath();
      ctx.arc(x + dx, y + dy + bob * 0.5, 4.8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(x + 15, y + 18, 2.3, 0, Math.PI * 2);
    ctx.arc(x + 32, y + 19, 2.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (crop.id === "balkabagi") {
    // Dilimli turuncu balkabağı
    ctx.fillStyle = "#2d7031";
    ctx.fillRect(x + 22, y + 10 + bob, 4, 6);
    ctx.fillStyle = "#d96614";
    ctx.beginPath();
    ctx.ellipse(x + 17, y + 25 + bob, 8, 10, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 31, y + 25 + bob, 8, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f28123";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 25 + bob, 8, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(x + 22, y + 20 + bob, 2.5, 5, -0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (crop.id === "misir") {
    ctx.fillStyle = "#3f8c3a";
    ctx.fillRect(x + 21, y + 18, 6, 19);
    ctx.fillStyle = "#f5d042";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 18 + bob, 6, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (crop.id === "aycicegi") {
    ctx.fillStyle = "#367a32";
    ctx.fillRect(x + 22, y + 20, 4, 17);
    ctx.fillStyle = "#ffd22e";
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      ctx.beginPath();
      ctx.arc(x + 24 + Math.cos(a) * 8, y + 17 + Math.sin(a) * 8 + bob * 0.5, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#5c3416";
    ctx.beginPath();
    ctx.arc(x + 24, y + 17 + bob * 0.5, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (crop.id === "uzum") {
    ctx.fillStyle = "#3b8244";
    ctx.beginPath();
    ctx.arc(x + 24, y + 17, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7c3fa8";
    [
      [19, 22],
      [24, 23],
      [29, 22],
      [21, 28],
      [27, 28],
      [24, 33],
    ].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(x + dx, y + dy + bob * 0.4, 3.8, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (crop.id === "yildiz_meyvesi") {
    ctx.fillStyle = "#ffe84d";
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const a2 = a + Math.PI / 5;
      const px = x + 24 + Math.cos(a) * 12;
      const py = y + 23 + Math.sin(a) * 12 + bob;
      const ix = x + 24 + Math.cos(a2) * 5;
      const iy = y + 23 + Math.sin(a2) * 5 + bob;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();
  } else {
    // Çizgili Altın Kavun
    ctx.fillStyle = "#e8bc2c";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 24 + bob, 13, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c29215";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 24 + bob, 7, 10.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.ellipse(x + 19, y + 20 + bob, 4, 2.5, -0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const sparkle = (Math.sin(time * 5 + x + y) + 1) * 0.5;
  if (sparkle > 0.65) {
    ctx.fillStyle = "#fff8b8";
    ctx.fillRect(x + 34, y + 7 + bob, 2, 8);
    ctx.fillRect(x + 31, y + 10 + bob, 8, 2);
  }
}

function drawSprinkler(ctx, x, y, time) {
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 29, 10, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#52606d";
  ctx.beginPath();
  ctx.arc(x + 24, y + 24, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#9aa5b1";
  ctx.beginPath();
  ctx.arc(x + 24, y + 24, 5, 0, Math.PI * 2);
  ctx.fill();

  const angle = time * 3.2;
  ctx.fillStyle = "rgba(120, 215, 255, 0.8)";
  for (let i = 0; i < 4; i++) {
    const a = angle + (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.arc(x + 24 + Math.cos(a) * 14, y + 24 + Math.sin(a) * 14, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFarmhouse(ctx, time, isNight) {
  const x = 3 * TILE_SIZE;
  const y = 2 * TILE_SIZE;
  const w = 5 * TILE_SIZE;
  const h = 4 * TILE_SIZE;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.fillRect(x + 10, y + h - 8, w, 15);

  // Yatay ahşap kaplama duvar
  ctx.fillStyle = "#ead2aa";
  ctx.fillRect(x + 6, y + 58, w - 12, h - 62);
  ctx.strokeStyle = "rgba(138, 90, 54, 0.25)";
  ctx.lineWidth = 1;
  for (let ly = y + 70; ly < y + h - 6; ly += 12) {
    ctx.beginPath();
    ctx.moveTo(x + 8, ly);
    ctx.lineTo(x + w - 8, ly);
    ctx.stroke();
  }
  // Taş temel
  ctx.fillStyle = "#8a837a";
  ctx.fillRect(x + 6, y + h - 14, w - 12, 10);

  ctx.strokeStyle = "#7a4d2c";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 6, y + 58, w - 12, h - 62);

  // Kiremit dokulu çatı (güneş gradyanlı + kiremit ölçekleri)
  const roofGrad = ctx.createLinearGradient(x, y, x, y + 66);
  roofGrad.addColorStop(0, "#b83e32");
  roofGrad.addColorStop(1, "#82251d");
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 66);
  ctx.lineTo(x + w / 2, y + 2);
  ctx.lineTo(x + w + 8, y + 66);
  ctx.closePath();
  ctx.fill();
  // Kiremit katman çizgileri
  ctx.strokeStyle = "rgba(62, 14, 10, 0.36)";
  ctx.lineWidth = 1.5;
  for (let row = 1; row <= 5; row++) {
    const ry = y + 11 + row * 10;
    const ratio = (ry - (y + 2)) / 64;
    const halfSpan = (w / 2 + 6) * ratio;
    ctx.beginPath();
    ctx.moveTo(x + w / 2 - halfSpan, ry);
    ctx.lineTo(x + w / 2 + halfSpan, ry);
    ctx.stroke();
  }
  // Çatı altı saçak gölgesi
  ctx.fillStyle = "rgba(35, 16, 8, 0.28)";
  ctx.fillRect(x + 6, y + 65, w - 12, 7);
  ctx.strokeStyle = "#5c1b14";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 8, y + 66);
  ctx.lineTo(x + w / 2, y + 2);
  ctx.lineTo(x + w + 8, y + 66);
  ctx.closePath();
  ctx.stroke();

  // Taş baca + duman
  ctx.fillStyle = "#755246";
  ctx.fillRect(x + w - 48, y + 10, 22, 36);
  ctx.fillStyle = "#593b31";
  ctx.fillRect(x + w - 50, y + 8, 26, 6);
  const smokeY = (time * 18) % 30;
  ctx.fillStyle = `rgba(255,255,255,${0.48 - smokeY / 68})`;
  ctx.beginPath();
  ctx.arc(x + w - 37 + Math.sin(time * 2) * 4, y + 3 - smokeY, 7 + smokeY * 0.22, 0, Math.PI * 2);
  ctx.fill();

  // Ahşap kapı + taş basamak
  ctx.fillStyle = "#9c9488";
  ctx.fillRect(x + 2 * TILE_SIZE + 2, y + h - 4, 44, 7);
  ctx.fillStyle = "#693e22";
  ctx.fillRect(x + 2 * TILE_SIZE + 6, y + h - 48, 36, 44);
  ctx.strokeStyle = "#452613";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 2 * TILE_SIZE + 6, y + h - 48, 36, 44);
  ctx.fillStyle = "#f2c94c";
  ctx.beginPath();
  ctx.arc(x + 2 * TILE_SIZE + 34, y + h - 25, 3, 0, Math.PI * 2);
  ctx.fill();

  // Pencereler + çiçek saksıları
  const winColor = isNight ? "#ffe074" : "#87c5e8";
  [x + 26, x + w - 64].forEach((wx) => {
    ctx.fillStyle = winColor;
    ctx.fillRect(wx, y + 86, 38, 32);
    ctx.strokeStyle = "#693e22";
    ctx.lineWidth = 3;
    ctx.strokeRect(wx, y + 86, 38, 32);
    // Pencere bölmeleri
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(wx + 19, y + 86);
    ctx.lineTo(wx + 19, y + 118);
    ctx.moveTo(wx, y + 102);
    ctx.lineTo(wx + 38, y + 102);
    ctx.stroke();
    // Çiçeklik
    ctx.fillStyle = "#7a4424";
    ctx.fillRect(wx - 2, y + 118, 42, 7);
    ctx.fillStyle = "#e85d75";
    ctx.beginPath();
    ctx.arc(wx + 8, y + 117, 3.5, 0, Math.PI * 2);
    ctx.arc(wx + 19, y + 116, 3.5, 0, Math.PI * 2);
    ctx.arc(wx + 30, y + 117, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Ahşap tabela
  ctx.fillStyle = "#4d2c19";
  ctx.font = "bold 12px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ÇİFTLİK EVİ", x + w / 2, y + 77);
}

function drawWindmill(ctx, time, isNight) {
  const x = 10 * TILE_SIZE;
  const y = 2 * TILE_SIZE;
  const w = 2 * TILE_SIZE;
  const h = 2 * TILE_SIZE;
  const cx = x + w / 2;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.beginPath();
  ctx.ellipse(cx + 4, y + h - 4, 38, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Taş kule gövdesi
  ctx.fillStyle = "#d9cdb8";
  ctx.beginPath();
  ctx.moveTo(x + 14, y + h - 4);
  ctx.lineTo(x + 24, y + 26);
  ctx.lineTo(x + w - 24, y + 26);
  ctx.lineTo(x + w - 14, y + h - 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#7a6855";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Koni çatı
  ctx.fillStyle = "#9c3c2e";
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 30);
  ctx.lineTo(cx, y + 4);
  ctx.lineTo(x + w - 18, y + 30);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#5c1f16";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Kemerli atölye kapısı
  ctx.fillStyle = "#6e4222";
  ctx.beginPath();
  ctx.roundRect(cx - 12, y + h - 32, 24, 28, [10, 10, 0, 0]);
  ctx.fill();
  if (isNight) {
    ctx.fillStyle = "#ffe074";
    ctx.fillRect(cx - 5, y + h - 46, 10, 9);
  }

  // Dönen değirmen kanatları
  ctx.save();
  ctx.translate(cx, y + 28);
  ctx.rotate(time * 0.9);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = "#7a4a24";
    ctx.fillRect(-2, 0, 4, 34);
    ctx.fillStyle = "rgba(247, 236, 212, 0.9)";
    ctx.fillRect(2, 8, 9, 24);
    ctx.strokeStyle = "#7a4a24";
    ctx.lineWidth = 1;
    ctx.strokeRect(2, 8, 9, 24);
  }
  ctx.fillStyle = "#5c3518";
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Tabela
  ctx.fillStyle = "#4d2c19";
  ctx.fillRect(cx - 28, y + h - 18, 56, 15);
  ctx.fillStyle = "#fff5d6";
  ctx.font = "bold 10px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("ATÖLYE", cx, y + h - 7);
}

function drawMinimap(ctx, canvasWidth, canvasHeight, state, time, activeTiles, zoneId) {
  if (canvasWidth < 720) return;
  const scale = 5;
  const mw = MAP_COLS * scale;
  const mh = MAP_ROWS * scale;
  const mx = canvasWidth - mw - 14;
  const my = canvasHeight - mh - 14;
  const unlockedSet = new Set(state.unlockedParcels || ["p_start"]);
  const zoneInfo = ZONES[zoneId] || ZONES.farm;

  ctx.save();
  // Ahşap çerçeve
  ctx.fillStyle = "rgba(54, 34, 20, 0.88)";
  ctx.beginPath();
  ctx.roundRect(mx - 5, my - 22, mw + 10, mh + 27, 10);
  ctx.fill();
  ctx.strokeStyle = "#b58958";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#f7e6c4";
  ctx.font = "bold 10px 'Segoe UI', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`${zoneInfo.emoji} ${zoneInfo.ad}`, mx + 2, my - 8);

  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      const tile = activeTiles[r][c];
      let col = "#63a849";
      if (tile.type === "water") col = "#3895d3";
      else if (tile.type === "sand") col = "#e6ce95";
      else if (tile.type === "pier") col = "#a6703c";
      else if (tile.type === "path") col = "#d4bd96";
      else if (tile.type === "tree") col = "#2a632e";
      else if (tile.type === "house" || tile.type === "house_door") col = "#b54236";
      else if (tile.type === "shop" || tile.type === "forest_shop" || tile.type === "beach_shop" || tile.type === "mountain_shop") col = "#d94f3d";
      else if (tile.type === "mill") col = "#e0d2ba";
      else if (tile.type === "mine") col = "#59544e";
      else if (tile.type === "fountain" || tile.type === "hotspring") col = "#5ce1e6";
      else if (tile.type === "campfire") col = "#ff8c2b";
      else if (tile.type === "lighthouse") col = "#f25c54";
      else if (tile.type.startsWith("gate_")) col = "#ffe042";
      else if (tile.type === "fence") col = "#7a4c24";
      else if (tile.type === "soil") {
        const p = getParcelAt(r, c);
        const open = !p || unlockedSet.has(p.id);
        col = !open ? "#52803c" : tile.tilled ? "#7d4f2a" : "#bd9666";
      }
      ctx.fillStyle = col;
      ctx.fillRect(mx + c * scale, my + r * scale, scale, scale);
    }
  }

  // Hayvanlar & Komşular (sadece Bereket Vadisi'nde)
  if (zoneId === "farm") {
    ctx.fillStyle = "#ffffff";
    for (const a of state.animals || []) {
      ctx.fillRect(mx + (a.x / TILE_SIZE) * scale - 1, my + (a.y / TILE_SIZE) * scale - 1, 3, 3);
    }

    for (const npc of state.npcs || []) {
      const hasReq = Boolean(npc.request && !npc.request.completed);
      ctx.fillStyle = hasReq && Math.sin(time * 7) > 0 ? "#ffe042" : "#ff85a2";
      ctx.beginPath();
      ctx.arc(mx + (npc.x / TILE_SIZE) * scale, my + (npc.y / TILE_SIZE) * scale, hasReq ? 3.2 : 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Çiftlik köpeği
  if (state.pet) {
    ctx.fillStyle = "#f29d38";
    ctx.fillRect(
      mx + (state.pet.x / TILE_SIZE) * scale - 1.5,
      my + (state.pet.y / TILE_SIZE) * scale - 1.5,
      3,
      3
    );
  }

  // Oyuncu
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#c83e37";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(mx + (state.player.x / TILE_SIZE) * scale, my + (state.player.y / TILE_SIZE) * scale, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawShop(ctx) {
  const x = 13 * TILE_SIZE;
  const y = 2 * TILE_SIZE;
  const w = 4 * TILE_SIZE;
  const h = 2 * TILE_SIZE;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fillRect(x + 4, y + h - 4, w - 4, 10);

  // Arka karanlık iç alan
  ctx.fillStyle = "#4a2c18";
  ctx.fillRect(x + 8, y + 32, w - 16, 26);

  // Ahşap tezgah gövdesi (dikey tahta dokulu)
  ctx.fillStyle = "#a66c3b";
  ctx.fillRect(x + 6, y + 54, w - 12, h - 56);
  ctx.strokeStyle = "rgba(65, 36, 15, 0.35)";
  ctx.lineWidth = 1.5;
  for (let px = x + 18; px < x + w - 10; px += 14) {
    ctx.beginPath();
    ctx.moveTo(px, y + 54);
    ctx.lineTo(px, y + h - 2);
    ctx.stroke();
  }
  // Tezgah üst tablası
  ctx.fillStyle = "#c98f55";
  ctx.fillRect(x + 3, y + 50, w - 6, 8);
  ctx.strokeStyle = "#5c3618";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 6, y + 54, w - 12, h - 56);
  ctx.strokeRect(x + 3, y + 50, w - 6, 8);

  // Tezgah üstü renkli meyve/sebze kasaları
  const crates = [
    { cx: x + 16, col: "#e03e36" }, // Domates
    { cx: x + 52, col: "#f28123" }, // Havuç
    { cx: x + 88, col: "#e8c454" }, // Buğday/Kavun
    { cx: x + 124, col: "#e83b64" }, // Çilek
    { cx: x + 156, col: "#67b854" }, // Yeşillik
  ];
  for (const cr of crates) {
    ctx.fillStyle = "#7a4a24";
    ctx.fillRect(cr.cx, y + 39, 26, 13);
    ctx.fillStyle = cr.col;
    ctx.beginPath();
    ctx.arc(cr.cx + 7, y + 41, 4.5, 0, Math.PI * 2);
    ctx.arc(cr.cx + 14, y + 39, 4.5, 0, Math.PI * 2);
    ctx.arc(cr.cx + 20, y + 41, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ön destek direkleri
  ctx.fillStyle = "#6e4222";
  ctx.fillRect(x + 6, y + 30, 7, 24);
  ctx.fillRect(x + w - 13, y + 30, 7, 24);

  // Tente altı gölgesi
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.fillRect(x + 2, y + 34, w - 4, 5);

  // Çizgili ve dalgalı uçlu kumaş tente
  const stripes = 8;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#c4352d" : "#f7edd8";
    ctx.fillRect(x + i * sw, y + 6, sw, 26);
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + 32, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  ctx.strokeStyle = "#5c251c";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y + 6, w, 26);

  // Ahşap tabela
  ctx.fillStyle = "#4d2c19";
  ctx.fillRect(x + 36, y + 66, w - 72, 20);
  ctx.strokeStyle = "#c98f55";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 36, y + 66, w - 72, 20);
  ctx.fillStyle = "#fff5d6";
  ctx.font = "bold 11.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PAZAR & TOHUM", x + w / 2, y + 80);
}

function drawMineEntrance(ctx, time, isNight) {
  const x = 18 * TILE_SIZE;
  const y = 2 * TILE_SIZE;
  const w = 2 * TILE_SIZE;
  const h = 2 * TILE_SIZE;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h - 4, w * 0.48, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Kaya tepesi
  ctx.fillStyle = "#6c6760";
  ctx.beginPath();
  ctx.moveTo(x + 4, y + h - 6);
  ctx.quadraticCurveTo(x + 6, y + 6, x + w / 2, y + 4);
  ctx.quadraticCurveTo(x + w - 6, y + 6, x + w - 4, y + h - 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#45413c";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Kaya ışık vurgusu
  ctx.fillStyle = "#857f77";
  ctx.beginPath();
  ctx.ellipse(x + 30, y + 22, 14, 7, -0.3, 0, Math.PI * 2);
  ctx.ellipse(x + 66, y + 26, 12, 6, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Karanlık mağara ağzı
  ctx.fillStyle = "#1c1816";
  ctx.beginPath();
  ctx.arc(x + w / 2, y + h - 18, 22, Math.PI, 0);
  ctx.lineTo(x + w / 2 + 22, y + h - 6);
  ctx.lineTo(x + w / 2 - 22, y + h - 6);
  ctx.closePath();
  ctx.fill();

  // Ahşap destek direkleri ve üst kiriş
  ctx.fillStyle = "#7d4c24";
  ctx.fillRect(x + 22, y + 44, 7, 46);
  ctx.fillRect(x + w - 29, y + 44, 7, 46);
  ctx.fillStyle = "#965e30";
  ctx.fillRect(x + 18, y + 40, w - 36, 8);
  ctx.strokeStyle = "#472911";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 18, y + 40, w - 36, 8);

  // Minik maden rayları
  ctx.strokeStyle = "#7a7a82";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 40, y + h - 16);
  ctx.lineTo(x + 40, y + h + 2);
  ctx.moveTo(x + 56, y + h - 16);
  ctx.lineTo(x + 56, y + h + 2);
  ctx.stroke();

  // Asılı parlayan maden feneri
  const flicker = 0.85 + Math.sin(time * 9) * 0.15;
  ctx.fillStyle = isNight ? `rgba(255, 224, 102, ${flicker})` : "#ffd24d";
  ctx.beginPath();
  ctx.arc(x + 25, y + 54, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Tabela
  ctx.fillStyle = "#4a2c18";
  ctx.fillRect(x + 20, y + 24, w - 40, 15);
  ctx.fillStyle = "#ffe9a8";
  ctx.font = "bold 9.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("MADEN ⛏️", x + w / 2, y + 35);
}

function drawBeehive(ctx, x, y, hasHoney, time) {
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 39, 13, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ahşap ayaklar & kovan gövdesi
  ctx.fillStyle = "#6e4222";
  ctx.fillRect(x + 14, y + 32, 4, 8);
  ctx.fillRect(x + 30, y + 32, 4, 8);

  ctx.fillStyle = "#e0a93b";
  ctx.beginPath();
  ctx.roundRect(x + 11, y + 14, 26, 20, 4);
  ctx.fill();
  ctx.strokeStyle = "#7a4c0b";
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Kovan yatay çizgileri ve giriş deliği
  ctx.fillStyle = "#b57e1d";
  ctx.fillRect(x + 12, y + 20, 24, 2);
  ctx.fillRect(x + 12, y + 27, 24, 2);
  ctx.fillStyle = "#3a2104";
  ctx.beginPath();
  ctx.arc(x + 24, y + 25, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Üçgen kovan çatısı
  ctx.fillStyle = "#8c5327";
  ctx.beginPath();
  ctx.moveTo(x + 8, y + 16);
  ctx.lineTo(x + 24, y + 5);
  ctx.lineTo(x + 40, y + 16);
  ctx.closePath();
  ctx.fill();

  // Etrafında uçuşan 2 minik arı
  for (let i = 0; i < 2; i++) {
    const bx = x + 24 + Math.cos(time * 4.5 + i * 3.1) * 14;
    const by = y + 16 + Math.sin(time * 6 + i * 2.4) * 7;
    ctx.fillStyle = "#ffd93b";
    ctx.beginPath();
    ctx.arc(bx, by, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#222";
    ctx.fillRect(bx - 1, by - 1, 1.4, 2);
  }

  if (hasHoney) {
    const floatY = Math.sin(time * 4.2) * 2.5;
    ctx.font = "14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🍯", x + 24, y + 4 + floatY);
  }
}

function drawForageItem(ctx, x, y, forageId, time) {
  const pulse = Math.sin(time * 3.5 + x * 0.1) * 1.2;
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 36, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (forageId === "bogurtlen") {
    ctx.fillStyle = "#2e7332";
    ctx.beginPath();
    ctx.arc(x + 24, y + 26, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5b3b96";
    [
      [19, 25],
      [28, 24],
      [23, 30],
    ].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(x + dx, y + dy + pulse * 0.4, 3.6, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (forageId === "mantar") {
    ctx.fillStyle = "#f2e6d0";
    ctx.fillRect(x + 20, y + 24, 8, 12);
    ctx.fillStyle = "#d93b32";
    ctx.beginPath();
    ctx.arc(x + 24, y + 24 + pulse * 0.4, 11, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#fff7e6";
    ctx.beginPath();
    ctx.arc(x + 19, y + 19 + pulse * 0.4, 2.2, 0, Math.PI * 2);
    ctx.arc(x + 27, y + 18 + pulse * 0.4, 2, 0, Math.PI * 2);
    ctx.arc(x + 24, y + 15 + pulse * 0.4, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (forageId === "truf") {
    ctx.fillStyle = "#4d321c";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 27 + pulse * 0.3, 10, 8, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#6e492b";
    ctx.beginPath();
    ctx.ellipse(x + 21, y + 24 + pulse * 0.3, 5, 3.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffe066";
    ctx.fillRect(x + 31, y + 16, 2, 6);
    ctx.fillRect(x + 29, y + 18, 6, 2);
  } else if (forageId === "sifali_ot") {
    ctx.fillStyle = "#2b7a3d";
    ctx.beginPath();
    ctx.ellipse(x + 17, y + 27, 8, 4, -0.5, 0, Math.PI * 2);
    ctx.ellipse(x + 31, y + 27, 8, 4, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8cf062";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 21 + pulse * 0.4, 5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff4a3";
    ctx.beginPath();
    ctx.arc(x + 24, y + 15 + pulse * 0.4, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (forageId === "inci") {
    ctx.fillStyle = "#b89cb0";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 28, 12, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e6d4e0";
    ctx.beginPath();
    ctx.ellipse(x + 24, y + 24, 10, 6, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#fffdf7";
    ctx.beginPath();
    ctx.arc(x + 24, y + 26 + pulse * 0.3, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#9be5ff";
    ctx.beginPath();
    ctx.arc(x + 22.5, y + 24.5 + pulse * 0.3, 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (forageId === "denizyildizi") {
    ctx.fillStyle = "#f28530";
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const a2 = a + Math.PI / 5;
      const px = x + 24 + Math.cos(a) * 11;
      const py = y + 25 + Math.sin(a) * 11 + pulse * 0.3;
      const ix = x + 24 + Math.cos(a2) * 4.5;
      const iy = y + 25 + Math.sin(a2) * 4.5 + pulse * 0.3;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();
  } else if (forageId === "mercan") {
    ctx.strokeStyle = "#e6495c";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + 24, y + 34);
    ctx.lineTo(x + 24, y + 17 + pulse * 0.3);
    ctx.moveTo(x + 24, y + 27);
    ctx.lineTo(x + 15, y + 19 + pulse * 0.3);
    ctx.moveTo(x + 24, y + 25);
    ctx.lineTo(x + 33, y + 18 + pulse * 0.3);
    ctx.stroke();
  } else if (forageId === "buz_cicegi") {
    ctx.fillStyle = "#8ce0ff";
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI * 2) / 6;
      ctx.beginPath();
      ctx.ellipse(x + 24 + Math.cos(a) * 6, y + 24 + Math.sin(a) * 6 + pulse * 0.3, 4.5, 2.2, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x + 24, y + 24 + pulse * 0.3, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (forageId === "safir") {
    ctx.fillStyle = "#2b7de9";
    ctx.beginPath();
    ctx.moveTo(x + 24, y + 13 + pulse * 0.3);
    ctx.lineTo(x + 34, y + 24 + pulse * 0.3);
    ctx.lineTo(x + 24, y + 35 + pulse * 0.3);
    ctx.lineTo(x + 14, y + 24 + pulse * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.beginPath();
    ctx.moveTo(x + 24, y + 16 + pulse * 0.3);
    ctx.lineTo(x + 29, y + 24 + pulse * 0.3);
    ctx.lineTo(x + 24, y + 25 + pulse * 0.3);
    ctx.closePath();
    ctx.fill();
  } else {
    // Vadi çiçeği
    ctx.fillStyle = "#3a8f3d";
    ctx.fillRect(x + 22.5, y + 24, 3, 12);
    ctx.fillStyle = "#ffe066";
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(x + 24 + Math.cos(a) * 6, y + 20 + Math.sin(a) * 6 + pulse * 0.4, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#e07a24";
    ctx.beginPath();
    ctx.arc(x + 24, y + 20 + pulse * 0.4, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDog(ctx, pet, time, playerNear) {
  const moving = Math.hypot(pet.vx || 0, pet.vy || 0) > 4;
  const bob = moving ? Math.abs(Math.sin(time * 11)) * 2.2 : 0;
  const x = pet.x;
  const y = pet.y - bob;

  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(pet.x, pet.y + 11, 12, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sallanan kuyruk
  const wag = Math.sin(time * (pet.pettedToday ? 16 : 9)) * 4;
  ctx.strokeStyle = "#b57435";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 1);
  ctx.lineTo(x - 16, y - 6 + wag * 0.5);
  ctx.stroke();

  // Gövde & bacaklar
  ctx.fillStyle = "#c9853e";
  ctx.fillRect(x - 8, y + 5, 3.5, 7);
  ctx.fillRect(x + 4, y + 5, 3.5, 7);
  ctx.beginPath();
  ctx.roundRect(x - 11, y - 5, 21, 12, 5);
  ctx.fill();

  // Kırmızı tasma
  ctx.fillStyle = "#d93b32";
  ctx.fillRect(x + 5, y - 4, 4, 9);

  // Kafa & kulaklar
  ctx.fillStyle = "#d6934b";
  ctx.beginPath();
  ctx.arc(x + 11, y - 4, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#7a471d";
  ctx.beginPath();
  ctx.ellipse(x + 7, y - 6, 3, 5.5, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Göz & burun
  ctx.fillStyle = "#222";
  ctx.fillRect(x + 12, y - 6, 2, 2);
  ctx.beginPath();
  ctx.arc(x + 18, y - 3, 2, 0, Math.PI * 2);
  ctx.fill();

  if (playerNear) {
    ctx.fillStyle = "rgba(24, 18, 14, 0.82)";
    ctx.beginPath();
    ctx.roundRect(x - 42, y - 34, 84, 20, 10);
    ctx.fill();
    ctx.fillStyle = "#fff6d6";
    ctx.font = "bold 10.5px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(pet.pettedToday ? "🐾 Karabaş ❤️" : "[E] Karabaş'ı Sev", x, y - 20);
  } else if (!pet.pettedToday) {
    const floatY = Math.sin(time * 4) * 2;
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🐾", x + 6, y - 15 + floatY);
  }
}

function drawWishingFountain(ctx, time, wishedToday) {
  const x = 7 * TILE_SIZE;
  const y = 5 * TILE_SIZE;
  const w = 2 * TILE_SIZE;
  const h = 2 * TILE_SIZE;
  const cx = x + w / 2;
  const cy = y + h / 2;

  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 28, 42, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Taş havuz dış çemberi
  ctx.fillStyle = "#918c84";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 10, 38, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#59544d";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Berrak parlayan su havuzu
  ctx.fillStyle = "#3db8e8";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 8, 30, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Merkez taş sütun + fıskiye suyu
  ctx.fillStyle = "#aba69e";
  ctx.fillRect(cx - 7, cy - 16, 14, 24);
  ctx.beginPath();
  ctx.ellipse(cx, cy - 16, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Zıplayan su damlaları
  const jet = Math.sin(time * 7) * 3;
  ctx.fillStyle = wishedToday ? "#9be5ff" : "#ffe67a";
  ctx.beginPath();
  ctx.arc(cx, cy - 23 + jet * 0.5, 4.5, 0, Math.PI * 2);
  ctx.arc(cx - 10, cy - 12 + Math.abs(jet), 2.5, 0, Math.PI * 2);
  ctx.arc(cx + 10, cy - 12 + Math.abs(jet), 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#3a2514";
  ctx.font = "bold 9.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("DİLEK ÇEŞMESİ", cx, y + h - 2);
}

function drawValleyGate(ctx, x, y, w, h, label, time) {
  // Ahşap vadi geçiş kemeri & parlayan fenerler
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.fillRect(x + 2, y + h - 8, w - 4, 8);

  // Sol/sağ veya üst/alt ahşap sütunlar
  ctx.fillStyle = "#6e411e";
  ctx.fillRect(x + 4, y + 4, 10, h - 8);
  ctx.fillRect(x + w - 14, y + 4, 10, h - 8);
  ctx.fillStyle = "#965e30";
  ctx.fillRect(x + 2, y + 4, w - 4, 12);
  ctx.strokeStyle = "#452610";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 2, y + 4, w - 4, 12);

  // Parlayan geçiş fenerleri
  const glow = 0.75 + Math.sin(time * 5) * 0.25;
  ctx.fillStyle = `rgba(255, 224, 90, ${glow})`;
  ctx.beginPath();
  ctx.arc(x + 9, y + 18, 4.5, 0, Math.PI * 2);
  ctx.arc(x + w - 9, y + 18, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Vadi tabelası (ekran/harita kenarından kırpılmaması için hizalanır)
  const cx = Math.max(70, Math.min(MAP_COLS * TILE_SIZE - 70, x + w / 2));
  const cy = Math.max(18, Math.min(MAP_ROWS * TILE_SIZE - 18, y + h / 2 + 4));
  ctx.fillStyle = "rgba(42, 24, 12, 0.9)";
  ctx.beginPath();
  ctx.roundRect(cx - 64, cy - 11, 128, 22, 8);
  ctx.fill();
  ctx.strokeStyle = "#e0b05c";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#fff5d6";
  ctx.font = "bold 10.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, cx, cy + 4);
}

function drawValleyMarket(ctx, x, y, title, stripeA, stripeB, crateColors) {
  const w = 3 * TILE_SIZE;
  const h = 2 * TILE_SIZE;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(0, 0, 0, 0.26)";
  ctx.fillRect(x + 4, y + h - 5, w - 4, 10);

  // Arka iç alan + tezgah gövdesi
  ctx.fillStyle = "#472c18";
  ctx.fillRect(x + 6, y + 30, w - 12, 26);
  ctx.fillStyle = "#9c6434";
  ctx.fillRect(x + 6, y + 52, w - 12, h - 54);
  ctx.fillStyle = "#c48b52";
  ctx.fillRect(x + 3, y + 48, w - 6, 8);
  ctx.strokeStyle = "#543116";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 6, y + 52, w - 12, h - 54);

  // Ürün kasaları
  crateColors.forEach((col, idx) => {
    const cx = x + 16 + idx * 40;
    ctx.fillStyle = "#6e4220";
    ctx.fillRect(cx, y + 37, 26, 12);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx + 8, y + 39, 4.5, 0, Math.PI * 2);
    ctx.arc(cx + 18, y + 39, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Çizgili tente
  const stripes = 6;
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    ctx.fillRect(x + i * sw, y + 6, sw, 24);
    ctx.beginPath();
    ctx.arc(x + i * sw + sw / 2, y + 30, sw / 2, 0, Math.PI);
    ctx.fill();
  }
  ctx.strokeStyle = "#3a2210";
  ctx.lineWidth = 1.8;
  ctx.strokeRect(x, y + 6, w, 24);

  // Tabela
  ctx.fillStyle = "#3f2413";
  ctx.fillRect(x + 14, y + 64, w - 28, 19);
  ctx.strokeStyle = "#d9a55b";
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x + 14, y + 64, w - 28, 19);
  ctx.fillStyle = "#fff6d6";
  ctx.font = "bold 10.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(title, x + w / 2, y + 77);
}

function drawCampfire(ctx, time) {
  const x = 10 * TILE_SIZE;
  const y = 11 * TILE_SIZE;
  const cx = x + 24;
  const cy = y + 26;

  // Sıcak zemin parıltısı
  const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
  glow.addColorStop(0, "rgba(255, 170, 50, 0.38)");
  glow.addColorStop(1, "rgba(255, 140, 30, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fill();

  // Çember taşlar
  ctx.fillStyle = "#7a756d";
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 13, cy + 4 + Math.sin(a) * 8, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Çapraz odunlar
  ctx.strokeStyle = "#5c3416";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy + 7);
  ctx.lineTo(cx + 10, cy - 1);
  ctx.moveTo(cx + 10, cy + 7);
  ctx.lineTo(cx - 10, cy - 1);
  ctx.stroke();

  // Titreyen alev
  const flick = Math.sin(time * 14) * 2.5;
  ctx.fillStyle = "#ff6a1a";
  ctx.beginPath();
  ctx.moveTo(cx - 8, cy + 4);
  ctx.quadraticCurveTo(cx, cy - 18 + flick, cx + 8, cy + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffe052";
  ctx.beginPath();
  ctx.moveTo(cx - 4.5, cy + 3);
  ctx.quadraticCurveTo(cx, cy - 10 - flick * 0.6, cx + 4.5, cy + 3);
  ctx.closePath();
  ctx.fill();
}

function drawLighthouse(ctx, time, isNight) {
  const x = 4 * TILE_SIZE;
  const y = 2 * TILE_SIZE;
  const w = 2 * TILE_SIZE;
  const h = 3 * TILE_SIZE;
  const cx = x + w / 2;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(50, 36, 18, 0.28)";
  ctx.beginPath();
  ctx.ellipse(cx + 8, y + h - 8, 36, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dönen deniz feneri ışık hüzmesi
  ctx.save();
  ctx.translate(cx, y + 26);
  ctx.rotate(time * 0.65);
  const beam = ctx.createLinearGradient(0, 0, 150, 0);
  beam.addColorStop(0, isNight ? "rgba(255, 240, 150, 0.45)" : "rgba(255, 245, 190, 0.16)");
  beam.addColorStop(1, "rgba(255, 240, 150, 0)");
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, -6);
  ctx.lineTo(150, -34);
  ctx.lineTo(150, 34);
  ctx.lineTo(0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Kırmızı-beyaz çizgili kule gövdesi
  const bands = [
    { y0: y + 36, y1: y + 58, w0: 15, w1: 18, col: "#f7f3eb" },
    { y0: y + 58, y1: y + 82, w0: 18, w1: 22, col: "#d63b33" },
    { y0: y + 82, y1: y + 108, w0: 22, w1: 26, col: "#f7f3eb" },
    { y0: y + 108, y1: y + h - 8, w0: 26, w1: 30, col: "#d63b33" },
  ];
  for (const b of bands) {
    ctx.fillStyle = b.col;
    ctx.beginPath();
    ctx.moveTo(cx - b.w0, b.y0);
    ctx.lineTo(cx + b.w0, b.y0);
    ctx.lineTo(cx + b.w1, b.y1);
    ctx.lineTo(cx - b.w1, b.y1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = "#4d231d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 15, y + 36);
  ctx.lineTo(cx - 30, y + h - 8);
  ctx.lineTo(cx + 30, y + h - 8);
  ctx.lineTo(cx + 15, y + 36);
  ctx.stroke();

  // Fener camı + kırmızı kubbe
  ctx.fillStyle = "#ffe570";
  ctx.fillRect(cx - 12, y + 18, 24, 18);
  ctx.strokeStyle = "#3a2518";
  ctx.strokeRect(cx - 12, y + 18, 24, 18);
  ctx.fillStyle = "#b82d25";
  ctx.beginPath();
  ctx.moveTo(cx - 16, y + 19);
  ctx.lineTo(cx, y + 3);
  ctx.lineTo(cx + 16, y + 19);
  ctx.closePath();
  ctx.fill();
}

function drawHouseInterior(ctx, state, time) {
  const decor = state.houseDecor || {};
  const isNight = state.minutes >= 1110;
  const rx = 9 * TILE_SIZE;
  const ry = 5 * TILE_SIZE;
  const rw = 12 * TILE_SIZE;
  const rh = 10 * TILE_SIZE;

  // Dış karanlık çerçeve
  ctx.fillStyle = "#140f0c";
  ctx.fillRect(0, 0, MAP_COLS * TILE_SIZE, MAP_ROWS * TILE_SIZE);

  // Sıcak ahşap parke zemin (gerçekçi kalas ek yerleri + hafif renk tonlaması)
  const floorGrad = ctx.createLinearGradient(rx, ry + TILE_SIZE, rx, ry + rh - TILE_SIZE);
  floorGrad.addColorStop(0, "#cfa06a");
  floorGrad.addColorStop(0.5, "#c4925c");
  floorGrad.addColorStop(1, "#b3814c");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(rx + TILE_SIZE, ry + TILE_SIZE, rw - 2 * TILE_SIZE, rh - 2 * TILE_SIZE);

  ctx.strokeStyle = "rgba(84, 48, 18, 0.28)";
  ctx.lineWidth = 1.2;
  for (let py = ry + TILE_SIZE, rowIdx = 0; py < ry + rh - TILE_SIZE; py += 16, rowIdx++) {
    ctx.beginPath();
    ctx.moveTo(rx + TILE_SIZE, py);
    ctx.lineTo(rx + rw - TILE_SIZE, py);
    ctx.stroke();
    // Dikey parke birleşim çizgileri (tuğla düzeni)
    const offset = (rowIdx % 2) * 36;
    for (let px = rx + TILE_SIZE + 28 + offset; px < rx + rw - TILE_SIZE; px += 72) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, py + 16);
      ctx.stroke();
    }
  }

  // Duvar dibi yumuşak ortam gölgesi (Ambient Occlusion)
  const topShadow = ctx.createLinearGradient(0, ry + TILE_SIZE, 0, ry + TILE_SIZE + 20);
  topShadow.addColorStop(0, "rgba(28, 14, 6, 0.34)");
  topShadow.addColorStop(1, "rgba(28, 14, 6, 0)");
  ctx.fillStyle = topShadow;
  ctx.fillRect(rx + TILE_SIZE, ry + TILE_SIZE, rw - 2 * TILE_SIZE, 20);

  // Ahşap duvarlar + krem üst duvar kağıdı + koyu süpürgelik
  ctx.fillStyle = "#5c3418";
  ctx.fillRect(rx, ry, rw, TILE_SIZE);
  ctx.fillRect(rx, ry + rh - TILE_SIZE, rw, TILE_SIZE);
  ctx.fillRect(rx, ry, TILE_SIZE, rh);
  ctx.fillRect(rx + rw - TILE_SIZE, ry, TILE_SIZE, rh);

  // Kuzey iç duvar yüzeyi (sıcak krem sıva + ahşap lambri alt şerit)
  ctx.fillStyle = "#ebd8b7";
  ctx.fillRect(rx + TILE_SIZE, ry + 6, rw - 2 * TILE_SIZE, TILE_SIZE - 16);
  ctx.fillStyle = "#8c572e";
  ctx.fillRect(rx + TILE_SIZE, ry + TILE_SIZE - 12, rw - 2 * TILE_SIZE, 12);
  ctx.fillStyle = "#522e14";
  ctx.fillRect(rx + TILE_SIZE, ry + TILE_SIZE - 2, rw - 2 * TILE_SIZE, 2);

  // Kuzey duvarda 2 adet perdeli pencere + içeri süzülen gün/ay ışığı
  [12 * TILE_SIZE + 8, 16 * TILE_SIZE + 4].forEach((wx) => {
    const wy = ry + 8;
    // Pencereden parkeye vuran ışık hüzmesi
    const lightGrad = ctx.createLinearGradient(wx, wy + 34, wx, wy + 125);
    lightGrad.addColorStop(0, isNight ? "rgba(130, 175, 235, 0.16)" : "rgba(255, 244, 185, 0.24)");
    lightGrad.addColorStop(1, "rgba(255, 244, 185, 0)");
    ctx.fillStyle = lightGrad;
    ctx.beginPath();
    ctx.moveTo(wx, wy + 38);
    ctx.lineTo(wx + 42, wy + 38);
    ctx.lineTo(wx + 54, wy + 122);
    ctx.lineTo(wx - 12, wy + 122);
    ctx.closePath();
    ctx.fill();

    // Cam ve çerçeve
    ctx.fillStyle = isNight ? "#243b61" : "#8fd1f5";
    ctx.fillRect(wx, wy, 42, 28);
    ctx.strokeStyle = "#6e411e";
    ctx.lineWidth = 3;
    ctx.strokeRect(wx, wy, 42, 28);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(wx + 21, wy);
    ctx.lineTo(wx + 21, wy + 28);
    ctx.moveTo(wx, wy + 14);
    ctx.lineTo(wx + 42, wy + 14);
    ctx.stroke();

    // Kumaş perdeler (sağ ve sol)
    ctx.fillStyle = "#c4453d";
    ctx.fillRect(wx - 4, wy - 1, 9, 30);
    ctx.fillRect(wx + 37, wy - 1, 9, 30);
  });

  // Püsküllü Anadolu Kilimi (salonun ortasında — oyunla hazır)
  {
    const hx = 12.8 * TILE_SIZE;
    const hy = 9 * TILE_SIZE;
    const hw = 4.4 * TILE_SIZE;
    const hh = 3 * TILE_SIZE;
    // Püsküller
    ctx.fillStyle = "#f2e2c2";
    for (let fy = hy + 6; fy < hy + hh - 4; fy += 8) {
      ctx.fillRect(hx - 5, fy, 5, 3);
      ctx.fillRect(hx + hw, fy, 5, 3);
    }
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(hx + 3, hy + 4, hw, hh);
    ctx.fillStyle = "#9e2929";
    ctx.fillRect(hx, hy, hw, hh);
    ctx.strokeStyle = "#f0c654";
    ctx.lineWidth = 3;
    ctx.strokeRect(hx + 8, hy + 8, hw - 16, hh - 16);
    ctx.strokeStyle = "#f7ead0";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(hx + 15, hy + 15, hw - 30, hh - 30);
    ctx.fillStyle = "#265278";
    ctx.beginPath();
    ctx.moveTo(hx + hw / 2, hy + 22);
    ctx.lineTo(hx + hw * 0.72, hy + hh / 2);
    ctx.lineTo(hx + hw / 2, hy + hh - 22);
    ctx.lineTo(hx + hw * 0.28, hy + hh / 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f0c654";
    ctx.beginPath();
    ctx.arc(hx + hw / 2, hy + hh / 2, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  // Çıkış paspası (alt orta)
  const ex = 14 * TILE_SIZE;
  const ey = 14 * TILE_SIZE;
  ctx.fillStyle = "#9e3d2b";
  ctx.fillRect(ex + 6, ey + 6, 2 * TILE_SIZE - 12, TILE_SIZE - 12);
  ctx.strokeStyle = "#f2cf7e";
  ctx.lineWidth = 2;
  ctx.strokeRect(ex + 10, ey + 10, 2 * TILE_SIZE - 20, TILE_SIZE - 20);
  ctx.fillStyle = "#fff6d6";
  ctx.font = "bold 10.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🚪 DIŞARI ÇIK", ex + TILE_SIZE, ey + 28);

  // Doğal Eşya 1: Ahşap Yemek Masası & 2 Sandalye (sol alt: cols 10..11, rows 11..12)
  const tx = 10.3 * TILE_SIZE;
  const ty = 11.2 * TILE_SIZE;
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(tx + 38, ty + 46, 38, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Sandalyeler
  ctx.fillStyle = "#7a4923";
  ctx.fillRect(tx - 8, ty + 14, 14, 24);
  ctx.fillRect(tx + 70, ty + 14, 14, 24);
  // Masa tablası
  ctx.fillStyle = "#9c6232";
  ctx.beginPath();
  ctx.roundRect(tx + 4, ty + 6, 68, 38, 6);
  ctx.fill();
  ctx.strokeStyle = "#593315";
  ctx.lineWidth = 2;
  ctx.stroke();
  // Masa örtüsü şeridi + çiçek vazosu
  ctx.fillStyle = "#f7edd8";
  ctx.fillRect(tx + 28, ty + 6, 20, 38);
  ctx.fillStyle = "#4888b8";
  ctx.beginPath();
  ctx.arc(tx + 38, ty + 23, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff85a2";
  ctx.beginPath();
  ctx.arc(tx + 36, ty + 18, 3, 0, Math.PI * 2);
  ctx.arc(tx + 41, ty + 19, 3, 0, Math.PI * 2);
  ctx.fill();

  // Yatak + Başucu Komodini & Gece Lambası (sol üst: cols 10..11, rows 6..7)
  const bx = 10 * TILE_SIZE;
  const by = 6 * TILE_SIZE;
  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.fillRect(bx + 7, by + 10, 2 * TILE_SIZE - 8, 2 * TILE_SIZE - 8);
  // Karyola çerçevesi
  ctx.fillStyle = "#5c3417";
  ctx.beginPath();
  ctx.roundRect(bx + 4, by + 4, 2 * TILE_SIZE - 8, 2 * TILE_SIZE - 8, 6);
  ctx.fill();
  // Yastıklar
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.roundRect(bx + 10, by + 10, 34, 20, 5);
  ctx.roundRect(bx + 50, by + 10, 34, 20, 5);
  ctx.fill();
  // Desenli yorgan + katlama şeridi
  ctx.fillStyle = "#e8d6b8";
  ctx.fillRect(bx + 9, by + 32, 2 * TILE_SIZE - 18, 8);
  ctx.fillStyle = "#c4423b";
  ctx.fillRect(bx + 9, by + 40, 2 * TILE_SIZE - 18, 2 * TILE_SIZE - 50);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.fillRect(bx + 9, by + 56, 2 * TILE_SIZE - 18, 6);
  ctx.fillStyle = "#fff7df";
  ctx.font = "bold 10px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🛏️ YATAK", bx + TILE_SIZE, by + 72);

  // Başucu komodini & sıcak abajur
  const nx = 12 * TILE_SIZE + 4;
  const ny = 6 * TILE_SIZE + 8;
  ctx.fillStyle = "#7a4a24";
  ctx.fillRect(nx, ny, 24, 24);
  ctx.strokeStyle = "#4d2a12";
  ctx.strokeRect(nx, ny, 24, 24);
  ctx.fillStyle = isNight ? "#ffe575" : "#f2d68a";
  ctx.beginPath();
  ctx.arc(nx + 12, ny + 9, 6.5, 0, Math.PI * 2);
  ctx.fill();
  if (isNight) {
    const lg = ctx.createRadialGradient(nx + 12, ny + 9, 3, nx + 12, ny + 9, 55);
    lg.addColorStop(0, "rgba(255, 224, 120, 0.36)");
    lg.addColorStop(1, "rgba(255, 224, 120, 0)");
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(nx + 12, ny + 9, 55, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mutfak Ocağı, Lavabo & Kesme Tahtası (sağ üst: cols 17..19, row 6)
  const sx = 17 * TILE_SIZE;
  const sy = 6 * TILE_SIZE;
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.fillRect(sx + 4, sy + 8, 3 * TILE_SIZE - 4, TILE_SIZE - 2);
  ctx.fillStyle = "#7a4c26";
  ctx.fillRect(sx + 2, sy + 2, 3 * TILE_SIZE - 4, TILE_SIZE - 4);
  ctx.fillStyle = "#e6e0d5";
  ctx.fillRect(sx + 5, sy + 5, 3 * TILE_SIZE - 10, TILE_SIZE - 12);
  // Ocak gözleri
  ctx.fillStyle = "#2b2b2b";
  ctx.beginPath();
  ctx.arc(sx + 22, sy + 21, 8.5, 0, Math.PI * 2);
  ctx.arc(sx + 44, sy + 21, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff782b";
  ctx.beginPath();
  ctx.arc(sx + 22, sy + 21, 3.8, 0, Math.PI * 2);
  ctx.fill();
  // Kesme tahtası & çelik lavabo
  ctx.fillStyle = "#c48d52";
  ctx.fillRect(sx + 66, sy + 11, 24, 19);
  ctx.fillStyle = "#a3b4bf";
  ctx.fillRect(sx + 100, sy + 9, 34, 24);
  ctx.fillStyle = "#718896";
  ctx.fillRect(sx + 104, sy + 13, 26, 16);
  ctx.fillStyle = "#362214";
  ctx.font = "bold 9.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🍳 MUTFAK", sx + 1.5 * TILE_SIZE, sy + 43);

  // Taş Şömine (kuzey duvar orta) + sıcak oda ışığı
  {
    const fx = 13.8 * TILE_SIZE;
    const fy = 5 * TILE_SIZE;
    const fcx = fx + TILE_SIZE;
    const fg = ctx.createRadialGradient(fcx, fy + TILE_SIZE + 8, 8, fcx, fy + TILE_SIZE + 8, 120);
    fg.addColorStop(0, "rgba(255, 155, 55, 0.35)");
    fg.addColorStop(1, "rgba(255, 140, 40, 0)");
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(fcx, fy + TILE_SIZE + 8, 120, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#756f68";
    ctx.fillRect(fx, fy + 2, 2 * TILE_SIZE, TILE_SIZE + 10);
    ctx.fillStyle = "#5c381a";
    ctx.fillRect(fx - 4, fy + 22, 2 * TILE_SIZE + 8, 6);
    ctx.fillStyle = "#1c130e";
    ctx.beginPath();
    ctx.arc(fcx, fy + TILE_SIZE + 10, 21, Math.PI, 0);
    ctx.fill();
    const fl = Math.sin(time * 13) * 2.5;
    ctx.fillStyle = "#ff6a1a";
    ctx.beginPath();
    ctx.moveTo(fcx - 11, fy + TILE_SIZE + 10);
    ctx.quadraticCurveTo(fcx, fy + TILE_SIZE - 14 + fl, fcx + 11, fy + TILE_SIZE + 10);
    ctx.fill();
    ctx.fillStyle = "#ffe052";
    ctx.beginPath();
    ctx.moveTo(fcx - 6, fy + TILE_SIZE + 10);
    ctx.quadraticCurveTo(fcx, fy + TILE_SIZE - 6 - fl * 0.5, fcx + 6, fy + TILE_SIZE + 10);
    ctx.fill();
  }

  // Altın Çerçeveli Vadi Tablosu
  {
    const px = 10.4 * TILE_SIZE;
    const py = 5 * TILE_SIZE + 7;
    ctx.fillStyle = "#c99634";
    ctx.fillRect(px, py, 56, 32);
    ctx.fillStyle = "#7cc7f0";
    ctx.fillRect(px + 4, py + 4, 48, 13);
    ctx.fillStyle = "#4fa345";
    ctx.fillRect(px + 4, py + 17, 48, 11);
    ctx.fillStyle = "#ffe066";
    ctx.beginPath();
    ctx.arc(px + 15, py + 10, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Terakota Salon Saksısı (sağ alt köşe)
  {
    const px = 18.7 * TILE_SIZE;
    const py = 12.2 * TILE_SIZE;
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.beginPath();
    ctx.ellipse(px + 24, py + 40, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b85c34";
    ctx.beginPath();
    ctx.moveTo(px + 13, py + 23);
    ctx.lineTo(px + 35, py + 23);
    ctx.lineTo(px + 31, py + 40);
    ctx.lineTo(px + 17, py + 40);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#267332";
    ctx.beginPath();
    ctx.arc(px + 24, py + 17, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4cb852";
    ctx.beginPath();
    ctx.arc(px + 20, py + 13, 8, 0, Math.PI * 2);
    ctx.arc(px + 29, py + 15, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Kadife Okuma Koltuğu (şömine karşısı)
  {
    const kx = 14 * TILE_SIZE;
    const ky = 7.7 * TILE_SIZE;
    ctx.fillStyle = "rgba(0,0,0,0.22)";
    ctx.fillRect(kx + 4, ky + 8, 78, 34);
    ctx.fillStyle = "#2c6b4f";
    ctx.beginPath();
    ctx.roundRect(kx, ky, 80, 36, 8);
    ctx.fill();
    ctx.fillStyle = "#3c8c68";
    ctx.fillRect(kx + 8, ky + 6, 64, 18);
    // Kırlent yastıklar
    ctx.fillStyle = "#f2c94c";
    ctx.beginPath();
    ctx.roundRect(kx + 11, ky + 9, 14, 14, 4);
    ctx.roundRect(kx + 55, ky + 9, 14, 14, 4);
    ctx.fill();
  }

  // Antika Kitaplık (sol duvar: col 10, rows 8.5..10)
  {
    const lx = 10 * TILE_SIZE + 2;
    const ly = 8.4 * TILE_SIZE;
    ctx.fillStyle = "#6e3f1d";
    ctx.fillRect(lx, ly, 36, 74);
    ctx.strokeStyle = "#3d200c";
    ctx.lineWidth = 2;
    ctx.strokeRect(lx, ly, 36, 74);
    const bookCols = ["#d94f3d", "#3a7ca5", "#52a854", "#e0a93b", "#8a5cb8"];
    for (let shelf = 0; shelf < 3; shelf++) {
      const sy2 = ly + 8 + shelf * 22;
      ctx.fillStyle = "#4d2a12";
      ctx.fillRect(lx + 4, sy2 + 14, 28, 3);
      for (let b = 0; b < 5; b++) {
        ctx.fillStyle = bookCols[(shelf * 2 + b) % bookCols.length];
        ctx.fillRect(lx + 5 + b * 5.2, sy2, 4.2, 14);
      }
    }
  }

  // Retro Vadi TV (col 13, row 6 — Hava Durumu & Şans Bülteni)
  {
    const tvx = 13 * TILE_SIZE + 4;
    const tvy = 6 * TILE_SIZE + 6;
    ctx.fillStyle = "#5c3417";
    ctx.fillRect(tvx, tvy + 18, 40, 16);
    ctx.fillStyle = "#3d3632";
    ctx.beginPath();
    ctx.roundRect(tvx + 2, tvy, 36, 24, 4);
    ctx.fill();
    // Parlayan TV ekranı
    const flicker = 0.85 + Math.sin(time * 8) * 0.15;
    ctx.fillStyle = `rgba(115, 210, 245, ${flicker})`;
    ctx.fillRect(tvx + 6, tvy + 4, 24, 16);
    ctx.fillStyle = "#ffe066";
    ctx.beginPath();
    ctx.arc(tvx + 33, tvy + 9, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Kupa & Hazine Vitrini (sağ duvar: col 19, rows 8.5..10)
  {
    const vx = 19 * TILE_SIZE + 6;
    const vy = 8.4 * TILE_SIZE;
    ctx.fillStyle = "#754422";
    ctx.fillRect(vx, vy, 36, 70);
    ctx.fillStyle = "rgba(180, 232, 255, 0.28)";
    ctx.fillRect(vx + 4, vy + 5, 28, 60);
    ctx.strokeStyle = "#d9a441";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(vx + 4, vy + 5, 28, 60);
    ctx.font = "14px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🏆", vx + 18, vy + 24);
    ctx.fillText("💎", vx + 18, vy + 45);
    ctx.fillText("🦪", vx + 18, vy + 63);
  }
}

function drawHotSpring(ctx, time) {
  const x = 10 * TILE_SIZE;
  const y = 7 * TILE_SIZE;
  const w = 4 * TILE_SIZE;
  const h = 3 * TILE_SIZE;
  const cx = x + w / 2;
  const cy = y + h / 2;

  // Taş çevre kayaları
  ctx.fillStyle = "#7a7c82";
  ctx.beginPath();
  ctx.ellipse(cx, cy, w * 0.48, h * 0.46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#4d5057";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Sıcak turkuaz kaplıca suyu
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, w * 0.44);
  g.addColorStop(0, "#6ee7f5");
  g.addColorStop(1, "#2ba4c9");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(cx, cy, w * 0.42, h * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Yükselen yumuşak buhar bulutları (4 adet)
  for (let i = 0; i < 4; i++) {
    const sy = ((time * 16 + i * 18) % 34);
    const sx = cx - 45 + i * 30 + Math.sin(time * 2 + i) * 6;
    ctx.fillStyle = `rgba(255, 255, 255, ${0.42 - sy / 85})`;
    ctx.beginPath();
    ctx.arc(sx, cy - 8 - sy, 9 + sy * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#163547";
  ctx.font = "bold 11px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("♨️ SICAK KAPLICA", cx, cy + 4);
}

function drawFruitTree(ctx, x, y, ft, time) {
  const def = FRUIT_TREES[ft.id] || FRUIT_TREES.elma_agaci;
  const mature = ft.age >= 3;
  const cx = x + 24;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(cx, y + 40, mature ? 16 : 9, mature ? 6 : 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (!mature) {
    // Fidan aşaması
    ctx.fillStyle = "#6e4220";
    ctx.fillRect(cx - 2, y + 24, 4, 15);
    ctx.fillStyle = "#4ca848";
    ctx.beginPath();
    ctx.arc(cx, y + 20, 8 + ft.age * 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // Olgun meyve ağacı gövdesi & yaprakları
  ctx.fillStyle = "#693e1e";
  ctx.fillRect(cx - 4, y + 22, 8, 18);
  const sway = Math.sin(time * 2 + x * 0.05) * 1;
  ctx.fillStyle = "#266e30";
  ctx.beginPath();
  ctx.arc(cx + sway, y + 16, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#45a349";
  ctx.beginPath();
  ctx.arc(cx - 3 + sway, y + 12, 11, 0, Math.PI * 2);
  ctx.fill();

  if (ft.hasFruit) {
    const bob = Math.sin(time * 4) * 1.2;
    ctx.fillStyle = def.renk;
    [
      [-7, 13],
      [6, 15],
      [0, 6],
    ].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(cx + dx + sway, y + dy + bob, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

function drawGardenLantern(ctx, x, y, isNight) {
  const cx = x + 24;
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(cx, y + 40, 8, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#593518";
  ctx.fillRect(cx - 2.5, y + 14, 5, 26);
  ctx.fillRect(cx - 8, y + 12, 16, 3.5);
  ctx.fillStyle = isNight ? "#ffe875" : "#ffd25c";
  ctx.beginPath();
  ctx.arc(cx, y + 20, 5, 0, Math.PI * 2);
  ctx.fill();

  if (isNight) {
    const g = ctx.createRadialGradient(cx, y + 20, 4, cx, y + 20, 56);
    g.addColorStop(0, "rgba(255, 226, 120, 0.35)");
    g.addColorStop(1, "rgba(255, 226, 120, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, y + 20, 56, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawScarecrow(ctx, x, y) {
  const cx = x + 24;
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(cx, y + 40, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ahşap direk ve kollar
  ctx.fillStyle = "#6e4220";
  ctx.fillRect(cx - 2.5, y + 14, 5, 26);
  ctx.fillRect(cx - 14, y + 21, 28, 4);
  // Gömlek
  ctx.fillStyle = "#c84b31";
  ctx.fillRect(cx - 7, y + 19, 14, 12);
  // Kafa & hasır şapka
  ctx.fillStyle = "#ebd09e";
  ctx.beginPath();
  ctx.arc(cx, y + 13, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d9a73e";
  ctx.beginPath();
  ctx.ellipse(cx, y + 8, 11, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, y + 7, 6, Math.PI, 0);
  ctx.fill();
}

function drawMerchantCart(ctx, time) {
  const x = 18 * TILE_SIZE;
  const y = 10 * TILE_SIZE;
  const w = 2.4 * TILE_SIZE;
  const h = 1.6 * TILE_SIZE;

  // Gölge
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + h - 2, w * 0.48, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ahşap araba gövdesi
  ctx.fillStyle = "#7a4424";
  ctx.beginPath();
  ctx.roundRect(x + 6, y + 26, w - 12, 32, 5);
  ctx.fill();
  ctx.strokeStyle = "#45220e";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mor-altın süslü kumaş tente
  ctx.fillStyle = "#6c3483";
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 28, w * 0.44, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = "#f4d03f";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Tekerlekler
  [x + 24, x + w - 24].forEach((wx) => {
    ctx.fillStyle = "#3d2210";
    ctx.beginPath();
    ctx.arc(wx, y + 60, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c98f55";
    ctx.beginPath();
    ctx.arc(wx, y + 60, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Parlayan tüccar feneri
  const glow = 0.75 + Math.sin(time * 6) * 0.25;
  ctx.fillStyle = `rgba(255, 224, 90, ${glow})`;
  ctx.beginPath();
  ctx.arc(x + w - 10, y + 32, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#3a164d";
  ctx.fillRect(x + 12, y + 34, w - 24, 16);
  ctx.fillStyle = "#ffe680";
  ctx.font = "bold 9.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🐪 GEZGİN TÜCCAR", x + w / 2, y + 45);
}

function drawGreenhouseBuilding(ctx, repaired) {
  const x = 1 * TILE_SIZE;
  const y = 13 * TILE_SIZE;
  const w = 2 * TILE_SIZE;
  const h = 2 * TILE_SIZE;

  ctx.fillStyle = "rgba(0,0,0,0.26)";
  ctx.fillRect(x + 4, y + h - 6, w - 4, 10);

  // Taş temel + cam gövde
  ctx.fillStyle = repaired ? "#9ee0f5" : "#8aa89c";
  ctx.beginPath();
  ctx.roundRect(x + 4, y + 18, w - 8, h - 22, 6);
  ctx.fill();

  // Cam ızgara çizgileri
  ctx.strokeStyle = repaired ? "#f0f7fa" : "#5e6e64";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 4, y + 18, w - 8, h - 22);
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y + 18);
  ctx.lineTo(x + w / 2, y + h - 4);
  ctx.moveTo(x + 4, y + 48);
  ctx.lineTo(x + w - 4, y + 48);
  ctx.stroke();

  // Cam çatı kemeri
  ctx.fillStyle = repaired ? "rgba(180, 240, 255, 0.85)" : "rgba(120, 145, 130, 0.8)";
  ctx.beginPath();
  ctx.moveTo(x + 2, y + 22);
  ctx.quadraticCurveTo(x + w / 2, y - 4, x + w - 2, y + 22);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Onarılmamışsa sarmaşıklar
  if (!repaired) {
    ctx.strokeStyle = "#3a6e2d";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 12, y + 22);
    ctx.lineTo(x + 28, y + 54);
    ctx.moveTo(x + w - 16, y + 28);
    ctx.lineTo(x + w - 34, y + 66);
    ctx.stroke();
  }

  // Tabela
  ctx.fillStyle = repaired ? "#245932" : "#5c3b1e";
  ctx.fillRect(x + 6, y + h - 22, w - 12, 16);
  ctx.fillStyle = "#fff7df";
  ctx.font = "bold 9.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(repaired ? "🌿 SERA (2×)" : "🔒 ESKİ SERA", x + w / 2, y + h - 11);
}

function drawGreenhouseInterior(ctx, state, time, atlas) {
  const rx = 9 * TILE_SIZE;
  const ry = 5 * TILE_SIZE;
  const rw = 12 * TILE_SIZE;
  const rh = 10 * TILE_SIZE;

  ctx.fillStyle = "#121f18";
  ctx.fillRect(0, 0, MAP_COLS * TILE_SIZE, MAP_ROWS * TILE_SIZE);

  // Aydınlık cam sera iç zemini
  ctx.fillStyle = "#d9cfa8";
  ctx.fillRect(rx + TILE_SIZE, ry + TILE_SIZE, rw - 2 * TILE_SIZE, rh - 2 * TILE_SIZE);

  // Cam duvar çerçevesi
  ctx.fillStyle = "#4d7a5e";
  ctx.fillRect(rx, ry, rw, TILE_SIZE);
  ctx.fillRect(rx, ry + rh - TILE_SIZE, rw, TILE_SIZE);
  ctx.fillRect(rx, ry, TILE_SIZE, rh);
  ctx.fillRect(rx + rw - TILE_SIZE, ry, TILE_SIZE, rh);
  ctx.fillStyle = "#9be0f2";
  ctx.fillRect(rx + TILE_SIZE, ry + 8, rw - 2 * TILE_SIZE, TILE_SIZE - 16);

  // 6x6 Sera Tarlası (pre-baked toprak & karıklar)
  const gTiles = state.greenhouseTiles || [];
  for (let r = 7; r <= 12; r++) {
    for (let c = 12; c <= 17; c++) {
      const tile = gTiles[r]?.[c];
      if (!tile) continue;
      const x = c * TILE_SIZE;
      const y = r * TILE_SIZE;
      ctx.drawImage(atlas.soilRaw[(r + c) & 1], x, y);
      if (tile.tilled) {
        ctx.drawImage(tile.watered ? atlas.soilTilledWet : atlas.soilTilledDry, x, y);
      }
      if (tile.sprinkler) drawSprinkler(ctx, x, y, time);
      if (tile.crop) drawCrop(ctx, x, y, tile.crop, time);
    }
  }

  // Çıkış paspası
  const ex = 14 * TILE_SIZE;
  const ey = 14 * TILE_SIZE;
  ctx.fillStyle = "#2d7d46";
  ctx.fillRect(ex + 6, ey + 6, 2 * TILE_SIZE - 12, TILE_SIZE - 12);
  ctx.fillStyle = "#fff6d6";
  ctx.font = "bold 10.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("🚪 ÇİFTLİĞE ÇIK", ex + TILE_SIZE, ey + 28);
}

function drawShippingBin(ctx) {
  const x = 8 * TILE_SIZE;
  const y = 5 * TILE_SIZE;
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.fillRect(x + 7, y + 38, 38, 7);
  ctx.fillStyle = "#8a562a";
  ctx.fillRect(x + 5, y + 10, 38, 32);
  ctx.fillStyle = "#b07640";
  ctx.fillRect(x + 3, y + 6, 42, 10);
  ctx.strokeStyle = "#4f2f14";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 5, y + 10, 38, 32);
  ctx.strokeRect(x + 3, y + 6, 42, 10);
  ctx.fillStyle = "#f4ce42";
  ctx.fillRect(x + 21, y + 19, 6, 6);
}

function drawAnimal(ctx, animal, time) {
  const bob = Math.abs(Math.sin(time * 5 + animal.x * 0.1)) * 2.5;
  const x = animal.x;
  const y = animal.y - bob;

  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.beginPath();
  ctx.ellipse(animal.x, animal.y + 12, animal.type === "inek" ? 17 : 10, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (animal.type === "tavuk") {
    ctx.fillStyle = "#fffaf0";
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(90,70,50,0.25)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "#e03e36";
    ctx.beginPath();
    ctx.arc(x + 2, y - 10, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f2a922";
    ctx.fillRect(x + 8, y - 3, 5, 4);
    ctx.fillStyle = "#222";
    ctx.fillRect(x + 4, y - 4, 2, 2);
  } else if (animal.type === "ordek") {
    // Yeşil başlı sevimli Göl Ördeği
    ctx.fillStyle = "#e8e3d8";
    ctx.beginPath();
    ctx.ellipse(x, y + 1, 12, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1f7a4c";
    ctx.beginPath();
    ctx.arc(x + 8, y - 5, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f2a922";
    ctx.fillRect(x + 12, y - 6, 6, 3.5);
    ctx.fillStyle = "#111";
    ctx.fillRect(x + 9, y - 7, 2, 2);
  } else if (animal.type === "koyun") {
    // Yumuşak yün bulutu koyun
    ctx.fillStyle = "#f7f3eb";
    ctx.beginPath();
    ctx.arc(x - 6, y, 9, 0, Math.PI * 2);
    ctx.arc(x + 4, y, 9, 0, Math.PI * 2);
    ctx.arc(x - 1, y - 5, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(90,80,70,0.22)";
    ctx.lineWidth = 1;
    ctx.stroke();
    // Sevimli koyu kafa & kulaklar
    ctx.fillStyle = "#3a322d";
    ctx.beginPath();
    ctx.arc(x + 12, y - 2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillRect(x + 13, y - 4, 2, 2);
  } else if (animal.type === "keci") {
    // Boynuzlu Dağ Keçisi
    ctx.fillStyle = "#c9b8a3";
    ctx.beginPath();
    ctx.roundRect(x - 13, y - 7, 26, 16, 6);
    ctx.fill();
    ctx.fillStyle = "#b5a088";
    ctx.beginPath();
    ctx.arc(x + 12, y - 5, 6.5, 0, Math.PI * 2);
    ctx.fill();
    // Boynuzlar & keçi sakalı
    ctx.strokeStyle = "#5c4a38";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 10, y - 10);
    ctx.lineTo(x + 6, y - 16);
    ctx.moveTo(x + 14, y - 10);
    ctx.lineTo(x + 12, y - 16);
    ctx.stroke();
    ctx.fillStyle = "#222";
    ctx.fillRect(x + 14, y - 7, 2, 2);
  } else {
    ctx.fillStyle = "#faf6f0";
    ctx.beginPath();
    ctx.roundRect(x - 16, y - 10, 32, 20, 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(60,45,35,0.25)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = "#3b2f2f";
    ctx.beginPath();
    ctx.arc(x - 6, y - 2, 6, 0, Math.PI * 2);
    ctx.arc(x + 7, y + 3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f2b8c6";
    ctx.fillRect(x + 11, y - 3, 7, 8);
    ctx.fillStyle = "#222";
    ctx.fillRect(x + 10, y - 6, 2, 2);
  }

  if (animal.hasProduct) {
    const floatY = Math.sin(time * 4) * 3;
    ctx.font = "15px sans-serif";
    ctx.textAlign = "center";
    const prodIcon =
      animal.type === "tavuk"
        ? "🥚"
        : animal.type === "ordek"
          ? "🪶"
          : animal.type === "koyun"
            ? "🧶"
            : "🥛";
    ctx.fillText(prodIcon, x, y - 18 + floatY);
  }
}

function drawNpc(ctx, npc, time, playerNear) {
  const def = NPC_DEFS.find((d) => d.id === npc.id);
  if (!def) return;

  const moving = Math.hypot(npc.vx || 0, npc.vy || 0) > 2;
  const bob = moving ? Math.abs(Math.sin(time * 9 + npc.x * 0.05)) * 2 : 0;
  const x = npc.x;
  const y = npc.y - bob;

  // Zemin gölgesi
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.beginPath();
  ctx.ellipse(npc.x, npc.y + 15, 12, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ayaklar
  ctx.fillStyle = "#3b2c20";
  ctx.fillRect(x - 6, y + 7, 4.5, 8);
  ctx.fillRect(x + 1.5, y + 7, 4.5, 8);

  // Kıyafet & önlük
  ctx.fillStyle = def.kiyafetRenk;
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 6, 20, 15, 5);
  ctx.fill();
  ctx.fillStyle = def.onlukRenk;
  ctx.fillRect(x - 6, y - 2, 12, 10);

  // Yüz
  ctx.fillStyle = "#f7cfa4";
  ctx.beginPath();
  ctx.arc(x, y - 13, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // Gözler
  ctx.fillStyle = "#222";
  ctx.fillRect(x - 3.5, y - 13, 2, 2.2);
  ctx.fillRect(x + 1.5, y - 13, 2, 2.2);

  // Saç
  ctx.fillStyle = def.sacRenk;
  ctx.beginPath();
  ctx.arc(x, y - 16, 8.5, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 8.5, y - 17, 17, 3);

  // İsim etiketi
  ctx.fillStyle = "rgba(28, 20, 14, 0.72)";
  ctx.beginPath();
  ctx.roundRect(x - 36, y + 18, 72, 16, 8);
  ctx.fill();
  ctx.fillStyle = "#fff7df";
  ctx.font = "bold 10px 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(def.ad, x, y + 29);

  // Aktif komşu isteği varsa zıplayan altın ünlem balonu
  const hasActiveRequest = Boolean(npc.request && !npc.request.completed);
  if (hasActiveRequest) {
    const bounce = Math.sin(time * 5.5) * 3.5;
    ctx.fillStyle = "#ffd94a";
    ctx.strokeStyle = "#6b3e1f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y - 34 + bounce, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#5c2409";
    ctx.font = "900 14px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("!", x, y - 29 + bounce);
  } else if (playerNear) {
    ctx.fillStyle = "rgba(24, 18, 14, 0.84)";
    ctx.beginPath();
    ctx.roundRect(x - 42, y - 42, 84, 21, 10);
    ctx.fill();
    ctx.fillStyle = "#fff6d6";
    ctx.font = "bold 11px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("[E] Konuş", x, y - 28);
  }
}

function drawPlayer(ctx, player, time, shirtColor = "#d9534f", ridingHorse = false) {
  const walking = player.step > 0;
  const bob = walking ? Math.abs(Math.sin(time * (ridingHorse ? 16 : 12))) * (ridingHorse ? 3.5 : 2.5) : 0;
  const x = player.x;
  const y = player.y - bob - (ridingHorse ? 9 : 0);

  if (ridingHorse) {
    // At zemin gölgesi
    ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 16, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // At bacakları (dörtnala animasyon)
    const gallop = walking ? Math.sin(time * 16) * 5 : 0;
    ctx.fillStyle = "#5c3417";
    ctx.fillRect(x - 14, player.y + 4 + gallop, 4, 11);
    ctx.fillRect(x - 6, player.y + 4 - gallop, 4, 11);
    ctx.fillRect(x + 6, player.y + 4 - gallop, 4, 11);
    ctx.fillRect(x + 12, player.y + 4 + gallop, 4, 11);

    // At gövdesi, kuyruk ve yele
    const faceLeft = player.dir === "left";
    const headX = faceLeft ? x - 18 : x + 18;
    const tailX = faceLeft ? x + 18 : x - 18;
    ctx.fillStyle = "#3a1e0b";
    ctx.beginPath();
    ctx.ellipse(tailX, player.y - 1 - bob * 0.5, 4, 8, faceLeft ? -0.3 : 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#8c5227";
    ctx.beginPath();
    ctx.roundRect(x - 17, player.y - 8 - bob * 0.6, 34, 15, 7);
    ctx.fill();
    // Eyer
    ctx.fillStyle = "#c43b31";
    ctx.fillRect(x - 8, player.y - 9 - bob * 0.6, 16, 6);
    // At başı & kulak
    ctx.fillStyle = "#8c5227";
    ctx.beginPath();
    ctx.ellipse(headX, player.y - 13 - bob * 0.6, 7.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#3a1e0b";
    ctx.fillRect(headX - 2, player.y - 19 - bob * 0.6, 4, 4);
  } else {
    ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
    ctx.beginPath();
    ctx.ellipse(player.x, player.y + 15, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    const legOffset = walking ? Math.sin(time * 12) * 3 : 0;
    ctx.fillStyle = "#34495e";
    ctx.fillRect(x - 7, y + 6 + legOffset, 5, 9);
    ctx.fillRect(x + 2, y + 6 - legOffset, 5, 9);
  }

  ctx.fillStyle = "#2e6da4";
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 6, 20, 15, 5);
  ctx.fill();
  ctx.fillStyle = shirtColor;
  ctx.fillRect(x - 8, y - 6, 16, 6);

  ctx.fillStyle = "#f7cfa4";
  ctx.beginPath();
  ctx.arc(x, y - 13, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#222";
  if (player.dir === "down") {
    ctx.fillRect(x - 4, y - 13, 2, 2.5);
    ctx.fillRect(x + 2, y - 13, 2, 2.5);
  } else if (player.dir === "left") {
    ctx.fillRect(x - 6, y - 13, 2, 2.5);
  } else if (player.dir === "right") {
    ctx.fillRect(x + 4, y - 13, 2, 2.5);
  }

  ctx.fillStyle = "#e8be5a";
  ctx.beginPath();
  ctx.ellipse(x, y - 20, 14, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d6a43e";
  ctx.beginPath();
  ctx.arc(x, y - 22, 8, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = "#a63a2e";
  ctx.fillRect(x - 8, y - 22, 16, 2.5);
}

export function renderWorld(ctx, canvasWidth, canvasHeight, state, targetTile, particles, time) {
  const season = SEASONS[state.seasonIndex] || SEASONS[0];
  const zoneId = state.currentZone || "farm";
  const activeTiles =
    zoneId === "forest"
      ? state.forestTiles || state.tiles
      : zoneId === "beach"
        ? state.beachTiles || state.tiles
        : zoneId === "mountain"
          ? state.mountainTiles || state.tiles
          : zoneId === "house"
            ? state.houseTiles || state.tiles
            : zoneId === "greenhouse"
              ? state.greenhouseTiles || state.tiles
              : state.tiles;
  const atlas = getTextureAtlas();
  const grassTextures =
    zoneId === "mountain"
      ? atlas.grass.kis
      : atlas.grass[season.id] || atlas.grass.ilkbahar;
  const unlockedSet = new Set(state.unlockedParcels || ["p_start"]);
  const worldW = MAP_COLS * TILE_SIZE;
  const worldH = MAP_ROWS * TILE_SIZE;

  const camX = Math.max(0, Math.min(worldW - canvasWidth, state.player.x - canvasWidth / 2));
  const camY = Math.max(0, Math.min(worldH - canvasHeight, state.player.y - canvasHeight / 2));

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.save();
  ctx.translate(-Math.round(camX), -Math.round(camY));

  const startCol = Math.max(0, Math.floor(camX / TILE_SIZE) - 1);
  const endCol = Math.min(MAP_COLS - 1, Math.ceil((camX + canvasWidth) / TILE_SIZE) + 1);
  const startRow = Math.max(0, Math.floor(camY / TILE_SIZE) - 1);
  const endRow = Math.min(MAP_ROWS - 1, Math.ceil((camY + canvasHeight) / TILE_SIZE) + 1);

  const isWaterLike = (rr, cc) => {
    const t = activeTiles[rr]?.[cc]?.type;
    return t === "water" || t === "pier";
  };

  // 1. Zemin (Ev içi, Sera içi veya dış vadi dokuları)
  if (zoneId === "house") {
    drawHouseInterior(ctx, state, time);
  } else if (zoneId === "greenhouse") {
    drawGreenhouseInterior(ctx, state, time, atlas);
  } else {
  for (let r = startRow; r <= endRow; r++) {
    for (let c = startCol; c <= endCol; c++) {
      const tile = activeTiles[r][c];
      const x = c * TILE_SIZE;
      const y = r * TILE_SIZE;
      const vIdx = (r * 7 + c * 13) & 3;
      const v2 = (r + c) & 1;

      if (tile.type === "sand" || (zoneId === "beach" && tile.type !== "water")) {
        ctx.drawImage(atlas.sand[v2], x, y);
      } else {
        ctx.drawImage(grassTextures[vIdx], x, y);
      }

      if (tile.type === "path" || tile.type.startsWith("gate_")) {
        ctx.drawImage(atlas.path[v2], x, y);
      } else if (tile.type === "soil") {
        const parcel = getParcelAt(r, c);
        const isUnlocked = !parcel || unlockedSet.has(parcel.id);

        if (!isUnlocked) {
          ctx.drawImage(atlas.soilWild[v2], x, y);
        } else {
          ctx.drawImage(atlas.soilRaw[v2], x, y);
          if (tile.tilled) {
            ctx.drawImage(tile.watered ? atlas.soilTilledWet : atlas.soilTilledDry, x, y);
            if (tile.fertilized) {
              ctx.fillStyle = "rgba(170, 245, 130, 0.72)";
              ctx.fillRect(x + 11, y + 12, 3, 3);
              ctx.fillRect(x + 31, y + 18, 3, 3);
              ctx.fillRect(x + 18, y + 32, 3, 3);
            }
          }
          if (tile.sprinkler) {
            drawSprinkler(ctx, x, y, time);
          }
          if (tile.beehive) {
            drawBeehive(ctx, x, y, tile.hasHoney, time);
          }
          if (tile.fruitTree) {
            drawFruitTree(ctx, x, y, tile.fruitTree, time);
          }
          if (tile.lantern) {
            drawGardenLantern(ctx, x, y, state.minutes >= 1080);
          }
          if (tile.scarecrow) {
            drawScarecrow(ctx, x, y);
          }
          if (tile.crop) {
            drawCrop(ctx, x, y, tile.crop, time);
          }
        }
      } else if (tile.type === "pasture") {
        ctx.drawImage(atlas.pasture[v2], x, y);
      } else if (tile.type === "fence") {
        drawFenceTile(ctx, state.tiles, r, c, x, y);
      } else if (tile.type === "pier") {
        // Gölet üstüne uzanan gölgeli ahşap balıkçı iskelesi
        ctx.fillStyle = "#2274b0";
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        ctx.fillStyle = "rgba(8, 30, 52, 0.35)";
        ctx.fillRect(x, y + 36, TILE_SIZE, 8);
        // Kazıklar
        ctx.fillStyle = "#4d2c15";
        ctx.fillRect(x + 4, y + 34, 6, 12);
        ctx.fillRect(x + TILE_SIZE - 10, y + 34, 6, 12);
        // Ahşap döşeme tahtaları
        const plankGrad = ctx.createLinearGradient(x, y + 8, x, y + 38);
        plankGrad.addColorStop(0, "#ba8048");
        plankGrad.addColorStop(1, "#8f5c2e");
        ctx.fillStyle = plankGrad;
        ctx.fillRect(x, y + 8, TILE_SIZE, 30);
        ctx.strokeStyle = "#5c3618";
        ctx.lineWidth = 1.5;
        for (let px = x + 8; px < x + TILE_SIZE; px += 8) {
          ctx.beginPath();
          ctx.moveTo(px, y + 8);
          ctx.lineTo(px, y + 38);
          ctx.stroke();
        }
        ctx.strokeRect(x, y + 8, TILE_SIZE, 30);
        if (c === 22) {
          ctx.fillStyle = "#5c3618";
          ctx.fillRect(x + 36, y + 2, 4, 14);
          ctx.fillStyle = "#ffe066";
          ctx.beginPath();
          ctx.arc(x + 38, y + 4, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (tile.type === "water") {
        // Gerçekçi derinlikli gölet suyu + otomatik kum/çakıl kıyı şeridi
        const wGrad = ctx.createLinearGradient(x, y, x, y + TILE_SIZE);
        wGrad.addColorStop(0, "#2c89c9");
        wGrad.addColorStop(1, "#1e6fa8");
        ctx.fillStyle = wGrad;
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // Otomatik doğal kıyı şeridi (su olmayan kenarlara kum/köpük)
        const shoreSand = "#cfb88e";
        const shoreFoam = "rgba(225, 245, 255, 0.42)";
        if (!isWaterLike(r - 1, c)) {
          ctx.fillStyle = shoreSand;
          ctx.fillRect(x, y, TILE_SIZE, 5);
          ctx.fillStyle = shoreFoam;
          ctx.fillRect(x, y + 5, TILE_SIZE, 2.5);
        }
        if (!isWaterLike(r + 1, c)) {
          ctx.fillStyle = shoreSand;
          ctx.fillRect(x, y + TILE_SIZE - 5, TILE_SIZE, 5);
          ctx.fillStyle = shoreFoam;
          ctx.fillRect(x, y + TILE_SIZE - 7.5, TILE_SIZE, 2.5);
        }
        if (!isWaterLike(r, c - 1)) {
          ctx.fillStyle = shoreSand;
          ctx.fillRect(x, y, 5, TILE_SIZE);
          ctx.fillStyle = shoreFoam;
          ctx.fillRect(x + 5, y, 2.5, TILE_SIZE);
        }
        if (!isWaterLike(r, c + 1)) {
          ctx.fillStyle = shoreSand;
          ctx.fillRect(x + TILE_SIZE - 5, y, 5, TILE_SIZE);
          ctx.fillStyle = shoreFoam;
          ctx.fillRect(x + TILE_SIZE - 7.5, y, 2.5, TILE_SIZE);
        }

        // Hareketli güneş parıltısı (specular shimmer)
        const wave = Math.sin(time * 2.2 + c * 1.1 + r * 0.9) * 4.5;
        ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
        ctx.fillRect(x + 10 + wave, y + 15, 13, 2);
        ctx.fillStyle = "rgba(180, 232, 255, 0.25)";
        ctx.fillRect(x + 18 - wave, y + 32, 11, 2);

        // Su altında yüzen sakin koi balığı gölgesi (belirli karelerde)
        if (r === 15 && c === 24) {
          const fx = x + 24 + Math.cos(time * 0.9) * 14;
          const fy = y + 24 + Math.sin(time * 1.3) * 8;
          ctx.fillStyle = "rgba(255, 145, 70, 0.45)";
          ctx.beginPath();
          ctx.ellipse(fx, fy, 6, 2.6, Math.atan2(Math.cos(time * 1.3), -Math.sin(time * 0.9)), 0, Math.PI * 2);
          ctx.fill();
        }

        // Nilüfer yaprağı + pembe çiçeği
        if ((r === 14 && c === 23) || (r === 16 && c === 25)) {
          ctx.fillStyle = "rgba(10, 42, 68, 0.28)";
          ctx.beginPath();
          ctx.arc(x + 25, y + 26, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#348a40";
          ctx.beginPath();
          ctx.arc(x + 24, y + 24, 9, 0.3, Math.PI * 2 - 0.3);
          ctx.lineTo(x + 24, y + 24);
          ctx.fill();
          ctx.fillStyle = "#ff9ebb";
          ctx.beginPath();
          ctx.arc(x + 24, y + 21, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffe066";
          ctx.beginPath();
          ctx.arc(x + 24, y + 21, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (tile.treasure) {
        // Parlayan gizli hazine kazı noktası (3 kıpırdayan altın işaret + yıldız)
        const wig = Math.sin(time * 7 + r + c) * 2;
        ctx.strokeStyle = "#8c5628";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x + 17, y + 32);
        ctx.quadraticCurveTo(x + 15 + wig, y + 23, x + 18, y + 17);
        ctx.moveTo(x + 24, y + 34);
        ctx.quadraticCurveTo(x + 26 - wig, y + 24, x + 23, y + 16);
        ctx.moveTo(x + 31, y + 32);
        ctx.quadraticCurveTo(x + 33 + wig, y + 24, x + 30, y + 18);
        ctx.stroke();
        const gl = (Math.sin(time * 5 + r * 3) + 1) * 0.5;
        ctx.fillStyle = `rgba(255, 232, 102, ${0.45 + gl * 0.55})`;
        ctx.fillRect(x + 23, y + 10, 2, 8);
        ctx.fillRect(x + 20, y + 13, 8, 2);
      } else if (tile.forage) {
        drawForageItem(ctx, x, y, tile.forage, time);
      } else if (tile.decor) {
        ctx.fillStyle = "#2f732c";
        ctx.fillRect(x + 17, y + 24, 2, 6);
        ctx.fillRect(x + 29, y + 32, 2, 5);
        ctx.fillStyle = tile.decor === "flower_yellow" ? "#ffe066" : "#ff99b8";
        ctx.beginPath();
        ctx.arc(x + 18, y + 22, 4, 0, Math.PI * 2);
        ctx.arc(x + 30, y + 30, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  }

  // 1b. Parsel sınırları ve kilitli arazi tabelaları (sadece Bereket Vadisi'nde)
  if (zoneId === "farm") {
    for (const parcel of LAND_PARCELS) {
      const px = parcel.minCol * TILE_SIZE;
      const py = parcel.minRow * TILE_SIZE;
      const pw = (parcel.maxCol - parcel.minCol + 1) * TILE_SIZE;
      const ph = (parcel.maxRow - parcel.minRow + 1) * TILE_SIZE;
      const isUnlocked = unlockedSet.has(parcel.id);

      if (!isUnlocked) {
        ctx.save();
        ctx.strokeStyle = "rgba(92, 54, 24, 0.7)";
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.strokeRect(px + 2, py + 2, pw - 4, ph - 4);
        ctx.restore();

        const cx = px + pw / 2;
        const cy = py + ph / 2;
        ctx.fillStyle = "#6e4222";
        ctx.fillRect(cx - 3, cy + 10, 6, 16);
        ctx.fillStyle = "rgba(247, 230, 196, 0.94)";
        ctx.beginPath();
        ctx.roundRect(cx - 66, cy - 18, 132, 34, 8);
        ctx.fill();
        ctx.strokeStyle = "#6b3e1f";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "#362214";
        ctx.font = "bold 11px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`🔒 ${parcel.ad}`, cx, cy - 3);
        ctx.fillStyle = "#8a5209";
        ctx.font = "bold 11.5px 'Segoe UI', sans-serif";
        ctx.fillText(`${parcel.fiyat} 🪙  [E] Satın Al`, cx, cy + 11);
      } else {
        ctx.fillStyle = "#7a4b26";
        ctx.fillRect(px - 2, py - 2, 6, 6);
        ctx.fillRect(px + pw - 4, py - 2, 6, 6);
        ctx.fillRect(px - 2, py + ph - 4, 6, 6);
        ctx.fillRect(px + pw - 4, py + ph - 4, 6, 6);
      }
    }
  }

  // 2. Bölge Yapıları & Vadi Geçiş Kapıları
  const isNight = state.minutes >= 1140;
  if (zoneId === "farm") {
    drawFarmhouse(ctx, time, isNight);
    drawWindmill(ctx, time, isNight);
    drawShop(ctx);
    drawMineEntrance(ctx, time, isNight);
    drawShippingBin(ctx);
    drawGreenhouseBuilding(ctx, Boolean(state.greenhouseRepaired));
    // Oyun sonu büyük ödülü: Bereket Vadisi Altın Anıtı (col 9, row 4)
    if (state.upgrades?.altin_anit) {
      const ax = 9 * TILE_SIZE + 24;
      const ay = 4 * TILE_SIZE + 24;
      const glow = ctx.createRadialGradient(ax, ay - 6, 4, ax, ay - 6, 44);
      glow.addColorStop(0, "rgba(255, 224, 90, 0.42)");
      glow.addColorStop(1, "rgba(255, 224, 90, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(ax, ay - 6, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#b8861d";
      ctx.fillRect(ax - 14, ay + 6, 28, 10);
      ctx.fillStyle = "#f4ce42";
      ctx.beginPath();
      ctx.moveTo(ax - 10, ay + 6);
      ctx.lineTo(ax, ay - 24);
      ctx.lineTo(ax + 10, ay + 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#8a5a08";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      const spark = Math.sin(time * 6) * 2;
      ctx.fillStyle = "#fff8c4";
      ctx.beginPath();
      ctx.arc(ax, ay - 26 + spark, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (isMerchantDay(state.day)) {
      drawMerchantCart(ctx, time);
    }
    drawValleyGate(ctx, 0, 9 * TILE_SIZE, TILE_SIZE, 2 * TILE_SIZE, "🌲 ZÜMRÜT ORMANI", time);
    drawValleyGate(ctx, 13 * TILE_SIZE, 19 * TILE_SIZE, 2 * TILE_SIZE, TILE_SIZE, "🏖️ KUMSAL VADİSİ", time);
    drawValleyGate(ctx, 11 * TILE_SIZE, 0, 2 * TILE_SIZE, TILE_SIZE, "⛰️ KARLI ZİRVE", time);
  } else if (zoneId === "forest") {
    drawWishingFountain(ctx, time, Boolean(state.wishedToday));
    drawValleyMarket(
      ctx,
      20 * TILE_SIZE,
      4 * TILE_SIZE,
      "ORMAN PAZARI",
      "#2d7d46",
      "#f2ead5",
      ["#754723", "#d93b32", "#8cf062"]
    );
    drawCampfire(ctx, time);
    drawValleyGate(ctx, 29 * TILE_SIZE, 9 * TILE_SIZE, TILE_SIZE, 2 * TILE_SIZE, "🏡 BEREKET VADİSİ", time);
  } else if (zoneId === "beach") {
    drawValleyMarket(
      ctx,
      19 * TILE_SIZE,
      4 * TILE_SIZE,
      "KUMSAL PAZARI",
      "#2474b5",
      "#f5f8fc",
      ["#fffdf7", "#f28530", "#e6495c"]
    );
    drawLighthouse(ctx, time, isNight);
    drawValleyGate(ctx, 13 * TILE_SIZE, 0, 2 * TILE_SIZE, TILE_SIZE, "🏡 BEREKET VADİSİ", time);
  } else if (zoneId === "mountain") {
    drawHotSpring(ctx, time);
    drawValleyMarket(
      ctx,
      5 * TILE_SIZE,
      4 * TILE_SIZE,
      "ZİRVE PAZARI",
      "#5b7fa6",
      "#f2f7fc",
      ["#8ce0ff", "#2b7de9", "#ffe066"]
    );
    // Zirve Kristal Madeni
    ctx.save();
    ctx.translate(1 * TILE_SIZE, 2 * TILE_SIZE);
    drawMineEntrance(ctx, time, isNight);
    ctx.restore();
    drawValleyGate(ctx, 11 * TILE_SIZE, 19 * TILE_SIZE, 2 * TILE_SIZE, TILE_SIZE, "🏡 BEREKET VADİSİ", time);
  }

  // 3. Ağaçlar (Çiftlik: Meşe/Bahar, Orman: Çam, Kumsal: Palmiye — pre-baked 64x64 sprite'lar)
  for (let r = startRow; r <= endRow; r++) {
    for (let c = startCol; c <= endCol; c++) {
      if (activeTiles[r][c].type === "tree") {
        drawTree(ctx, c * TILE_SIZE, r * TILE_SIZE, time, season.id, r, c, atlas, zoneId);
      }
    }
  }

  // 4. Hedef kare çerçevesi
  if (targetTile && targetTile.r >= 0 && targetTile.r < MAP_ROWS && targetTile.c >= 0 && targetTile.c < MAP_COLS) {
    ctx.strokeStyle = "rgba(255, 248, 175, 0.92)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(
      targetTile.c * TILE_SIZE + 2,
      targetTile.r * TILE_SIZE + 2,
      TILE_SIZE - 4,
      TILE_SIZE - 4
    );
  }

  // 5. Hayvanlar (Bereket Vadisi'nde)
  if (zoneId === "farm") {
    for (const animal of state.animals) {
      drawAnimal(ctx, animal, time);
    }
    // Mini Çiftlik Yardımcısı Robotu (alındıysa tarla kenarında süzülür)
    if (state.upgrades?.yardimci) {
      const rx = 3.5 * TILE_SIZE + Math.cos(time * 0.9) * 14;
      const ry = 8.4 * TILE_SIZE + Math.sin(time * 2.2) * 4;
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.beginPath();
      ctx.ellipse(rx, ry + 14, 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#4d9de0";
      ctx.beginPath();
      ctx.roundRect(rx - 10, ry - 8, 20, 16, 5);
      ctx.fill();
      ctx.fillStyle = "#ffe066";
      ctx.fillRect(rx - 6, ry - 4, 4, 4);
      ctx.fillRect(rx + 2, ry - 4, 4, 4);
      ctx.strokeStyle = "#2b4d6e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rx, ry - 8);
      ctx.lineTo(rx, ry - 14);
      ctx.stroke();
      ctx.fillStyle = "#5ec25a";
      ctx.beginPath();
      ctx.arc(rx, ry - 15, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 5b. Aktif vadideki köylüler & komşular (veya evin içinde Çiftlik Ortağı!)
  if (zoneId === "house" && state.partnerId) {
    const partnerNpc = (state.npcs || []).find((n) => n.id === state.partnerId);
    if (partnerNpc) {
      drawNpc(
        ctx,
        { ...partnerNpc, x: 15.2 * TILE_SIZE, y: 10.2 * TILE_SIZE, vx: 0, vy: 0, request: null },
        time,
        false
      );
    }
  }
  for (const npc of state.npcs || []) {
    const def = NPC_DEFS.find((d) => d.id === npc.id);
    if (!def || (def.zone || "farm") !== zoneId) continue;
    const near = Math.hypot(npc.x - state.player.x, npc.y - state.player.y) < TILE_SIZE * 1.9;
    drawNpc(ctx, npc, time, near);
  }

  // 5c. Çiftlik köpeği Karabaş (tüm vadilerde seninle gelir!)
  if (state.pet) {
    const nearDog = Math.hypot(state.pet.x - state.player.x, state.pet.y - state.player.y) < TILE_SIZE * 1.8;
    drawDog(ctx, state.pet, time, nearDog);
  }

  // 6. Oyuncu
  drawPlayer(ctx, state.player, time, state.shirtColor || "#d9534f", Boolean(state.ridingHorse && zoneId !== "house"));

  // 7. Etkileşim ipuçları
  const pCol = Math.floor(state.player.x / TILE_SIZE);
  const pRow = Math.floor(state.player.y / TILE_SIZE);
  const drawHint = (cx, cy, label) => {
    ctx.fillStyle = "rgba(24, 18, 14, 0.84)";
    ctx.beginPath();
    ctx.roundRect(cx - 66, cy - 14, 132, 24, 12);
    ctx.fill();
    ctx.fillStyle = "#fff6d6";
    ctx.font = "bold 11px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, cx, cy + 2);
  };

  if (zoneId === "farm") {
    if (Math.hypot(pCol - 5, pRow - 5.5) < 2) {
      drawHint(5.5 * TILE_SIZE, 5.1 * TILE_SIZE, "[E] Eve Gir 🏠");
    }
    if (Math.hypot(pCol - 10.5, pRow - 4) < 2) {
      drawHint(11 * TILE_SIZE, 3.8 * TILE_SIZE, "[E] Değirmen Atölyesi");
    }
    if (Math.hypot(pCol - 14.5, pRow - 4) < 2.2) {
      drawHint(15 * TILE_SIZE, 3.8 * TILE_SIZE, "[E] Pazar & Dükkan");
    }
    if (Math.hypot(pCol - 18.5, pRow - 4) < 2.1) {
      drawHint(19 * TILE_SIZE, 3.8 * TILE_SIZE, "[E] Vadi Madeni ⛏️");
    }
    if (Math.hypot(pCol - 8, pRow - 5.5) < 1.8) {
      drawHint(8.5 * TILE_SIZE, 4.9 * TILE_SIZE, "[E] Sandığa At");
    }
    if (Math.hypot(pCol - 21.5, pRow - 15) < 2.1) {
      drawHint(22 * TILE_SIZE, 14.4 * TILE_SIZE, "[E] Balık Tut 🎣");
    }
    if (isMerchantDay(state.day) && Math.hypot(pCol - 19, pRow - 10.8) < 2.4) {
      drawHint(19.2 * TILE_SIZE, 9.7 * TILE_SIZE, "[E] Gezgin Tüccar 🐪");
    }
    if (Math.hypot(pCol - 2.2, pRow - 14.2) < 2.2) {
      drawHint(
        2 * TILE_SIZE,
        12.7 * TILE_SIZE,
        state.greenhouseRepaired ? "[E] Seraya Gir 🌿" : "[E] Onar (600🪙+5🪨)"
      );
    }
  } else if (zoneId === "forest") {
    if (Math.hypot(pCol - 7.5, pRow - 6.5) < 2.3) {
      drawHint(8 * TILE_SIZE, 5.1 * TILE_SIZE, "[E] Dilek Tut ⛲");
    }
    if (Math.hypot(pCol - 21, pRow - 6) < 2.3) {
      drawHint(21.5 * TILE_SIZE, 5.8 * TILE_SIZE, "[E] Orman Pazarı 🏕️");
    }
    if (Math.hypot(pCol - 10, pRow - 11) < 2.1) {
      drawHint(10.5 * TILE_SIZE, 10.6 * TILE_SIZE, "[E] Ateşte Dinlen 🔥");
    }
  } else if (zoneId === "beach") {
    if (Math.hypot(pCol - 20, pRow - 6) < 2.3) {
      drawHint(20.5 * TILE_SIZE, 5.8 * TILE_SIZE, "[E] Kumsal Pazarı ⛵");
    }
    if (pCol >= 12 && pCol <= 15 && pRow >= 11 && pRow <= 16) {
      drawHint(14 * TILE_SIZE, 13.5 * TILE_SIZE, "[E] Okyanusta Balık Tut 🎣");
    }
  } else if (zoneId === "mountain") {
    if (Math.hypot(pCol - 11.5, pRow - 8.5) < 3.2) {
      drawHint(12 * TILE_SIZE, 6.8 * TILE_SIZE, "[E] Kaplıcada Yenilen ♨️");
    }
    if (Math.hypot(pCol - 6, pRow - 6) < 2.3) {
      drawHint(6.5 * TILE_SIZE, 5.8 * TILE_SIZE, "[E] Zirve Pazarı 🏔️");
    }
    if (Math.hypot(pCol - 19.5, pRow - 6) < 2.2) {
      drawHint(20 * TILE_SIZE, 5.8 * TILE_SIZE, "[E] Kristal Maden ⛏️");
    }
  } else if (zoneId === "house") {
    if (Math.hypot(pCol - 11, pRow - 7.5) < 2.2) {
      drawHint(11 * TILE_SIZE, 6.2 * TILE_SIZE, "[E] Yatakta Uyu 🌙");
    }
    if (Math.hypot(pCol - 18, pRow - 7) < 2.2) {
      drawHint(18.5 * TILE_SIZE, 6.2 * TILE_SIZE, "[E] Ev Mutfağı 🍳");
    }
    if (Math.hypot(pCol - 13, pRow - 7) < 1.9) {
      drawHint(13.5 * TILE_SIZE, 5.9 * TILE_SIZE, "[E] Vadi TV 📺");
    }
  }

  // 7b. Güneşli günde süzülen kelebekler (hafif 6 adet)
  if (state.weather === "gunesli" && !isNight) {
    for (let i = 0; i < 6; i++) {
      const bx = ((i * 211 + time * (16 + i * 3)) % (worldW - 140)) + 70;
      const by = ((i * 157) % (worldH - 160)) + 80 + Math.sin(time * 4 + i * 2) * 14;
      const wing = Math.abs(Math.sin(time * 14 + i)) * 4 + 1;
      ctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#ff9ebb";
      ctx.beginPath();
      ctx.ellipse(bx - 2, by, wing, 2.5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(bx + 2, by, wing, 2.5, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 7c. Yumuşak süzülen bulut gölgeleri (hafif 3 adet)
  if (state.weather !== "yagmurlu" && !isNight) {
    ctx.fillStyle = "rgba(18, 32, 22, 0.065)";
    for (let i = 0; i < 3; i++) {
      const cx = ((i * 520 + time * 14) % (worldW + 320)) - 160;
      const cy = 220 + i * 260;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 130, 52, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 7d. Mevsimsel uçuşan yapraklar / kar taneleri
  if (season.id === "sonbahar" || season.id === "kis" || season.id === "ilkbahar") {
    const count = season.id === "kis" ? 28 : 14;
    for (let i = 0; i < count; i++) {
      const sx = ((i * 137 + time * (season.id === "kis" ? 22 : 34)) % canvasWidth) + camX;
      const sy = ((i * 89 + time * (season.id === "kis" ? 42 : 28)) % canvasHeight) + camY;
      ctx.fillStyle =
        season.id === "kis"
          ? "rgba(255, 255, 255, 0.78)"
          : season.id === "sonbahar"
            ? i % 2 === 0
              ? "rgba(224, 118, 42, 0.75)"
              : "rgba(242, 180, 54, 0.75)"
            : "rgba(255, 192, 212, 0.7)";
      ctx.beginPath();
      ctx.arc(sx, sy, season.id === "kis" ? 2.4 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 7e. Akşam fener ışık havuzları (ev kapısı, değirmen, pazar, maden, iskele)
  if (state.minutes >= 1080) {
    const glowPoints = [
      [5.5 * TILE_SIZE, 5.5 * TILE_SIZE],
      [11 * TILE_SIZE, 3.8 * TILE_SIZE],
      [15 * TILE_SIZE, 3.8 * TILE_SIZE],
      [18.6 * TILE_SIZE, 3.2 * TILE_SIZE],
      [22.8 * TILE_SIZE, 15.1 * TILE_SIZE],
    ];
    for (const [gx, gy] of glowPoints) {
      const grad = ctx.createRadialGradient(gx, gy, 6, gx, gy, 76);
      grad.addColorStop(0, "rgba(255, 226, 128, 0.36)");
      grad.addColorStop(1, "rgba(255, 226, 128, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, 76, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 7f. Bereket Festivali gününde hafif şenlik konfetisi (12 adet)
  if (isFestivalDay(state.day)) {
    const colors = ["#ff5c8a", "#ffd93b", "#5ec25a", "#4db8ff", "#c77dff"];
    for (let i = 0; i < 12; i++) {
      const fx = ((i * 179 + time * 26) % canvasWidth) + camX;
      const fy = ((i * 113 + time * 48) % canvasHeight) + camY;
      ctx.fillStyle = colors[i % colors.length];
      ctx.fillRect(fx, fy, 5, 3);
    }
  }

  // 8. Parçacıklar
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.font = "bold 14px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#1b1410";
    ctx.fillText(p.text, p.x + 1, p.y + 1);
    ctx.fillStyle = p.color || "#ffffff";
    ctx.fillText(p.text, p.x, p.y);
    ctx.restore();
  }

  // 9. Yağmur
  if (state.weather === "yagmurlu") {
    ctx.strokeStyle = "rgba(180, 220, 255, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < 65; i++) {
      const rx = ((i * 97 + time * 190) % canvasWidth) + camX;
      const ry = ((i * 61 + time * 420) % canvasHeight) + camY;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 5, ry + 13);
    }
    ctx.stroke();
  }

  // 10. Akşam ateşböcekleri
  if (state.minutes >= 1110) {
    for (let i = 0; i < 16; i++) {
      const fx = ((i * 173) % worldW) + Math.sin(time * 1.4 + i) * 24;
      const fy = ((i * 119) % worldH) + Math.cos(time * 1.1 + i) * 20;
      const alpha = (Math.sin(time * 3 + i * 2) + 1) * 0.45;
      ctx.fillStyle = `rgba(255, 244, 138, ${alpha})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();

  // 11. Mevsim + gün/gece atmosferik ışıklandırma + yumuşak sinematik vinyet
  if (season.tint) {
    ctx.fillStyle = season.tint;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  }

  // Güneşli sabah & öğlen sıcak güneş ışığı hüzmesi (sol üst köşeden yumuşak parlama)
  if (state.weather === "gunesli" && state.minutes < 1080) {
    const sunGrad = ctx.createRadialGradient(0, 0, 20, 0, 0, Math.max(canvasWidth, canvasHeight) * 0.72);
    sunGrad.addColorStop(0, "rgba(255, 244, 190, 0.14)");
    sunGrad.addColorStop(1, "rgba(255, 244, 190, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  }

  if (state.minutes >= 1020) {
    const t = Math.min(1, (state.minutes - 1020) / 240);
    const rCol = Math.round(196 * (1 - t) + 12 * t);
    const gCol = Math.round(98 * (1 - t) + 20 * t);
    const bCol = Math.round(36 * (1 - t) + 56 * t);
    const alpha = 0.08 + t * 0.44;
    ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha})`;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  }

  // 11b. Bulutlu sabahlarda zarif gökkuşağı & gece kayan yıldız (dış vadilerde, 0 yük)
  if (zoneId !== "house" && zoneId !== "greenhouse") {
    if (state.weather === "bulutlu" && state.minutes < 960) {
      const rbColors = [
        "rgba(255, 95, 95, 0.14)",
        "rgba(255, 190, 75, 0.14)",
        "rgba(120, 225, 110, 0.14)",
        "rgba(90, 185, 255, 0.14)",
        "rgba(175, 115, 255, 0.14)",
      ];
      ctx.save();
      ctx.lineWidth = 7;
      rbColors.forEach((col, i) => {
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.arc(canvasWidth * 0.55, canvasHeight * 0.42, 210 - i * 8, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      });
      ctx.restore();
    }

    if (state.minutes >= 1170) {
      const cycle = time % 11;
      if (cycle < 1.2) {
        const p = cycle / 1.2;
        const sx = canvasWidth * (0.2 + p * 0.55);
        const sy = canvasHeight * (0.08 + p * 0.24);
        ctx.save();
        const grad = ctx.createLinearGradient(sx, sy, sx - 70, sy - 30);
        grad.addColorStop(0, "rgba(255, 250, 200, 0.92)");
        grad.addColorStop(1, "rgba(255, 250, 200, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - 70, sy - 30);
        ctx.stroke();
        ctx.fillStyle = "#fffde0";
        ctx.beginPath();
        ctx.arc(sx, sy, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // Çok hafif sinematik kenar derinliği (vinyet — tek draw call)
  const vig = ctx.createRadialGradient(
    canvasWidth * 0.5,
    canvasHeight * 0.5,
    Math.min(canvasWidth, canvasHeight) * 0.36,
    canvasWidth * 0.5,
    canvasHeight * 0.5,
    Math.max(canvasWidth, canvasHeight) * 0.78
  );
  vig.addColorStop(0, "rgba(0, 0, 0, 0)");
  vig.addColorStop(1, "rgba(18, 22, 14, 0.22)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // 12. Sağ Alt Canlı Mini-Harita
  drawMinimap(ctx, canvasWidth, canvasHeight, state, time, activeTiles, zoneId);

  return { camX, camY };
}
