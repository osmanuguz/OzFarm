import { SKILLS } from "../game/constants";

export function getSkillPointsEarned(level) {
  return Math.min(SKILLS.length, Math.floor((level || 1) / 2));
}

export default function SkillsModal({ state, onClose, onUnlockSkill }) {
  const skills = state.skills || {};
  const unlockedCount = Object.values(skills).filter(Boolean).length;
  const totalPoints = getSkillPointsEarned(state.level);
  const available = Math.max(0, totalPoints - unlockedCount);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" style={{ maxWidth: "560px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>⚡ Yetenek Ağacı & Uzmanlıklar</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Her 2 seviyede (Sv. 2, 4, 6, 8) 1 kalıcı uzmanlık puanı kazanırsın • Kullanılabilir Puan:{" "}
              <strong>{available} ⚡</strong>
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {SKILLS.map((sk) => {
            const unlocked = Boolean(skills[sk.id]);
            return (
              <div
                key={sk.id}
                style={{
                  background: unlocked ? "rgba(206, 242, 200, 0.78)" : "rgba(255,255,255,0.7)",
                  border: `2px solid ${unlocked ? "#3a8f3d" : "#b58958"}`,
                  borderRadius: "10px",
                  padding: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <div style={{ flex: "1 1 260px" }}>
                  <div style={{ fontWeight: 800, fontSize: "15px" }}>
                    {sk.emoji} {sk.ad}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#5e3e22", marginTop: "2px" }}>
                    {sk.aciklama}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={unlocked || available <= 0}
                  onClick={() => onUnlockSkill(sk.id)}
                  className={`farm-btn ${unlocked ? "" : "farm-btn-gold"}`}
                >
                  {unlocked ? "✅ Aktif" : available > 0 ? "⚡ Öğren (1 Puan)" : `Sv. ${(unlockedCount + 1) * 2} Gerekir`}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
