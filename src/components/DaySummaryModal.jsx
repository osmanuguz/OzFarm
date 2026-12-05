export default function DaySummaryModal({ summary, onContinue }) {
  if (!summary) return null;

  const havaEtiketi =
    summary.weather === "yagmurlu"
      ? "🌧️ Yağmurlu (Tarlalar otomatik sulandı!)"
      : summary.weather === "bulutlu"
        ? "⛅ Parçalı Bulutlu"
        : "☀️ Güneşli";

  return (
    <div className="modal-backdrop">
      <div className="wood-panel modal-box" style={{ maxWidth: "480px", textAlign: "center" }}>
        <div style={{ fontSize: "34px", marginBottom: "4px" }}>🌅</div>
        <h2 style={{ margin: "0 0 4px", fontSize: "22px" }}>
          Gün {summary.day} — {summary.season}
        </h2>
        <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#5e3e22", marginBottom: "14px" }}>
          {havaEtiketi}
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.65)",
            border: "2px solid #b58958",
            borderRadius: "10px",
            padding: "14px",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "7px",
            fontSize: "13.5px",
            marginBottom: "16px",
          }}
        >
          <div>🌱 Büyüyen Mahsul: <strong>{summary.grownCount}</strong> (Hasada Hazır: <strong>{summary.readyCount}</strong>)</div>
          {summary.sprinklerWatered > 0 && (
            <div>💦 Fıskiyeler <strong>{summary.sprinklerWatered}</strong> kareyi otomatik suladı!</div>
          )}
          {summary.animalProductsReady > 0 && (
            <div>🥚 Hayvanların taze ürün bıraktı ({summary.animalProductsReady} hayvan).</div>
          )}
          {summary.activeRequestsCount > 0 && (
            <div>🏡 <strong>{summary.activeRequestsCount}</strong> komşun çiftliğe uğradı! (Üstünde <strong>❗</strong> olanlarla konuş)</div>
          )}
          {summary.binEarned > 0 && (
            <div>📦 Nakliye Sandığı Kazancı: <strong>+{summary.binEarned} 🪙</strong> ({summary.binCount} ürün)</div>
          )}
          <div>
            🔥 Bugünün Primli Mahsulü:{" "}
            <strong>
              {summary.bonusCrop?.emoji} {summary.bonusCrop?.ad} (+%35)
            </strong>
          </div>
          {summary.newlyCompleted?.length > 0 && (
            <div style={{ color: "#1d6b26", fontWeight: 700 }}>
              🏆 Görev Tamamlandı: {summary.newlyCompleted.map((q) => `${q.baslik} (+${q.odul} 🪙)`).join(", ")}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onContinue}
          className="farm-btn farm-btn-primary"
          style={{ width: "100%", padding: "11px", fontSize: "15px" }}
        >
          Güne Başla!
        </button>
      </div>
    </div>
  );
}
