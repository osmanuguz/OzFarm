import { useState } from "react";
import { BOARD_ORDERS, QUESTS } from "../game/constants";
import { NPC_DEFS, getItemInfo } from "../game/npcs";

export default function QuestsModal({ state, onClose, onFulfillBoardOrder }) {
  const [tab, setTab] = useState("gorev");
  const doneSet = new Set(state.completedQuests);
  const doneBoardSet = new Set(state.completedBoardOrders || []);
  const activeNeighborRequests = (state.npcs || []).filter(
    (n) => n.request && !n.request.completed
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>📜 Görevler & 📋 İlan Panosu</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Görevler: <strong>{state.completedQuests.length}/{QUESTS.length}</strong> • İlan Panosu:{" "}
              <strong>{doneBoardSet.size}/{BOARD_ORDERS.length}</strong>
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
          <button
            type="button"
            onClick={() => setTab("gorev")}
            className={`farm-btn ${tab === "gorev" ? "farm-btn-primary" : ""}`}
          >
            📜 Vadi Görevleri ({state.completedQuests.length}/{QUESTS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("pano")}
            className={`farm-btn ${tab === "pano" ? "farm-btn-primary" : ""}`}
          >
            📋 Köy İlan Panosu ({doneBoardSet.size}/{BOARD_ORDERS.length})
          </button>
        </div>

        {tab === "gorev" && (
          <>
            {activeNeighborRequests.length > 0 && (
              <div style={{ marginBottom: "14px" }}>
                <div style={{ fontWeight: 800, fontSize: "13.5px", color: "#7a4408", marginBottom: "6px" }}>
                  ❗ Günün Komşu İstekleri (Yanlarına gidip [E] ile teslim et)
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                  {activeNeighborRequests.map((npc) => {
                    const def = NPC_DEFS.find((d) => d.id === npc.id);
                    const info = getItemInfo(npc.request.itemId);
                    const have = state.produce[npc.request.itemId] || 0;
                    return (
                      <div
                        key={npc.id}
                        style={{
                          background: "rgba(255, 243, 196, 0.88)",
                          border: "2px solid #c99124",
                          borderRadius: "10px",
                          padding: "8px 11px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <div style={{ fontSize: "13px" }}>
                          <strong>
                            {def?.emoji} {def?.ad}:
                          </strong>{" "}
                          {npc.request.qty}× {info?.emoji} {info?.ad}{" "}
                          <span style={{ color: have >= npc.request.qty ? "#1f7a38" : "#a62424", fontWeight: 700 }}>
                            ({have}/{npc.request.qty})
                          </span>
                        </div>
                        <div style={{ fontWeight: 800, fontSize: "12.5px", color: "#8a5209" }}>
                          +{npc.request.rewardGold} 🪙
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {QUESTS.map((q) => {
                const done = doneSet.has(q.id);
                return (
                  <div
                    key={q.id}
                    style={{
                      background: done ? "rgba(182, 232, 174, 0.55)" : "rgba(255,255,255,0.65)",
                      border: `2px solid ${done ? "#3a8f3d" : "#b58958"}`,
                      borderRadius: "10px",
                      padding: "10px 12px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: "14px" }}>
                        {done ? "✅" : "🎯"} {q.baslik}
                      </div>
                      <div style={{ fontSize: "12px", color: "#5e3e22", marginTop: "2px" }}>
                        {q.aciklama}
                      </div>
                      {!done && (
                        <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#8a5209", marginTop: "3px" }}>
                          İlerleme: {q.ilerleme(state)}
                        </div>
                      )}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: "13.5px", color: "#8a5209", whiteSpace: "nowrap" }}>
                      +{q.odul} 🪙
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === "pano" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {BOARD_ORDERS.map((ord) => {
              const done = doneBoardSet.has(ord.id);
              const entries = Object.entries(ord.gerekli);
              const canFulfill = !done && entries.every(([id, qty]) => (state.produce[id] || 0) >= qty);
              return (
                <div
                  key={ord.id}
                  style={{
                    background: done ? "rgba(206, 242, 200, 0.72)" : "rgba(255,255,255,0.7)",
                    border: `2px solid ${done ? "#3a8f3d" : "#b58958"}`,
                    borderRadius: "10px",
                    padding: "11px 13px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800, fontSize: "14.5px" }}>
                      {done ? "✅" : "📋"} {ord.baslik}{" "}
                      <span style={{ fontSize: "11.5px", color: "#6b4423", fontWeight: 600 }}>
                        ({ord.isteyen})
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "5px" }}>
                      {entries.map(([id, qty]) => {
                        const info = getItemInfo(id);
                        const have = state.produce[id] || 0;
                        return (
                          <span
                            key={id}
                            style={{
                              fontSize: "11.5px",
                              fontWeight: 700,
                              padding: "2px 7px",
                              borderRadius: "999px",
                              background: have >= qty || done ? "rgba(94,194,90,0.22)" : "rgba(217,83,79,0.18)",
                              color: have >= qty || done ? "#1f6b24" : "#9c2420",
                            }}
                          >
                            {info?.emoji} {info?.ad}: {done ? qty : have}/{qty}
                          </span>
                        );
                      })}
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#8a5209", marginTop: "4px" }}>
                      Ödül: +{ord.odulGold} 🪙 • +{ord.odulXp} XP
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canFulfill}
                    onClick={() => onFulfillBoardOrder(ord.id)}
                    className={`farm-btn ${done ? "" : "farm-btn-gold"}`}
                  >
                    {done ? "✅ Teslim Edildi" : "📦 Teslim Et"}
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
