import React from "react";
import { BLUE } from "./theme";

// "Randevu Oluştur"a tıklayınca ekranın ortasında açılan bilgilendirme penceresi.
// Yazılar admin panelinden gelir. onOnayla verilirse "Randevu Oluştur" onay butonu gösterilir.
export default function BilgiPenceresi({ acik, yazilar, onKapat, onOnayla, kaydediliyor }) {
  if (!acik) return null;
  const liste = (yazilar || []).filter(Boolean);
  return (
    <div onClick={kaydediliyor ? undefined : onKapat}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 4000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ background: "#fff", borderRadius: 14, padding: "26px 28px", maxWidth: 460, width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
        <h3 style={{ color: BLUE, fontSize: 19, fontWeight: 800, margin: "0 0 16px" }}>Bilgilendirme</h3>
        {liste.map((y, i) => (
          <p key={i} style={{ margin: i < liste.length - 1 ? "0 0 12px" : 0, fontSize: 14.5, lineHeight: 1.6, color: "#33465a" }}>{y}</p>
        ))}
        {onOnayla ? (
          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            <button type="button" onClick={onKapat} disabled={kaydediliyor}
              style={{ flex: "0 0 auto", background: "#eef2f6", color: "#55657a", border: "none", borderRadius: 8, padding: "12px 20px", fontWeight: 700, fontSize: 14.5, cursor: kaydediliyor ? "default" : "pointer" }}>
              Vazgeç
            </button>
            <button type="button" onClick={onOnayla} disabled={kaydediliyor}
              style={{ flex: 1, background: kaydediliyor ? "#9bb4d1" : BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontWeight: 700, fontSize: 15, cursor: kaydediliyor ? "wait" : "pointer" }}>
              {kaydediliyor ? "Oluşturuluyor..." : "Randevu Oluştur"}
            </button>
          </div>
        ) : (
          <button type="button" onClick={onKapat}
            style={{ marginTop: 20, width: "100%", background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
            Tamam
          </button>
        )}
      </div>
    </div>
  );
}
