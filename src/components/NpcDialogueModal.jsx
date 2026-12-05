import {
  ANIMAL_PRODUCTS,
  ARTISAN_RECIPES,
  CROPS,
  FISH_TYPES,
  FORAGE_ITEMS,
  MINERALS,
} from "../game/constants";
import { NPC_DEFS, getItemInfo } from "../game/npcs";

export default function NpcDialogueModal({
  npc,
  state,
  justFulfilled,
  onClose,
  onFulfillRequest,
  onGiveGift,
  onProposePartner,
}) {
  if (!npc) return null;
  const def = NPC_DEFS.find((d) => d.id === npc.id);
  if (!def) return null;

  const hearts = Math.min(5, Math.max(0, npc.friendship || 0));
  const req = npc.request && !npc.request.completed ? npc.request : null;
  const reqItem = req ? getItemInfo(req.itemId) : null;
  const playerHas = req ? state.produce[req.itemId] || 0 : 0;
  const canFulfill = Boolean(req && playerHas >= req.qty);

  // Diyalog metnini seç
  let dialogueText = "";
  if (justFulfilled) {
    dialogueText = def.tesekkur;
  } else if (req && def.istekMetinleri?.[req.itemId]) {
    dialogueText = def.istekMetinleri[req.itemId];
  } else if (state.weather === "yagmurlu") {
    dialogueText = def.yagmurSohbeti;
  } else {
    dialogueText = def.sohbetler[(state.day + hearts) % def.sohbetler.length];
  }

  // Hediye verilebilecek elde bulunan ürünler
  const giftableItems = [
    ...Object.values(CROPS),
    ...Object.values(ANIMAL_PRODUCTS),
    ...Object.values(FISH_TYPES),
    ...Object.values(MINERALS),
    ...Object.values(FORAGE_ITEMS),
    ...Object.values(ARTISAN_RECIPES),
  ].filter((item) => (state.produce[item.id] || 0) > 0);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="wood-panel modal-box"
        style={{ maxWidth: "540px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Üst Profil */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: def.kiyafetRenk,
                border: "3px solid #6b3e1f",
                display: "grid",
                placeItems: "center",
                fontSize: "30px",
                boxShadow: "inset 0 2px 6px rgba(0,0,0,0.2)",
              }}
            >
              {def.emoji}
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: "20px" }}>{def.ad}</h2>
              <div style={{ fontSize: "12.5px", color: "#6b4423", fontWeight: 700 }}>
                {def.rol}
              </div>
              <div style={{ fontSize: "14px", marginTop: "2px", letterSpacing: "2px" }}>
                {"❤️".repeat(hearts)}
                {"🤍".repeat(5 - hearts)}
                {state.partnerId === npc.id && (
                  <span style={{ marginLeft: "6px", fontSize: "11.5px", letterSpacing: 0, color: "#b82d5e", fontWeight: 800 }}>
                    💍 Çiftlik Ortağın
                  </span>
                )}
              </div>
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        {/* Konuşma Balonu */}
        <div
          style={{
            background: "rgba(255, 252, 242, 0.92)",
            border: "2.5px solid #9c6b3b",
            borderRadius: "12px",
            padding: "14px 16px",
            fontSize: "14.5px",
            lineHeight: 1.6,
            marginBottom: "14px",
            fontStyle: "italic",
          }}
        >
          “{dialogueText}”
        </div>

        {/* Aktif Komşu İsteği */}
        {req && reqItem && (
          <div
            style={{
              background: "rgba(255, 243, 196, 0.9)",
              border: "2.5px solid #c99124",
              borderRadius: "12px",
              padding: "13px 15px",
              marginBottom: "14px",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: "14px", color: "#7a4408", marginBottom: "6px" }}>
              ❗ Komşu İsteği
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <div style={{ fontSize: "13.5px" }}>
                <div>
                  İstenen:{" "}
                  <strong>
                    {req.qty}× {reqItem.emoji} {reqItem.ad}
                  </strong>{" "}
                  <span style={{ color: canFulfill ? "#1f7a38" : "#a62424", fontWeight: 700 }}>
                    (Çantanda: {playerHas}/{req.qty})
                  </span>
                </div>
                <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "3px" }}>
                  Ödül: <strong>+{req.rewardGold} 🪙</strong> • <strong>+{req.rewardXp} XP</strong> •{" "}
                  <strong>+1 ❤️</strong>
                </div>
              </div>

              <button
                type="button"
                disabled={!canFulfill}
                onClick={() => onFulfillRequest(npc.id)}
                className="farm-btn farm-btn-primary"
              >
                🎁 Teslim Et
              </button>
            </div>
          </div>
        )}

        {/* 5 Kalpte Çiftlik Ortağı Teklifi */}
        {hearts >= 5 && !state.partnerId && onProposePartner && (
          <div
            style={{
              background: "linear-gradient(90deg, rgba(255,224,238,0.92), rgba(255,244,204,0.92))",
              border: "2.5px solid #d45d8c",
              borderRadius: "12px",
              padding: "11px 14px",
              marginBottom: "12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#6b1f3d" }}>
              💍 5 kalbe ulaştın! {def.ad} evine taşınıp her sabah kahvaltı hazırlasın ve tarlalarına yardım etsin!
            </div>
            <button
              type="button"
              disabled={state.gold < 500}
              onClick={() => onProposePartner(npc.id)}
              className="farm-btn farm-btn-gold"
            >
              💍 Vadi Yüzüğü Ver (500 🪙)
            </button>
          </div>
        )}

        {/* İsteğe Bağlı Hediye Ver */}
        {giftableItems.length > 0 && (
          <div
            style={{
              background: "rgba(255, 255, 255, 0.55)",
              border: "2px solid #b58958",
              borderRadius: "10px",
              padding: "10px 12px",
            }}
          >
            <div style={{ fontSize: "12.5px", fontWeight: 800, marginBottom: "8px", color: "#5e3e22" }}>
              💐 Hediye Ver (Arkadaşlık +1 ❤️)
            </div>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {giftableItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onGiveGift(npc.id, item.id)}
                  className="farm-btn"
                  style={{ padding: "5px 9px", fontSize: "12px" }}
                >
                  {item.emoji} {item.ad} ({state.produce[item.id]})
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
