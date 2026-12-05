import { useState } from "react";
import {
  ANIMAL_PRODUCTS,
  ANIMAL_TYPES,
  ARTISAN_RECIPES,
  BEEHIVE_PRICE,
  COOKING_RECIPES,
  CROPS,
  FERTILIZER_PRICE,
  FISH_TYPES,
  FORAGE_ITEMS,
  FRUIT_TREES,
  LAND_PARCELS,
  LANTERN_PRICE,
  MINERALS,
  SCARECROW_PRICE,
  SPRINKLER_PRICE,
  UPGRADES,
  getMaxSoilForLevel,
  isFestivalDay,
} from "../game/constants";
import { getSellPrice } from "../game/state";

export default function ShopModal({
  state,
  onClose,
  onBuySeed,
  onSellItem,
  onSellAll,
  onEatItem,
  onBuyAnimal,
  onBuySprinkler,
  onBuyBeehive,
  onBuyFertilizer,
  onBuySapling,
  onBuyLantern,
  onBuyScarecrow,
  onBuyUpgrade,
  onBuyParcel,
}) {
  const [tab, setTab] = useState("tohum");
  const festival = isFestivalDay(state.day);

  const sellableItems = [
    ...Object.values(CROPS).map((c) => ({ ...c, qty: state.produce[c.id] || 0 })),
    ...Object.values(ANIMAL_PRODUCTS).map((a) => ({ ...a, qty: state.produce[a.id] || 0 })),
    ...Object.values(FISH_TYPES).map((f) => ({ ...f, qty: state.produce[f.id] || 0 })),
    ...Object.values(ARTISAN_RECIPES).map((r) => ({ ...r, qty: state.produce[r.id] || 0 })),
    ...Object.values(COOKING_RECIPES).map((ck) => ({ ...ck, qty: state.produce[ck.id] || 0 })),
    ...Object.values(MINERALS).map((m) => ({ ...m, qty: state.produce[m.id] || 0 })),
    ...Object.values(FORAGE_ITEMS).map((fg) => ({ ...fg, qty: state.produce[fg.id] || 0 })),
  ].filter((item) => item.qty > 0);

  const totalSellValue = sellableItems.reduce(
    (sum, item) => sum + item.qty * getSellPrice(item.id, state.bonusCropId, festival, state.skills),
    0
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>🏪 Bereket Vadisi Pazarı</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Altının: <strong>{state.gold} 🪙</strong> • 🔥 Bugünün Primli Mahsulü:{" "}
              <strong>
                {CROPS[state.bonusCropId]?.emoji} {CROPS[state.bonusCropId]?.ad} (+%35)
              </strong>
              {festival && (
                <span style={{ color: "#a62424", fontWeight: 800 }}> • 🎊 Festival Primi +%25!</span>
              )}
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "14px" }}>
          <button
            type="button"
            onClick={() => setTab("tohum")}
            className={`farm-btn ${tab === "tohum" ? "farm-btn-primary" : ""}`}
          >
            🌱 Tohumlar
          </button>
          <button
            type="button"
            onClick={() => setTab("satis")}
            className={`farm-btn ${tab === "satis" ? "farm-btn-primary" : ""}`}
          >
            🧺 Mahsul Sat ({sellableItems.reduce((a, b) => a + b.qty, 0)})
          </button>
          <button
            type="button"
            onClick={() => setTab("hayvan")}
            className={`farm-btn ${tab === "hayvan" ? "farm-btn-primary" : ""}`}
          >
            🐔 Hayvan & Fıskiye
          </button>
          <button
            type="button"
            onClick={() => setTab("arazi")}
            className={`farm-btn ${tab === "arazi" ? "farm-btn-primary" : ""}`}
          >
            🏞️ Arazi ({state.unlockedParcels.length}/{LAND_PARCELS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("yukselt")}
            className={`farm-btn ${tab === "yukselt" ? "farm-btn-primary" : ""}`}
          >
            ⚒️ Yükseltmeler
          </button>
        </div>

        {tab === "tohum" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                background: "rgba(218, 247, 206, 0.8)",
                border: "2px solid #3a8f3d",
                borderRadius: "10px",
                padding: "10px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: "14.5px" }}>
                  🧪 Bereket Gübresi (Çantada: {state.fertilizers || 0})
                </div>
                <div style={{ fontSize: "12px", color: "#2d5a2e" }}>
                  Çapalanmış toprağa dök: mahsul <strong>2× hızlı büyür</strong> ve Altın Kalite şansı +%22 artar!
                </div>
              </div>
              <button
                type="button"
                disabled={state.gold < FERTILIZER_PRICE}
                onClick={onBuyFertilizer}
                className="farm-btn farm-btn-gold"
              >
                Al ({FERTILIZER_PRICE} 🪙)
              </button>
            </div>
            {Object.values(CROPS).map((c) => {
              const isBonus = c.id === state.bonusCropId;
              const owned = state.seeds[c.id] || 0;
              return (
                <div
                  key={c.id}
                  style={{
                    background: "rgba(255,255,255,0.65)",
                    border: "2px solid #b58958",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "14.5px" }}>
                      {c.emoji} {c.tohumAdi}{" "}
                      <span style={{ fontSize: "12px", fontWeight: 600, color: "#6b4423" }}>
                        (Çantada: {owned})
                      </span>
                    </div>
                    <div style={{ fontSize: "12px", color: "#5e3e22", marginTop: "2px" }}>
                      {c.aciklama} • Satış: <strong>{getSellPrice(c.id, state.bonusCropId)} 🪙</strong>
                      {isBonus && " 🔥"}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      disabled={state.gold < c.tohumFiyat}
                      onClick={() => onBuySeed(c.id, 1)}
                      className="farm-btn farm-btn-gold"
                    >
                      1× ({c.tohumFiyat} 🪙)
                    </button>
                    <button
                      type="button"
                      disabled={state.gold < c.tohumFiyat * 5}
                      onClick={() => onBuySeed(c.id, 5)}
                      className="farm-btn"
                    >
                      5× ({c.tohumFiyat * 5} 🪙)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "satis" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {sellableItems.length === 0 ? (
              <div style={{ padding: "18px", textAlign: "center", fontSize: "13.5px", color: "#6b4423" }}>
                Henüz satılacak mahsulün veya çiftlik ürünün yok. Tarladan hasat yap veya hayvanlarından ürün topla!
              </div>
            ) : (
              <>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button type="button" onClick={onSellAll} className="farm-btn farm-btn-gold">
                    💰 Hepsini Sat (+{totalSellValue} 🪙)
                  </button>
                </div>
                {sellableItems.map((item) => {
                  const price = getSellPrice(item.id, state.bonusCropId, festival, state.skills);
                  return (
                    <div
                      key={item.id}
                      style={{
                        background: "rgba(255,255,255,0.65)",
                        border: "2px solid #b58958",
                        borderRadius: "10px",
                        padding: "10px 12px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 800 }}>
                          {item.emoji} {item.ad} × {item.qty}
                        </div>
                        <div style={{ fontSize: "12px", color: "#5e3e22" }}>
                          Birim: {price} 🪙
                          {item.enerji > 0 ? ` • Yersen +${item.enerji} ⚡ Enerji` : ""}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "6px" }}>
                        {item.enerji > 0 && (
                          <button
                            type="button"
                            onClick={() => onEatItem(item.id)}
                            className="farm-btn"
                          >
                            🍽️ Ye (+{item.enerji} ⚡)
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onSellItem(item.id, item.qty)}
                          className="farm-btn farm-btn-gold"
                        >
                          Sat (+{price * item.qty} 🪙)
                        </button>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        )}

        {tab === "hayvan" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {Object.values(ANIMAL_TYPES).map((a) => (
              <div
                key={a.id}
                style={{
                  background: "rgba(255,255,255,0.65)",
                  border: "2px solid #b58958",
                  borderRadius: "10px",
                  padding: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: "15px" }}>
                    {a.emoji} {a.ad}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#5e3e22" }}>{a.aciklama}</div>
                </div>
                <button
                  type="button"
                  disabled={state.gold < a.fiyat || state.animals.length >= 10}
                  onClick={() => onBuyAnimal(a.id)}
                  className="farm-btn farm-btn-gold"
                >
                  {state.animals.length >= 10 ? "Otlak Dolu" : `Satın Al (${a.fiyat} 🪙)`}
                </button>
              </div>
            ))}

            <div
              style={{
                background: "rgba(255,255,255,0.65)",
                border: "2px solid #b58958",
                borderRadius: "10px",
                padding: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: "15px" }}>
                  💦 Otomatik Fıskiye (Çantada: {state.sprinklers})
                </div>
                <div style={{ fontSize: "12.5px", color: "#5e3e22" }}>
                  Tarlaya yerleştirdiğinde her sabah etrafındaki 8 kareyi otomatik sular!
                </div>
              </div>
              <button
                type="button"
                disabled={state.gold < SPRINKLER_PRICE}
                onClick={onBuySprinkler}
                className="farm-btn farm-btn-gold"
              >
                Satın Al ({SPRINKLER_PRICE} 🪙)
              </button>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.65)",
                border: "2px solid #b58958",
                borderRadius: "10px",
                padding: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: "15px" }}>
                  🐝 Arı Kovanı (Çantada: {state.beehives || 0})
                </div>
                <div style={{ fontSize: "12.5px", color: "#5e3e22" }}>
                  Tarlana yerleştirdiğinde her sabah kendiliğinden değerli Vadi Balı (🍯) üretir!
                </div>
              </div>
              <button
                type="button"
                disabled={state.gold < BEEHIVE_PRICE}
                onClick={onBuyBeehive}
                className="farm-btn farm-btn-gold"
              >
                Satın Al ({BEEHIVE_PRICE} 🪙)
              </button>
            </div>

            {Object.values(FRUIT_TREES).map((ft) => (
              <div
                key={ft.id}
                style={{
                  background: "rgba(255,255,255,0.65)",
                  border: "2px solid #b58958",
                  borderRadius: "10px",
                  padding: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: "15px" }}>
                    {ft.emoji} {ft.ad} (Çantada: {state.saplings?.[ft.id] || 0})
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#5e3e22" }}>{ft.aciklama}</div>
                </div>
                <button
                  type="button"
                  disabled={state.gold < ft.fiyat}
                  onClick={() => onBuySapling(ft.id)}
                  className="farm-btn farm-btn-gold"
                >
                  Satın Al ({ft.fiyat} 🪙)
                </button>
              </div>
            ))}

            <div
              style={{
                background: "rgba(255,255,255,0.65)",
                border: "2px solid #b58958",
                borderRadius: "10px",
                padding: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: "15px" }}>
                  🏮 Bahçe Feneri (Çantada: {state.lanterns || 0})
                </div>
                <div style={{ fontSize: "12.5px", color: "#5e3e22" }}>
                  Tarlana yerleştir, akşamları çiftliğini sıcak altın ışıkla aydınlatsın!
                </div>
              </div>
              <button
                type="button"
                disabled={state.gold < LANTERN_PRICE}
                onClick={onBuyLantern}
                className="farm-btn farm-btn-gold"
              >
                Satın Al ({LANTERN_PRICE} 🪙)
              </button>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.65)",
                border: "2px solid #b58958",
                borderRadius: "10px",
                padding: "12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: "15px" }}>
                  🌾 Kuş Korkuluğu (Çantada: {state.scarecrows || 0})
                </div>
                <div style={{ fontSize: "12.5px", color: "#5e3e22" }}>
                  Etrafındaki 5×5 alandaki mahsullerin Altın/Gümüş kalite şansını artırır!
                </div>
              </div>
              <button
                type="button"
                disabled={state.gold < SCARECROW_PRICE}
                onClick={onBuyScarecrow}
                className="farm-btn farm-btn-gold"
              >
                Satın Al ({SCARECROW_PRICE} 🪙)
              </button>
            </div>
          </div>
        )}

        {tab === "arazi" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                background: "rgba(255, 248, 214, 0.85)",
                border: "2px solid #c99738",
                borderRadius: "10px",
                padding: "10px 12px",
                fontSize: "12.5px",
                color: "#5c3b0e",
              }}
            >
              ⭐ <strong>Seviye {state.level}</strong> • Çapalanabilir Toprak Hakkın:{" "}
              <strong>{getMaxSoilForLevel(state.level)} kare</strong>{" "}
              (Sonraki seviyede +{state.level * 3} hak daha kazanırsın!). Yeni araziler satın alarak tarım alanını genişletebilirsin.
            </div>

            {LAND_PARCELS.map((p) => {
              const owned = state.unlockedParcels.includes(p.id);
              const size = (p.maxCol - p.minCol + 1) * (p.maxRow - p.minRow + 1);
              return (
                <div
                  key={p.id}
                  style={{
                    background: owned ? "rgba(206, 242, 200, 0.72)" : "rgba(255,255,255,0.68)",
                    border: `2px solid ${owned ? "#3a8f3d" : "#b58958"}`,
                    borderRadius: "10px",
                    padding: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "14.5px" }}>
                      {owned ? "✅" : "🔒"} {p.ad}{" "}
                      <span style={{ fontSize: "12px", fontWeight: 600, color: "#6b4423" }}>
                        ({size} kare)
                      </span>
                    </div>
                    <div style={{ fontSize: "12.5px", color: "#5e3e22", marginTop: "2px" }}>
                      {p.aciklama}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={owned || state.gold < p.fiyat}
                    onClick={() => onBuyParcel(p.id)}
                    className={`farm-btn ${owned ? "" : "farm-btn-gold"}`}
                  >
                    {owned ? "Senin Arazin" : `Satın Al (${p.fiyat} 🪙)`}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab === "yukselt" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {Object.values(UPGRADES).map((u) => {
              const owned = Boolean(state.upgrades[u.id]);
              return (
                <div
                  key={u.id}
                  style={{
                    background: "rgba(255,255,255,0.65)",
                    border: "2px solid #b58958",
                    borderRadius: "10px",
                    padding: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "15px" }}>
                      {u.emoji} {u.ad}
                    </div>
                    <div style={{ fontSize: "12.5px", color: "#5e3e22" }}>{u.aciklama}</div>
                  </div>
                  <button
                    type="button"
                    disabled={owned || state.gold < u.fiyat}
                    onClick={() => onBuyUpgrade(u.id)}
                    className={`farm-btn ${owned ? "" : "farm-btn-gold"}`}
                  >
                    {owned ? "✅ Alındı" : `Yükselt (${u.fiyat} 🪙)`}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
