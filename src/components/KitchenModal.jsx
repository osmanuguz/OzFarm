import { COOKING_RECIPES } from "../game/constants";
import { getItemInfo } from "../game/npcs";

export default function KitchenModal({ state, onClose, onCook }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>🍳 Ev Mutfağı</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Taze çiftlik ürünlerinden yüksek enerjili ve değerli ev yemekleri pişir!
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {Object.values(COOKING_RECIPES).map((recipe) => {
            const entries = Object.entries(recipe.gerekli);
            const canCook = entries.every(([id, qty]) => (state.produce[id] || 0) >= qty);
            const owned = state.produce[recipe.id] || 0;
            return (
              <div
                key={recipe.id}
                style={{
                  background: "rgba(255,255,255,0.68)",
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
                    {recipe.emoji} {recipe.ad}{" "}
                    <span style={{ fontSize: "12px", color: "#6b4423" }}>(Çantada: {owned})</span>
                  </div>
                  <div style={{ fontSize: "12px", color: "#5e3e22", marginTop: "2px" }}>
                    {recipe.aciklama} • Satış: <strong>{recipe.satisFiyat} 🪙</strong> • +{recipe.enerji} ⚡
                  </div>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "4px" }}>
                    {entries.map(([matId, qty]) => {
                      const info = getItemInfo(matId);
                      const have = state.produce[matId] || 0;
                      return (
                        <span
                          key={matId}
                          style={{
                            fontSize: "11.5px",
                            fontWeight: 700,
                            padding: "2px 7px",
                            borderRadius: "999px",
                            background: have >= qty ? "rgba(94,194,90,0.22)" : "rgba(217,83,79,0.18)",
                            color: have >= qty ? "#1f6b24" : "#9c2420",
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
                  disabled={!canCook}
                  onClick={() => onCook(recipe.id)}
                  className="farm-btn farm-btn-gold"
                >
                  🍳 Pişir
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
