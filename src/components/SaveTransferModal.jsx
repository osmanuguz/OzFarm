import { useState } from "react";
import { SAVE_KEY, loadSavedState } from "../game/state";

function encodeSave(state) {
  const json = JSON.stringify(state);
  return btoa(unescape(encodeURIComponent(json)));
}

function decodeSave(code) {
  const json = decodeURIComponent(escape(atob(code.trim())));
  return JSON.parse(json);
}

export default function SaveTransferModal({ state, onClose, onImported }) {
  const [importText, setImportText] = useState("");
  const [status, setStatus] = useState("");

  async function handleCopy() {
    try {
      const code = encodeSave(state);
      await navigator.clipboard.writeText(code);
      setStatus("✅ Kayıt kodu panoya kopyalandı! Tablette veya başka cihazda yapıştırıp yükleyebilirsin.");
    } catch {
      setStatus("Kopyalama izni engellendi — kodu aşağıdaki kutudan seçip kopyalayabilirsin.");
    }
  }

  function handleImport() {
    try {
      const parsed = decodeSave(importText);
      if (!parsed || !Array.isArray(parsed.tiles)) {
        setStatus("❌ Geçersiz kayıt kodu. Lütfen tam kodu yapıştır.");
        return;
      }
      localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
      const migrated = loadSavedState();
      onImported(migrated);
      setStatus("✅ Çiftlik başarıyla yüklendi!");
      onClose();
    } catch {
      setStatus("❌ Kayıt kodu okunamadı. Eksik veya bozuk olabilir.");
    }
  }

  const exportPreview = encodeSave(state);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="wood-panel modal-box" style={{ maxWidth: "540px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "20px" }}>💾 PC ↔ Tablet Kayıt Aktarımı</h2>
            <div style={{ fontSize: "12.5px", color: "#6b4423", marginTop: "2px" }}>
              Çiftliğini tek bir kodla bilgisayar ve tablet arasında taşı!
            </div>
          </div>
          <button type="button" onClick={onClose} className="farm-btn">
            Kapat
          </button>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.68)",
            border: "2px solid #b58958",
            borderRadius: "10px",
            padding: "12px",
            marginBottom: "12px",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: "14px", marginBottom: "6px" }}>
            📤 1. Mevcut Çiftliğini Dışa Aktar
          </div>
          <textarea
            readOnly
            value={exportPreview}
            rows={3}
            onFocus={(e) => e.target.select()}
            style={{
              width: "100%",
              borderRadius: "8px",
              border: "1.5px solid #9c6b3b",
              padding: "6px",
              fontSize: "11px",
              fontFamily: "monospace",
              marginBottom: "8px",
              userSelect: "text",
              WebkitUserSelect: "text",
            }}
          />
          <button type="button" onClick={handleCopy} className="farm-btn farm-btn-gold">
            📋 Kayıt Kodunu Kopyala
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
          <div style={{ fontWeight: 800, fontSize: "14px", marginBottom: "6px" }}>
            📥 2. Başka Cihazdan Kayıt Kodu Yükle
          </div>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Kopyaladığın kayıt kodunu buraya yapıştır..."
            rows={3}
            style={{
              width: "100%",
              borderRadius: "8px",
              border: "1.5px solid #9c6b3b",
              padding: "6px",
              fontSize: "11px",
              fontFamily: "monospace",
              marginBottom: "8px",
              userSelect: "text",
              WebkitUserSelect: "text",
            }}
          />
          <button
            type="button"
            disabled={!importText.trim()}
            onClick={handleImport}
            className="farm-btn farm-btn-primary"
          >
            ✅ Çiftliği Bu Cihaza Yükle
          </button>
        </div>

        {status && (
          <div style={{ marginTop: "10px", fontSize: "12.5px", fontWeight: 700, color: "#4a2a12" }}>
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
