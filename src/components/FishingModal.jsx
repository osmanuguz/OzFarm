import { useEffect, useRef, useState } from "react";
import { FISH_TYPES } from "../game/constants";
import { sfx } from "../game/sound";

function pickRandomFish() {
  const r = Math.random();
  if (r < 0.36) return FISH_TYPES.alabalik;
  if (r < 0.64) return FISH_TYPES.sazan;
  if (r < 0.82) return FISH_TYPES.levrek;
  if (r < 0.94) return FISH_TYPES.istakoz;
  return FISH_TYPES.yayin;
}

export default function FishingModal({ energy, onClose, onCatch, onMiss }) {
  const [phase, setPhase] = useState("idle"); // idle | waiting | biting | result
  const [targetFish, setTargetFish] = useState(null);
  const [cursor, setCursor] = useState(10); // 0..100
  const [zoneStart, setZoneStart] = useState(35);
  const [zoneWidth, setZoneWidth] = useState(26);
  const [lastResult, setLastResult] = useState(null);

  const dirRef = useRef(1);
  const cursorRef = useRef(10);

  function castLine() {
    if (energy < 4) {
      sfx.error();
      setLastResult({ ok: false, text: "Enerjin yetersiz (en az 4 ⚡ gerekir)." });
      setPhase("result");
      return;
    }
    sfx.splash();
    setLastResult(null);
    setPhase("waiting");
  }

  // Bekleme süresi -> balık vurur
  useEffect(() => {
    if (phase !== "waiting") return;
    const waitMs = 900 + Math.random() * 1400;
    const timer = setTimeout(() => {
      const fish = pickRandomFish();
      const width = Math.max(16, 34 - fish.zorluk * 3.5);
      const start = 12 + Math.random() * (76 - width);
      setTargetFish(fish);
      setZoneStart(start);
      setZoneWidth(width);
      cursorRef.current = 5;
      dirRef.current = 1;
      setCursor(5);
      sfx.heart();
      setPhase("biting");
    }, waitMs);
    return () => clearTimeout(timer);
  }, [phase]);

  // Çubuk hareketi
  useEffect(() => {
    if (phase !== "biting" || !targetFish) return;
    let rafId = 0;
    let last = performance.now();
    const speed = 78 + targetFish.zorluk * 24;

    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let next = cursorRef.current + dirRef.current * speed * dt;
      if (next >= 98) {
        next = 98;
        dirRef.current = -1;
      } else if (next <= 2) {
        next = 2;
        dirRef.current = 1;
      }
      cursorRef.current = next;
      setCursor(next);
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase, targetFish]);

  function attemptPull() {
    if (phase !== "biting" || !targetFish) return;
    const pos = cursorRef.current;
    const hit = pos >= zoneStart && pos <= zoneStart + zoneWidth;
    if (hit) {
      sfx.harvest();
      onCatch(targetFish);
      setLastResult({
        ok: true,
        text: `Harika! ${targetFish.emoji} ${targetFish.ad} yakaladın! (+${targetFish.xp} XP, Değer: ${targetFish.satisFiyat} 🪙)`,
      });
    } else {
      sfx.error();
      onMiss();
      setLastResult({
        ok: false,
        text: `${targetFish.emoji} Balık oltadan kurtuldu! Yeşil bölgede tekrar dene.`,
      });
    }
    setPhase("result");
  }

  // Space ile hızlı çekme/atma
  useEffect(() => {
    function onKey(e) {
      if (e.key === " ") {
        e.preventDefault();
        if (phase === "biting") attemptPull();
        else if (phase === "idle" || phase === "result") castLine();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="wood-panel modal-box"
        style={{ maxWidth: "480px", textAlign: "center" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <h2 style={{ margin: 0, fontSize: "20px" }}>🎣 Balıkçı İskelesi</h2>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <p style={{ margin: "0 0 14px", fontSize: "13px", color: "#5e3e22" }}>
          Oltanı gölete at; balık vurduğunda hareketli gösterge <strong>yeşil bölgedeyken</strong> Space'e veya{" "}
          <strong>ÇEK!</strong> butonuna bas. (Her atış: 4 ⚡)
        </p>

        <div
          style={{
            background: "linear-gradient(180deg, #3ba0e0 0%, #2471a3 100%)",
            border: "3px solid #5c3618",
            borderRadius: "12px",
            padding: "20px 16px",
            color: "#ffffff",
            marginBottom: "16px",
          }}
        >
          {phase === "idle" && (
            <div style={{ fontSize: "15px", fontWeight: 700 }}>
              🌊 Gölet sakin görünüyor. Oltanı atmaya hazır mısın?
            </div>
          )}

          {phase === "waiting" && (
            <div style={{ fontSize: "16px", fontWeight: 800 }}>
              ⏳ Oltan suda... Balık bekleniyor...
            </div>
          )}

          {phase === "biting" && targetFish && (
            <div>
              <div style={{ fontSize: "16px", fontWeight: 800, marginBottom: "12px", color: "#ffe066" }}>
                ❗ BALIK VURDU! ({targetFish.nadirlik})
              </div>
              <div
                style={{
                  position: "relative",
                  height: "28px",
                  background: "rgba(15, 32, 46, 0.72)",
                  borderRadius: "999px",
                  border: "2px solid #fff",
                  overflow: "hidden",
                }}
              >
                {/* Yeşil hedef bölge */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${zoneStart}%`,
                    width: `${zoneWidth}%`,
                    background: "rgba(94, 214, 96, 0.85)",
                  }}
                />
                {/* Hareketli işaretçi */}
                <div
                  style={{
                    position: "absolute",
                    top: "2px",
                    bottom: "2px",
                    left: `calc(${cursor}% - 5px)`,
                    width: "10px",
                    borderRadius: "5px",
                    background: "#ffe066",
                    boxShadow: "0 0 8px #fff",
                  }}
                />
              </div>
            </div>
          )}

          {phase === "result" && lastResult && (
            <div
              style={{
                fontSize: "14.5px",
                fontWeight: 800,
                color: lastResult.ok ? "#d4ffcf" : "#ffd2d2",
              }}
            >
              {lastResult.text}
            </div>
          )}
        </div>

        {phase === "biting" ? (
          <button
            type="button"
            onClick={attemptPull}
            className="farm-btn farm-btn-gold"
            style={{ width: "100%", padding: "12px", fontSize: "16px" }}
          >
            🎣 ŞİMDİ ÇEK! [Space]
          </button>
        ) : (
          <button
            type="button"
            disabled={phase === "waiting"}
            onClick={castLine}
            className="farm-btn farm-btn-primary"
            style={{ width: "100%", padding: "12px", fontSize: "15px" }}
          >
            {phase === "waiting" ? "Bekleniyor..." : "🎣 Oltayı At (4 ⚡)"}
          </button>
        )}
      </div>
    </div>
  );
}
