import { useState } from "react";
import { SEASONS } from "../game/constants";

const SHIRT_COLORS = [
  { id: "#d9534f", ad: "Kırmızı" },
  { id: "#2e8b57", ad: "Zümrüt" },
  { id: "#2b6cb0", ad: "Deniz" },
  { id: "#d9822b", ad: "Kehribar" },
  { id: "#7c5cbf", ad: "Lavanta" },
];

export default function StartScreen({ hasSave, savedState, onContinue, onStartNew }) {
  const [name, setName] = useState(savedState?.farmerName || "Çiftçi");
  const [shirt, setShirt] = useState(savedState?.shirtColor || "#d9534f");
  const [withMusic, setWithMusic] = useState(true);

  const seasonName = SEASONS[savedState?.seasonIndex || 0]?.ad || "İlkbahar";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background:
          "radial-gradient(circle at 50% 35%, rgba(28, 42, 24, 0.42) 0%, rgba(16, 22, 14, 0.82) 100%)",
        backdropFilter: "blur(3px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        className="wood-panel"
        style={{
          width: "100%",
          maxWidth: "480px",
          padding: "26px 24px 22px",
          textAlign: "center",
          boxShadow: "0 18px 48px rgba(0, 0, 0, 0.55), inset 0 2px 0 rgba(255,255,255,0.65)",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "linear-gradient(180deg, #6b3e1f 0%, #4d2a12 100%)",
            color: "#ffe680",
            padding: "6px 18px",
            borderRadius: "999px",
            fontSize: "12px",
            fontWeight: 800,
            letterSpacing: "1.4px",
            marginBottom: "8px",
            border: "2px solid #c99142",
          }}
        >
          🌾 BEREKET VADİSİ
        </div>

        <h1
          style={{
            margin: "0 0 6px",
            fontSize: "36px",
            lineHeight: 1.08,
            color: "#45240e",
            textShadow: "0 2px 0 rgba(255,255,255,0.65)",
          }}
        >
          OzFarm
        </h1>

        <p style={{ margin: "0 0 16px", fontSize: "13.5px", color: "#613c1f", fontWeight: 600 }}>
          Toprağını ek, 3 farklı vadiyi keşfet, maden kaz, balık tut ve köyün en bereketli çiftliğini kur!
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "6px",
            flexWrap: "wrap",
            marginBottom: "18px",
            fontSize: "11.5px",
            fontWeight: 700,
            color: "#4f2f16",
          }}
        >
          <span style={{ background: "rgba(255,255,255,0.58)", padding: "4px 9px", borderRadius: "999px" }}>
            🏡 3 Vadi & Pazaryeri
          </span>
          <span style={{ background: "rgba(255,255,255,0.58)", padding: "4px 9px", borderRadius: "999px" }}>
            ⛏️ Maden & 🎣 Balık
          </span>
          <span style={{ background: "rgba(255,255,255,0.58)", padding: "4px 9px", borderRadius: "999px" }}>
            🐾 Sadık Karabaş
          </span>
        </div>

        {hasSave && savedState && (
          <div style={{ marginBottom: "14px" }}>
            <button
              type="button"
              onClick={() => onContinue(withMusic)}
              className="farm-btn farm-btn-primary"
              style={{ width: "100%", padding: "12px 16px", fontSize: "15.5px" }}
            >
              ▶️ Çiftliğe Devam Et
              <div style={{ fontSize: "11.5px", fontWeight: 600, opacity: 0.92, marginTop: "2px" }}>
                {savedState.farmerName || "Çiftçi"} • Gün {savedState.day} ({seasonName}) • Seviye{" "}
                {savedState.level} • {savedState.gold} 🪙
              </div>
            </button>
          </div>
        )}

        {/* Karakter Özelleştirme Kutusu */}
        <div
          style={{
            background: "rgba(255, 252, 240, 0.72)",
            border: "2px solid #b58958",
            borderRadius: "12px",
            padding: "12px 14px",
            marginBottom: "14px",
            textAlign: "left",
          }}
        >
          <div style={{ fontSize: "12px", fontWeight: 800, color: "#5c391c", marginBottom: "6px" }}>
            🧑‍🌾 Çiftçi Adı & Kıyafet Rengi
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="text"
              maxLength={18}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Çiftçi adını yaz..."
              style={{
                flex: "1 1 150px",
                padding: "7px 10px",
                borderRadius: "8px",
                border: "2px solid #9c6b3b",
                background: "#fffdf7",
                fontSize: "13px",
                fontWeight: 700,
                color: "#362214",
                outline: "none",
              }}
            />
            <div style={{ display: "flex", gap: "6px" }}>
              {SHIRT_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  title={c.ad}
                  onClick={() => setShirt(c.id)}
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: c.id,
                    border: shirt === c.id ? "3px solid #362214" : "2px solid rgba(255,255,255,0.85)",
                    cursor: "pointer",
                    transform: shirt === c.id ? "scale(1.15)" : "scale(1)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartNew(name.trim() || "Çiftçi", shirt, withMusic)}
          className={`farm-btn ${hasSave ? "" : "farm-btn-gold"}`}
          style={{ width: "100%", padding: "10px 14px", fontSize: "14px" }}
        >
          {hasSave ? "🌱 Yeni Çiftlik Başlat" : "🌾 Çiftliğe Başla"}
        </button>

        <label
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "12px",
            fontSize: "12px",
            fontWeight: 700,
            color: "#5c391c",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            checked={withMusic}
            onChange={(e) => setWithMusic(e.target.checked)}
          />
          🎵 Vadi müziğiyle başla
        </label>
      </div>
    </div>
  );
}
