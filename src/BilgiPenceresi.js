import React from "react";
import { BLUE } from "./theme";

const LOGO_SRC = (process.env.PUBLIC_URL || "") + "/logo.png";

// Pencere başlığı - istediğin gibi değiştirebilirsin:
const PENCERE_BASLIK = "https://dijital.gib.gov.tr";

// Logo rozeti çapı (px). Büyütmek/küçültmek için bunu değiştir; dışarı taşma otomatik ayarlanır.
const LOGO_BOYUT = 160;
const LOGO_TASMA = Math.round(LOGO_BOYUT * 0.55); // pencerenin dışına taşma miktarı

// "Randevu Oluştur"a basınca ekranın ortasında açılan bilgi penceresi.
// Sol üst köşede yarısı dışarı taşan logo rozeti, başlık çubuğu, girilen plaka,
// admin'in 4 cümlesi ve WhatsApp butonu.
export default function BilgiPenceresi({ acik, yazilar, onKapat, whatsapp, plaka }) {
  if (!acik) return null;
  const liste = (yazilar || []).filter(Boolean);
  const wa = (whatsapp || "").replace(/[^0-9]/g, "");
  const waLink = `https://wa.me/${wa}?text=${encodeURIComponent("Merhaba, araç muayene randevusu hakkında bilgi almak istiyorum.")}`;

  return (
    <div onClick={onKapat}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 4000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ position: "relative", background: "#fff", borderRadius: 14, maxWidth: 580, width: "100%", boxShadow: "0 24px 70px rgba(0,0,0,0.28)", border: `2px solid ${BLUE}`, borderTopWidth: 7 }}>

        {/* Sol üst köşe logo rozeti (yarısı dışarıda) */}
        <div data-logo-badge
          style={{ position: "absolute", top: -LOGO_TASMA, left: -LOGO_TASMA, width: LOGO_BOYUT, height: LOGO_BOYUT, borderRadius: "50%", background: "#fff", border: `2px solid ${BLUE}`, boxShadow: "0 6px 18px rgba(0,0,0,0.18)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", zIndex: 2 }}>
          <img src={LOGO_SRC} alt="logo" style={{ width: Math.round(LOGO_BOYUT * 0.72), height: Math.round(LOGO_BOYUT * 0.72), objectFit: "contain" }}
            onError={(e) => { const b = e.currentTarget.parentElement; if (b) b.style.display = "none"; }} />
        </div>

        {/* Başlık çubuğu */}
        <div style={{ display: "flex", alignItems: "center", padding: "12px 16px", paddingLeft: Math.max(16, LOGO_BOYUT - LOGO_TASMA + 14), borderBottom: "1px solid #e8edf3", background: "#f7f9fc", borderTopLeftRadius: 12, borderTopRightRadius: 12 }}>
          <span style={{ fontWeight: 800, color: BLUE, fontSize: 16 }}>{PENCERE_BASLIK}</span>
          <button type="button" onClick={onKapat} aria-label="Kapat"
            style={{ marginLeft: "auto", background: "none", border: "none", fontSize: 26, lineHeight: 1, color: "#9aa6b2", cursor: "pointer" }}>
            ×
          </button>
        </div>

        {/* İçerik */}
        <div style={{ padding: "24px 28px" }}>
          {/* Girilen plaka - dikdörtgen */}
          {plaka && (
            <div style={{ border: `2px solid ${BLUE}`, borderRadius: 8, padding: "12px 16px", textAlign: "center", fontWeight: 800, fontSize: 20, letterSpacing: 1.5, color: BLUE, marginBottom: 20 }}>
              {plaka}
            </div>
          )}

          {/* Admin'in 4 cümlesi */}
          {liste.map((y, i) => (
            <p key={i} style={{ margin: i < liste.length - 1 ? "0 0 14px" : 0, fontSize: 15, lineHeight: 1.65, color: "#33465a" }}>{y}</p>
          ))}

          {/* WhatsApp */}
          {wa && (
            <a href={waLink} target="_blank" rel="noopener noreferrer"
              style={{ marginTop: 24, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, background: "#25D366", color: "#fff", borderRadius: 10, padding: "14px", fontWeight: 700, fontSize: 15.5, textDecoration: "none" }}>
              <svg width="22" height="22" viewBox="0 0 32 32" fill="#fff" aria-hidden="true">
                <path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.4 2 7.8L.3 31.6l8.1-2.1c2.3 1.2 4.9 1.9 7.6 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4zm0 28.3c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5a12.7 12.7 0 01-2-6.9C2.9 8.6 8.8 2.8 16 2.8s13.1 5.8 13.1 13.1S23.2 28.7 16 28.7zm7.2-9.8c-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.9-2.2-1.3-3-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.3 0 1.9 1.4 3.8 1.6 4.1.2.3 2.8 4.3 6.8 6 .9.4 1.7.6 2.2.8.9.3 1.8.3 2.4.2.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.1-.3-.2-.7-.4z"/>
              </svg>
              WhatsApp ile İletişim
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
