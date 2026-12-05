import { QUESTS } from "../game/constants";
import { NPC_DEFS, getItemInfo } from "../game/npcs";

export default function QuestsModal({ state, onClose }) {
  const activeNeighborRequests = (state.npcs || []).filter(
    (n) => n.request && !n.request.completed
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>📜 Çiftlik Görevleri & Komşu İstekleri</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423" }}>
              Tamamlanan Görev: {state.completedQuests.length} / {QUESTS.length} • Aktif Komşu İsteği: {activeNeighborRequests.length}
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        {activeNeighborRequests.length > 0 && (
          <div style={{ marginBottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ fontWeight: 800, fontSize: "14px", color: "#7a4408" }}>
              🏡 Günün Komşu İstekleri (Haritada ❗ ile görünür)
            </div>
            {activeNeighborRequests.map((npc) => {
              const def = NPC_DEFS.find((d) => d.id === npc.id);
              const item = getItemInfo(npc.request.itemId);
              const have = state.produce[npc.request.itemId] || 0;
              return (
                <div
                  key={npc.id}
                  style={{
                    background: "rgba(255, 243, 196, 0.85)",
                    border: "2px solid #c99124",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                    fontSize: "13px",
                  }}
                >
                  <div>
                    <strong>
                      {def?.emoji} {def?.ad}
                    </strong>{" "}
                    istiyor:{" "}
                    <strong>
                      {npc.request.qty}× {item?.emoji} {item?.ad}
                    </strong>{" "}
                    <span style={{ color: have >= npc.request.qty ? "#1f7a38" : "#6b4423", fontWeight: 700 }}>
                      (Çantanda: {have}/{npc.request.qty})
                    </span>
                  </div>
                  <div style={{ fontWeight: 800, color: "#8a5209" }}>
                    +{npc.request.rewardGold} 🪙 • +{npc.request.rewardXp} XP
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {QUESTS.map((q) => {
            const done = state.completedQuests.includes(q.id);
            return (
              <div
                key={q.id}
                style={{
                  background: done ? "rgba(198, 240, 194, 0.72)" : "rgba(255, 255, 255, 0.65)",
                  border: `2px solid ${done ? "#3a8f3d" : "#b58958"}`,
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
                  <div style={{ fontWeight: 800, fontSize: "14.5px" }}>
                    {done ? "✅" : "🔸"} {q.baslik}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#5e3e22", marginTop: "2px" }}>
                    {q.aciklama}
                  </div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#6b3e1f", marginTop: "4px" }}>
                    İlerleme: {q.ilerleme(state)}
                  </div>
                </div>
                <div style={{ fontWeight: 800, fontSize: "14px", color: "#8a5209" }}>
                  +{q.odul} 🪙
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
