import { useState } from "react";
import {
  ACHIEVEMENTS,
  ANIMAL_PRODUCTS,
  ARTISAN_RECIPES,
  COOKING_RECIPES,
  CROPS,
  FISH_TYPES,
  FORAGE_ITEMS,
  LAND_PARCELS,
  MINERALS,
  MUSEUM_ITEM_IDS,
  MUSEUM_MILESTONES,
} from "../game/constants";
import { NPC_DEFS, getItemInfo } from "../game/npcs";

export default function CollectionModal({ state, onClose, onDonateMuseum }) {
  const [tab, setTab] = useState("koleksiyon");
  const discovered = new Set(state.discovered || []);
  const donatedSet = new Set(state.museumDonations || []);
  const claimedSet = new Set(state.museumClaimed || []);

  const sections = [
    { baslik: "🌾 Mahsuller", items: Object.values(CROPS) },
    { baslik: "🥚 Hayvansal & Kovan Ürünleri", items: Object.values(ANIMAL_PRODUCTS) },
    { baslik: "🐟 Vadi Balıkları", items: Object.values(FISH_TYPES) },
    { baslik: "⛏️ Maden Cevherleri", items: Object.values(MINERALS) },
    { baslik: "🍄 Yabani Doğa & Meyveler", items: Object.values(FORAGE_ITEMS) },
    { baslik: "🍞 Zanaat & Atölye Ürünleri", items: Object.values(ARTISAN_RECIPES) },
    { baslik: "🍳 Ev Yemekleri", items: Object.values(COOKING_RECIPES) },
  ];

  const totalItems = sections.reduce((sum, s) => sum + s.items.length, 0);
  const foundCount = sections.reduce(
    (sum, s) => sum + s.items.filter((i) => discovered.has(i.id)).length,
    0
  );
  const percent = totalItems > 0 ? Math.round((foundCount / totalItems) * 100) : 0;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>📖 Koleksiyon & 🏛️ Vadi Müzesi</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Keşfedilen: <strong>{foundCount}/{totalItems} (%{percent})</strong> • Müze Bağışı:{" "}
              <strong>{donatedSet.size}/{MUSEUM_ITEM_IDS.length}</strong> • Kupalar:{" "}
              <strong>🏆 {state.trophies || 0}</strong>
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
          <button
            type="button"
            onClick={() => setTab("koleksiyon")}
            className={`farm-btn ${tab === "koleksiyon" ? "farm-btn-primary" : ""}`}
          >
            📖 Koleksiyon & Komşular
          </button>
          <button
            type="button"
            onClick={() => setTab("muze")}
            className={`farm-btn ${tab === "muze" ? "farm-btn-primary" : ""}`}
          >
            🏛️ Vadi Müzesi ({donatedSet.size}/{MUSEUM_ITEM_IDS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("karne")}
            className={`farm-btn ${tab === "karne" ? "farm-btn-primary" : ""}`}
          >
            📊 Çiftlik Karnesi
          </button>
        </div>

        {tab === "koleksiyon" && (
          <>
            {sections.map((sec) => (
              <div key={sec.baslik} style={{ marginBottom: "12px" }}>
                <div style={{ fontWeight: 800, fontSize: "13.5px", marginBottom: "6px", color: "#4d2c19" }}>
                  {sec.baslik}
                </div>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {sec.items.map((item) => {
                    const ok = discovered.has(item.id);
                    return (
                      <div
                        key={item.id}
                        style={{
                          padding: "5px 9px",
                          borderRadius: "8px",
                          border: `1.5px solid ${ok ? "#3a8f3d" : "#b58958"}`,
                          background: ok ? "rgba(210, 245, 205, 0.8)" : "rgba(255, 255, 255, 0.45)",
                          fontSize: "12px",
                          fontWeight: 700,
                          opacity: ok ? 1 : 0.6,
                        }}
                      >
                        {ok ? `${item.emoji} ${item.ad}` : "❓ ???"}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            <div style={{ marginTop: "14px", borderTop: "2px solid #c9a473", paddingTop: "10px" }}>
              <div style={{ fontWeight: 800, fontSize: "13.5px", marginBottom: "8px", color: "#4d2c19" }}>
                ❤️ Komşu Arkadaşlıkları • Açılan Arazi: {state.unlockedParcels.length}/{LAND_PARCELS.length}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "8px" }}>
                {(state.npcs || []).map((npc) => {
                  const def = NPC_DEFS.find((d) => d.id === npc.id);
                  if (!def) return null;
                  const h = Math.min(5, npc.friendship || 0);
                  return (
                    <div
                      key={npc.id}
                      style={{
                        background: "rgba(255,255,255,0.65)",
                        border: "1.5px solid #b58958",
                        borderRadius: "10px",
                        padding: "8px 10px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span style={{ fontWeight: 800, fontSize: "13px" }}>
                        {def.emoji} {def.ad}
                      </span>
                      <span style={{ fontSize: "12px", letterSpacing: "1px" }}>
                        {"❤️".repeat(h)}
                        {"🤍".repeat(5 - h)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {tab === "muze" && (
          <div>
            <div
              style={{
                background: "rgba(255, 248, 214, 0.85)",
                border: "2px solid #c99738",
                borderRadius: "10px",
                padding: "9px 12px",
                fontSize: "12.5px",
                marginBottom: "12px",
              }}
            >
              🏛️ Nadir maden, deniz ve orman eserlerini müzeye bağışla — her bağış <strong>+35 XP</strong> verir ve kilometretaşı ödüllerini otomatik açar!
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px" }}>
              {MUSEUM_MILESTONES.map((m) => {
                const done = claimedSet.has(m.count);
                return (
                  <div
                    key={m.count}
                    style={{
                      background: done ? "rgba(206,242,200,0.75)" : "rgba(255,255,255,0.62)",
                      border: `1.5px solid ${done ? "#3a8f3d" : "#b58958"}`,
                      borderRadius: "8px",
                      padding: "7px 10px",
                      fontSize: "12px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>
                      {done ? "✅" : "🎯"} <strong>{m.count} Bağış — {m.baslik}</strong>
                    </span>
                    <span style={{ fontWeight: 700, color: "#6b4423" }}>{m.odulYazi}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "8px" }}>
              {MUSEUM_ITEM_IDS.map((id) => {
                const info = getItemInfo(id);
                if (!info) return null;
                const donated = donatedSet.has(id);
                const have = state.produce[id] || 0;
                return (
                  <div
                    key={id}
                    style={{
                      background: donated ? "rgba(206,242,200,0.75)" : "rgba(255,255,255,0.68)",
                      border: `2px solid ${donated ? "#3a8f3d" : "#b58958"}`,
                      borderRadius: "10px",
                      padding: "9px 10px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: "13px" }}>
                        {info.emoji} {info.ad}
                      </div>
                      <div style={{ fontSize: "11px", color: "#5e3e22" }}>
                        {donated ? "Müzede Sergileniyor" : `Çantanda: ${have}`}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={donated || have <= 0}
                      onClick={() => onDonateMuseum(id)}
                      className={`farm-btn ${donated ? "" : "farm-btn-gold"}`}
                      style={{ padding: "5px 9px", fontSize: "11.5px" }}
                    >
                      {donated ? "✅" : "Bağışla"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === "karne" && (
          <div>
            <div
              style={{
                background: "linear-gradient(90deg, rgba(255,244,200,0.9), rgba(215,245,210,0.9))",
                border: "2px solid #c99738",
                borderRadius: "10px",
                padding: "11px 14px",
                marginBottom: "12px",
                fontWeight: 800,
                fontSize: "14px",
                color: "#4a2a12",
              }}
            >
              🏅 Çiftlik Unvanı:{" "}
              {state.level >= 8
                ? "🌟 Bereket Vadisi Efsanesi"
                : state.level >= 5
                  ? "🌾 Usta Çiftçi"
                  : state.level >= 3
                    ? "🌱 Gelişen Çiftçi"
                    : "🐣 Yeni Çiftçi"}{" "}
              • {state.farmerName || "Çiftçi"} (Gün {state.day})
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "8px" }}>
              {[
                ["💰 Toplam Gelir", `${state.stats?.totalEarned || 0} 🪙`],
                ["🌾 Hasat Edilen Mahsul", `${state.stats?.harvested || 0}`],
                ["🌟 Altın Kalite Ürün", `${state.stats?.goldQuality || 0}`],
                ["🐟 Tutulan Balık", `${state.stats?.fishCaught || 0}`],
                ["⛏️ Çıkarılan Cevher", `${state.stats?.mined || 0} (Kat ${state.maxMineFloor || 1})`],
                ["🏭 Üretilen Zanaat / Yemek", `${state.stats?.crafted || 0}`],
                ["🍄 Toplanan Yabani Ürün", `${state.stats?.foraged || 0}`],
                ["🎁 Tamamlanan Komşu İsteği", `${state.stats?.requestsFulfilled || 0}`],
                ["🏛️ Müze Bağışı", `${donatedSet.size} / ${MUSEUM_ITEM_IDS.length}`],
                ["🏆 Festival Kupası", `${state.trophies || 0}`],
              ].map(([label, val]) => (
                <div
                  key={label}
                  style={{
                    background: "rgba(255,255,255,0.68)",
                    border: "1.5px solid #b58958",
                    borderRadius: "10px",
                    padding: "9px 11px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12.5px",
                  }}
                >
                  <span style={{ fontWeight: 700, color: "#5e3e22" }}>{label}</span>
                  <strong style={{ color: "#362214" }}>{val}</strong>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "14px", borderTop: "2px solid #c9a473", paddingTop: "10px" }}>
              <div style={{ fontWeight: 800, fontSize: "13.5px", marginBottom: "8px", color: "#4d2c19" }}>
                🏅 Başarım Madalyaları ({ACHIEVEMENTS.filter((a) => a.kontrol(state)).length}/{ACHIEVEMENTS.length})
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "8px" }}>
                {ACHIEVEMENTS.map((ach) => {
                  const ok = ach.kontrol(state);
                  return (
                    <div
                      key={ach.id}
                      style={{
                        background: ok ? "linear-gradient(90deg, rgba(255,244,196,0.92), rgba(210,245,205,0.88))" : "rgba(255,255,255,0.48)",
                        border: `2px solid ${ok ? "#c99124" : "#b58958"}`,
                        borderRadius: "10px",
                        padding: "8px 10px",
                        opacity: ok ? 1 : 0.65,
                      }}
                    >
                      <div style={{ fontWeight: 800, fontSize: "13px" }}>
                        {ok ? ach.emoji : "🔒"} {ach.ad}
                      </div>
                      <div style={{ fontSize: "11.5px", color: "#5e3e22" }}>{ach.aciklama}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
