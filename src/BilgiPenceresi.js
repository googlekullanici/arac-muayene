import React from "react";
import { BLUE } from "./theme";

// Randevu ekranında tarihe tıklayınca açılan bilgilendirme penceresi.
// Yazılar admin panelinden gelir (yazilar prop'u olarak).
export default function BilgiPenceresi({ acik, yazilar, onKapat }) {
  if (!acik) return null;
  const liste = (yazilar || []).filter(Boolean);
  return (
    <div onClick={onKapat} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 4000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 14, padding: "24px 26px", maxWidth: 440, width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
        <h3 style={{ color: BLUE, fontSize: 18, fontWeight: 800, margin: "0 0 14px" }}>Bilgilendirme</h3>
        {liste.map((y, i) => (
          <p key={i} style={{ margin: i < liste.length - 1 ? "0 0 12px" : 0, fontSize: 14.5, lineHeight: 1.6, color: "#33465a" }}>{y}</p>
        ))}
        <button type="button" onClick={onKapat} style={{ marginTop: 18, width: "100%", background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Tamam</button>
      </div>
    </div>
  );
}
