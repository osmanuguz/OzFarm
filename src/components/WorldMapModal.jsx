import { ZONES } from "../game/constants";

const DESTINATIONS = [
  { id: "mountain", col: 12, row: 17.6, dir: "up", tag: "Kuzey • Kaplıca & Safir", bg: "#dbeeff" },
  { id: "forest", col: 27.2, row: 9.5, dir: "left", tag: "Batı • Trüf & Dilek Çeşmesi", bg: "#d4f0d8" },
  { id: "farm", col: 5.5, row: 6.5, dir: "down", tag: "Merkez • Çiftlik, Pazar & Maden", bg: "#f5e8c4" },
  { id: "beach", col: 13.5, row: 1.8, dir: "down", tag: "Güney • İnci & Okyanus İskelesi", bg: "#fff0c4" },
  { id: "house", col: 14.5, row: 12.8, dir: "up", tag: "İç Mekan • Yatak & Ev Mutfağı", bg: "#f2d8c2" },
  { id: "greenhouse", col: 14.5, row: 13.2, dir: "up", tag: "Özel • 2× Hızlı 36 Kare Tarla", bg: "#ccf2e2" },
];

export default function WorldMapModal({ state, onClose, onTravel }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" style={{ maxWidth: "580px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>🗺️ Bereket Diyarı — Dünya Haritası</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              İstediğin vadiye veya binaya tek tıkla hızlı seyahat et! (Kısayol: <strong>[M]</strong>)
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "10px" }}>
          {DESTINATIONS.map((d) => {
            const z = ZONES[d.id];
            if (!z) return null;
            const isHere = (state.currentZone || "farm") === d.id;
            const locked = d.id === "greenhouse" && !state.greenhouseRepaired;
            return (
              <button
                key={d.id}
                type="button"
                disabled={isHere || locked}
                onClick={() => {
                  onTravel(d.id, d.col, d.row, d.dir);
                  onClose();
                }}
                style={{
                  textAlign: "left",
                  background: isHere ? "rgba(206, 242, 200, 0.9)" : d.bg,
                  border: `2.5px solid ${isHere ? "#2f7d32" : "#8a5a32"}`,
                  borderRadius: "12px",
                  padding: "12px",
                  cursor: isHere || locked ? "default" : "pointer",
                  opacity: locked ? 0.58 : 1,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: "15px", color: "#362214" }}>
                  {z.emoji} {z.ad} {isHere ? "(Buradasın)" : locked ? "🔒" : ""}
                </div>
                <div style={{ fontSize: "11.5px", color: "#5e3e22", marginTop: "3px", fontWeight: 600 }}>
                  {locked ? "Önce çiftlikte 600 🪙 + 5 🪨 ile onar" : d.tag}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
