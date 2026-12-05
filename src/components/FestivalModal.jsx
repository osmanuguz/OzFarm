import { useEffect, useState } from "react";
import {
  ANIMAL_PRODUCTS,
  ARTISAN_RECIPES,
  COOKING_RECIPES,
  CROPS,
  FISH_TYPES,
  FORAGE_ITEMS,
  MINERALS,
} from "../game/constants";
import { sfx } from "../game/sound";

const ICONS = ["🌾", "🍓", "🎃", "🍈", "🍯", "🦪", "💎"];

export default function FestivalModal({ state, onClose, onFinishContest }) {
  const [mode, setMode] = useState("choose"); // choose | exhibit | rush | done
  const [result, setResult] = useState(null);

  // Hızlı Hasat mini oyunu state'leri
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50, emoji: "🍈" });

  useEffect(() => {
    if (mode !== "rush") return;
    if (timeLeft <= 0) {
      const gold = score >= 12 ? 350 : score >= 7 ? 200 : 100;
      const xp = score >= 12 ? 70 : score >= 7 ? 40 : 20;
      const wonTrophy = score >= 12;
      const rank = score >= 12 ? "🥇 Şampiyon!" : score >= 7 ? "🥈 İkincilik!" : "🥉 Katılım Ödülü";
      sfx.quest();
      const res = { rank, gold, xp, wonTrophy, detail: `15 saniyede ${score} altın ürün topladın!` };
      setResult(res);
      setMode("done");
      onFinishContest(res);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [mode, score, timeLeft, onFinishContest]);

  const exhibitItems = [
    ...Object.values(CROPS),
    ...Object.values(ANIMAL_PRODUCTS),
    ...Object.values(FISH_TYPES),
    ...Object.values(ARTISAN_RECIPES),
    ...Object.values(COOKING_RECIPES),
    ...Object.values(MINERALS),
    ...Object.values(FORAGE_ITEMS),
  ].filter((i) => (state.produce[i.id] || 0) > 0);

  function submitExhibit(item) {
    const pts = Math.min(100, Math.round((item.satisFiyat || 40) / 4.5) + 18);
    const gold = pts >= 80 ? 450 : pts >= 50 ? 250 : 120;
    const xp = pts >= 80 ? 80 : pts >= 50 ? 45 : 25;
    const wonTrophy = pts >= 80;
    const rank = pts >= 80 ? "🥇 1. Lik Kupası!" : pts >= 50 ? "🥈 2. Lik Ödülü!" : "🥉 3. Lük Ödülü";
    sfx.quest();
    const res = {
      rank,
      gold,
      xp,
      wonTrophy,
      detail: `Jüri ${item.emoji} ${item.ad} ürününe ${pts}/100 puan verdi!`,
    };
    setResult(res);
    setMode("done");
    onFinishContest(res);
  }

  function startRush() {
    setScore(0);
    setTimeLeft(15);
    setTargetPos({
      x: 15 + Math.random() * 70,
      y: 20 + Math.random() * 60,
      emoji: ICONS[Math.floor(Math.random() * ICONS.length)],
    });
    setMode("rush");
  }

  function hitTarget() {
    sfx.coin();
    setScore((s) => s + 1);
    setTargetPos({
      x: 12 + Math.random() * 76,
      y: 16 + Math.random() * 68,
      emoji: ICONS[Math.floor(Math.random() * ICONS.length)],
    });
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" style={{ maxWidth: "540px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>🎊 Bereket Festivali Yarışması</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Kazanılan Kupalar: <strong>🏆 {state.trophies || 0}</strong>
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        {state.festivalDoneToday && mode === "choose" && (
          <div style={{ padding: "18px", textAlign: "center", fontWeight: 700, color: "#5c3b0e" }}>
            🏆 Bugünün festival yarışmasına zaten katıldın! Bir sonraki mevsimin 7. gününde tekrar görüşürüz!
          </div>
        )}

        {!state.festivalDoneToday && mode === "choose" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                background: "rgba(255,255,255,0.68)",
                border: "2px solid #b58958",
                borderRadius: "10px",
                padding: "12px",
              }}
            >
              <div style={{ fontWeight: 800, fontSize: "15px" }}>🧺 En İyi Ürün Sergisi</div>
              <div style={{ fontSize: "12.5px", color: "#5e3e22", margin: "4px 0 10px" }}>
                Çantandaki en kaliteli ürününü köy jürisine sergile (ürün harcanmaz!), yüksek puan alırsan 🏆 Kupa + 450 🪙 kazan!
              </div>
              <button
                type="button"
                disabled={exhibitItems.length === 0}
                onClick={() => setMode("exhibit")}
                className="farm-btn farm-btn-gold"
              >
                {exhibitItems.length === 0 ? "Çantanda Ürün Yok" : "🧺 Ürün Seç & Sergile"}
              </button>
            </div>

            <div
              style={{
                background: "rgba(255,255,255,0.68)",
                border: "2px solid #b58958",
                borderRadius: "10px",
                padding: "12px",
              }}
            >
              <div style={{ fontWeight: 800, fontSize: "15px" }}>⚡ 15 Saniyelik Hızlı Hasat Şenliği</div>
              <div style={{ fontSize: "12.5px", color: "#5e3e22", margin: "4px 0 10px" }}>
                Ekranda beliren şenlik ürünlerine 15 saniyede en az 12 kez tıkla, 🏆 Kupa + 350 🪙 kazan!
              </div>
              <button type="button" onClick={startRush} className="farm-btn farm-btn-primary">
                ⚡ Yarışmayı Başlat
              </button>
            </div>
          </div>
        )}

        {mode === "exhibit" && (
          <div>
            <div style={{ fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
              Jüriye göstermek istediğin ürünü seç:
            </div>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {exhibitItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => submitExhibit(item)}
                  className="farm-btn"
                >
                  {item.emoji} {item.ad} ({item.satisFiyat} 🪙)
                </button>
              ))}
            </div>
          </div>
        )}

        {mode === "rush" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, marginBottom: "8px" }}>
              <span>⏱️ Kalan: {timeLeft} sn</span>
              <span>⭐ Puan: {score}</span>
            </div>
            <div
              style={{
                position: "relative",
                height: "240px",
                borderRadius: "12px",
                background: "linear-gradient(180deg, #5ea846 0%, #3e7a2c 100%)",
                border: "3px solid #6b3e1f",
                overflow: "hidden",
              }}
            >
              <button
                type="button"
                onClick={hitTarget}
                style={{
                  position: "absolute",
                  left: `${targetPos.x}%`,
                  top: `${targetPos.y}%`,
                  transform: "translate(-50%, -50%)",
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  border: "3px solid #ffe066",
                  background: "rgba(255, 248, 214, 0.95)",
                  fontSize: "28px",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
                }}
              >
                {targetPos.emoji}
              </button>
            </div>
          </div>
        )}

        {mode === "done" && result && (
          <div style={{ textAlign: "center", padding: "14px 8px" }}>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#7a4408" }}>{result.rank}</div>
            <div style={{ fontSize: "14px", margin: "8px 0" }}>{result.detail}</div>
            <div style={{ fontWeight: 800, fontSize: "15px", color: "#2b6e2e", marginBottom: "14px" }}>
              Ödül: +{result.gold} 🪙 • +{result.xp} XP {result.wonTrophy ? "• +1 🏆 Kupa!" : ""}
            </div>
            <button type="button" onClick={onClose} className="farm-btn farm-btn-gold">
              Harika!
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
