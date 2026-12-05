import { useState } from "react";
import { MINERALS } from "../game/constants";
import { sfx } from "../game/sound";

function generateFloorGrid(floor) {
  const ladderIdx = Math.floor(Math.random() * 16);
  const cells = [];
  for (let i = 0; i < 16; i++) {
    const r = Math.random();
    let mineralId = "tas";
    if (floor >= 5 && r < 0.08 + Math.min(0.12, floor * 0.015)) {
      mineralId = "zumrut";
    } else if (floor >= 3 && r < 0.24 + Math.min(0.16, floor * 0.02)) {
      mineralId = "altin_cevher";
    } else if (floor >= 2 && r < 0.44) {
      mineralId = "kuvars";
    } else if (r < 0.68) {
      mineralId = "bakir";
    }
    cells.push({
      id: i,
      broken: false,
      hasLadder: i === ladderIdx,
      mineralId,
      isEmpty: i !== ladderIdx && Math.random() < 0.22,
    });
  }
  return cells;
}

export default function MineModal({ energy, maxMineFloor, onClose, onMineLoot, onReachFloor }) {
  const [floor, setFloor] = useState(1);
  const [grid, setGrid] = useState(() => generateFloorGrid(1));
  const [log, setLog] = useState("Kayalara tıklayarak cevher çıkar ve alt kata inen gizli merdiveni (🪜) bul!");

  function handleBreakRock(cell) {
    if (cell.broken) return;
    if (energy < 3) {
      sfx.error();
      setLog("⚡ Enerjin tükendi! Eve dönüp uyu veya bir şeyler ye.");
      return;
    }

    setGrid((prev) => prev.map((c) => (c.id === cell.id ? { ...c, broken: true } : c)));

    if (cell.hasLadder) {
      sfx.quest();
      setLog(`🪜 Gizli merdiveni buldun! Kat ${floor + 1}'e inebilirsin.`);
      onMineLoot(null);
      return;
    }

    if (cell.isEmpty) {
      sfx.hoe();
      setLog("🪨 Sadece ufak çakıllar çıktı, başka kayaları dene.");
      onMineLoot(null);
      return;
    }

    const item = MINERALS[cell.mineralId];
    sfx.craft();
    setLog(`${item.emoji} Harika! 1× ${item.ad} çıkardın (+${item.xp} XP)!`);
    onMineLoot(item);
  }

  function descendFloor() {
    const next = floor + 1;
    sfx.quest();
    setFloor(next);
    setGrid(generateFloorGrid(next));
    setLog(`⬇️ Kat ${next}'e indin! Derinleştikçe altın ve zümrüt şansı artar.`);
    onReachFloor(next);
  }

  const ladderFound = grid.some((c) => c.broken && c.hasLadder);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" style={{ maxWidth: "520px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>⛏️ Vadi Madeni • Kat {floor}</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Enerjin: <strong>{energy} ⚡</strong> (Kaya başına 3 ⚡) • En Derin Kat:{" "}
              <strong>{Math.max(floor, maxMineFloor || 1)}</strong>
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Çıkış
          </button>
        </div>

        <div
          style={{
            background: "rgba(34, 28, 25, 0.9)",
            color: "#ffeec2",
            borderRadius: "10px",
            padding: "9px 12px",
            fontSize: "12.5px",
            fontWeight: 600,
            marginBottom: "12px",
            border: "2px solid #6b4e38",
          }}
        >
          {log}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "8px",
            background: "#2b2420",
            padding: "12px",
            borderRadius: "12px",
            border: "3px solid #594333",
          }}
        >
          {grid.map((cell) => {
            const mineral = MINERALS[cell.mineralId];
            return (
              <button
                key={cell.id}
                type="button"
                onClick={() => (cell.broken && cell.hasLadder ? descendFloor() : handleBreakRock(cell))}
                style={{
                  height: "70px",
                  borderRadius: "10px",
                  border: cell.broken
                    ? cell.hasLadder
                      ? "2.5px solid #ffd94a"
                      : "2px dashed #4a3f38"
                    : "2.5px solid #756b63",
                  background: cell.broken
                    ? cell.hasLadder
                      ? "linear-gradient(180deg, #5c4324 0%, #3a2915 100%)"
                      : "#1f1a17"
                    : "linear-gradient(180deg, #6e6760 0%, #4d4742 100%)",
                  color: "#fff7e0",
                  fontSize: cell.broken ? "24px" : "22px",
                  cursor: cell.broken && !cell.hasLadder ? "default" : "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "2px",
                }}
              >
                {!cell.broken ? (
                  <>
                    <span>🪨</span>
                    <span style={{ fontSize: "9.5px", opacity: 0.78 }}>Kaz</span>
                  </>
                ) : cell.hasLadder ? (
                  <>
                    <span>🪜</span>
                    <span style={{ fontSize: "9.5px", color: "#ffd94a", fontWeight: 800 }}>
                      Kat {floor + 1}
                    </span>
                  </>
                ) : cell.isEmpty ? (
                  <span style={{ fontSize: "12px", opacity: 0.35 }}>•</span>
                ) : (
                  <span style={{ fontSize: "18px", opacity: 0.55 }}>{mineral?.emoji}</span>
                )}
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px", gap: "10px" }}>
          <div style={{ fontSize: "11.5px", color: "#6b4423" }}>
            Kat 2+: Kuvars 🔮 • Kat 3+: Altın 🪙 • Kat 5+: Zümrüt 💎
          </div>
          {ladderFound && (
            <button type="button" onClick={descendFloor} className="farm-btn farm-btn-gold">
              🪜 Kat {floor + 1}&apos;e İn
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
