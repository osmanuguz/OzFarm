import { ARTISAN_RECIPES } from "../game/constants";
import { getItemInfo } from "../game/npcs";

export default function CraftingModal({ state, onClose, onCraft }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>🏭 Değirmen & Üretim Atölyesi</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Ham mahsullerini katma değerli zanaat ürünlerine dönüştürüp 2 katından fazla kazan!
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {Object.values(ARTISAN_RECIPES).map((recipe) => {
            const entries = Object.entries(recipe.gerekli);
            const canCraft = entries.every(
              ([matId, qty]) => (state.produce[matId] || 0) >= qty
            );
            const owned = state.produce[recipe.id] || 0;

            return (
              <div
                key={recipe.id}
                style={{
                  background: "rgba(255,255,255,0.68)",
                  border: `2px solid ${canCraft ? "#3a8f3d" : "#b58958"}`,
                  borderRadius: "10px",
                  padding: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: "15px" }}>
                    {recipe.emoji} {recipe.ad}{" "}
                    <span style={{ fontSize: "12px", color: "#6b4423", fontWeight: 600 }}>
                      (Çantada: {owned})
                    </span>
                  </div>
                  <div style={{ fontSize: "12px", color: "#5e3e22", marginTop: "2px" }}>
                    {recipe.aciklama} • Satış: <strong>{recipe.satisFiyat} 🪙</strong> • +{recipe.xp} XP
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "5px", fontSize: "12px" }}>
                    {entries.map(([matId, qty]) => {
                      const info = getItemInfo(matId);
                      const have = state.produce[matId] || 0;
                      const ok = have >= qty;
                      return (
                        <span
                          key={matId}
                          style={{
                            padding: "2px 8px",
                            borderRadius: "999px",
                            background: ok ? "rgba(182, 238, 178, 0.8)" : "rgba(250, 210, 210, 0.8)",
                            color: ok ? "#1c5e23" : "#8f1d1d",
                            fontWeight: 700,
                          }}
                        >
                          {info?.emoji} {info?.ad}: {have}/{qty}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!canCraft}
                  onClick={() => onCraft(recipe.id)}
                  className="farm-btn farm-btn-primary"
                >
                  ⚙️ Üret
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
