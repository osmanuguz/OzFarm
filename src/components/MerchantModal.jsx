import { MERCHANT_DEALS } from "../game/constants";

export default function MerchantModal({ state, onClose, onBuyDeal }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" style={{ maxWidth: "560px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>🐪 Gezgin Tüccar Arabası</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Altının: <strong>{state.gold} 🪙</strong> • Her 5 günde bir nadir fırsatlarla vadiye uğrar!
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {MERCHANT_DEALS.map((deal) => (
            <div
              key={deal.id}
              style={{
                background: "rgba(255, 248, 232, 0.85)",
                border: "2px solid #8a4fa8",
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
                <div style={{ fontWeight: 800, fontSize: "14.5px", color: "#4a1e61" }}>
                  {deal.emoji} {deal.ad}
                </div>
                <div style={{ fontSize: "12px", color: "#5e3e22", marginTop: "2px" }}>{deal.aciklama}</div>
              </div>
              <button
                type="button"
                disabled={state.gold < deal.fiyat}
                onClick={() => onBuyDeal(deal.id)}
                className="farm-btn farm-btn-gold"
              >
                Al ({deal.fiyat} 🪙)
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
