import {
  ANIMAL_PRODUCTS,
  ARTISAN_RECIPES,
  COOKING_RECIPES,
  CROPS,
  FISH_TYPES,
  FORAGE_ITEMS,
  LAND_PARCELS,
  MINERALS,
} from "../game/constants";
import { NPC_DEFS } from "../game/npcs";

export default function CollectionModal({ state, onClose }) {
  const discovered = new Set(state.discovered || []);
  const sections = [
    { baslik: "🌾 Mahsuller", items: Object.values(CROPS) },
    { baslik: "🥚 Hayvansal & Kovan Ürünleri", items: Object.values(ANIMAL_PRODUCTS) },
    { baslik: "🐟 Vadi Balıkları", items: Object.values(FISH_TYPES) },
    { baslik: "⛏️ Maden Cevherleri", items: Object.values(MINERALS) },
    { baslik: "🍄 Yabani Doğa Ürünleri", items: Object.values(FORAGE_ITEMS) },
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>📖 Vadi Koleksiyon Defteri</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Keşfedilen: <strong>{foundCount} / {totalItems} (%{percent})</strong> • Açılan Arazi:{" "}
              <strong>{state.unlockedParcels.length}/{LAND_PARCELS.length}</strong>
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div className="bar-wrap" style={{ height: "13px", marginBottom: "16px" }}>
          <div
            className="bar-fill"
            style={{
              width: `${percent}%`,
              background: "linear-gradient(90deg, #f2b705, #5ec25a)",
            }}
          />
        </div>

        {sections.map((sec) => (
          <div key={sec.baslik} style={{ marginBottom: "14px" }}>
            <div style={{ fontWeight: 800, fontSize: "14px", marginBottom: "6px" }}>{sec.baslik}</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(122px, 1fr))", gap: "8px" }}>
              {sec.items.map((item) => {
                const found = discovered.has(item.id);
                return (
                  <div
                    key={item.id}
                    style={{
                      background: found ? "rgba(255,255,255,0.78)" : "rgba(70,50,30,0.12)",
                      border: `2px solid ${found ? "#78a65a" : "#b59d7c"}`,
                      borderRadius: "10px",
                      padding: "8px",
                      textAlign: "center",
                      opacity: found ? 1 : 0.65,
                    }}
                  >
                    <div style={{ fontSize: "22px" }}>{found ? item.emoji : "❓"}</div>
                    <div style={{ fontSize: "11.5px", fontWeight: 800, marginTop: "2px" }}>
                      {found ? item.ad : "Keşfedilmedi"}
                    </div>
                    {found && (
                      <div style={{ fontSize: "11px", color: "#7a4d12", fontWeight: 700 }}>
                        {item.satisFiyat} 🪙
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Komşu Arkadaşlık Özeti */}
        <div style={{ marginTop: "10px" }}>
          <div style={{ fontWeight: 800, fontSize: "14px", marginBottom: "6px" }}>❤️ Komşu Arkadaşlıkları</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(135px, 1fr))", gap: "8px" }}>
            {(state.npcs || []).map((npc) => {
              const def = NPC_DEFS.find((d) => d.id === npc.id);
              const hearts = Math.min(5, Math.max(0, npc.friendship || 0));
              return (
                <div
                  key={npc.id}
                  style={{
                    background: "rgba(255,255,255,0.7)",
                    border: "2px solid #b58958",
                    borderRadius: "10px",
                    padding: "8px",
                    textAlign: "center",
                    fontSize: "12px",
                  }}
                >
                  <div style={{ fontSize: "22px" }}>{def?.emoji}</div>
                  <div style={{ fontWeight: 800 }}>{def?.ad}</div>
                  <div style={{ fontSize: "11px", marginTop: "2px" }}>
                    {"❤️".repeat(hearts)}
                    {"🤍".repeat(5 - hearts)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
