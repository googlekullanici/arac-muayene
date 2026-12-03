import React, { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { currentAdmin, logout } from "../auth";
import { getSettings, loadSettings, saveSettings, normalizeWhatsapp } from "../settings";
import { getRandevular, clearRandevular } from "../randevular";
import { BLUE, GOLD, GREEN, Logo } from "../theme";

export default function Admin() {
  const admin = currentAdmin();
  const navigate = useNavigate();
  const [s, setS] = useState(getSettings());
  const [saved, setSaved] = useState(false);
  const [randevular, setRandevular] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  useEffect(() => { Promise.all([loadSettings().then(setS), getRandevular().then(setRandevular)]).finally(() => setYukleniyor(false)); }, []);
  const temizle = async () => { if (window.confirm("Tüm randevu kayıtları silinsin mi?")) { await clearRandevular(); setRandevular([]); } };

  if (!admin) return <Navigate to="/login" replace />;

  const upd = (k) => (e) => { setS({ ...s, [k]: e.target.value }); setSaved(false); };
  const save = async (e) => {
    e.preventDefault();
    const wa = normalizeWhatsapp(s.whatsapp);
    if (!/^90\d{10}$/.test(wa)) { alert("WhatsApp numarası geçersiz. Örn: 0532 123 45 67 ya da 5321234567 yazın; otomatik 905321234567 olur."); return; }
    const kayit = await saveSettings({ ...s, whatsapp: wa });
    setS(kayit);
    setSaved(true);
  };
  const doLogout = () => { logout(); navigate("/login"); };

  const inp = { width: "100%", padding: "12px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, marginBottom: 6 };
  const lbl = { fontWeight: 700, fontSize: 14, color: "#2b3a4d", display: "block", marginBottom: 6, marginTop: 16 };

  return (
    <div style={{ minHeight: "100vh", background: "#f4f6f9" }}>
      {/* admin header */}
      <div style={{ background: BLUE, color: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Logo size={40} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 18 }}>Yönetim Paneli</div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>Giriş: <strong>{admin}</strong></div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <a href="/" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", borderRadius: 8, padding: "9px 16px", fontWeight: 700, fontSize: 13 }}>Siteyi Gör</a>
            <button onClick={doLogout} style={{ background: "#fff", color: BLUE, border: "none", borderRadius: 8, padding: "9px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Çıkış Yap</button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "34px 20px" }}>
        <div style={{ background: "#fff", borderRadius: 14, padding: 28, border: "1px solid #e8edf3", boxShadow: "0 4px 14px rgba(0,0,0,0.04)" }}>
          <h2 style={{ color: BLUE, fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>Site Ayarları</h2>
          <p style={{ color: "#8a97a5", fontSize: 13.5, margin: "0 0 10px" }}>Buradaki değişiklikler WhatsApp butonu ve İletişim sayfasına yansır.</p>
          <form onSubmit={save}>
            <label style={lbl}>WhatsApp Numarası</label>
            <input style={inp} value={s.whatsapp} onChange={upd("whatsapp")} placeholder="905xxxxxxxxx" />
            <div style={{ fontSize: 12, color: "#98a3b0", marginBottom: 4 }}>0 veya 90 ile uğraşma; 05321234567 ya da 5321234567 yazman yeter, kaydederken otomatik 905321234567 olur.</div>

            <label style={lbl}>Çağrı Merkezi Telefonu</label>
            <input style={inp} value={s.cagri} onChange={upd("cagri")} placeholder="0850 222 88 88" />

            <label style={lbl}>İletişim E-postası</label>
            <input style={inp} value={s.email} onChange={upd("email")} placeholder="info@ornek-muayene.com" />

            <label style={lbl}>Randevu Sayfası Yazısı 1</label>
            <textarea style={{ ...inp, minHeight: 70, resize: "vertical" }} value={s.yazi1} onChange={upd("yazi1")} placeholder="Birinci bilgi yazısı" />

            <label style={lbl}>Randevu Sayfası Yazısı 2</label>
            <textarea style={{ ...inp, minHeight: 70, resize: "vertical" }} value={s.yazi2} onChange={upd("yazi2")} placeholder="İkinci bilgi yazısı" />

            <label style={lbl}>Randevu Sayfası Yazısı 3</label>
            <textarea style={{ ...inp, minHeight: 70, resize: "vertical" }} value={s.yazi3} onChange={upd("yazi3")} placeholder="Üçüncü bilgi yazısı" />

            <label style={lbl}>Randevu Sayfası Yazısı 4</label>
            <textarea style={{ ...inp, minHeight: 70, resize: "vertical" }} value={s.yazi4} onChange={upd("yazi4")} placeholder="Dördüncü bilgi yazısı" />


            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22 }}>
              <button type="submit" style={{ background: GREEN, color: "#fff", border: "none", borderRadius: 8, padding: "13px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Kaydet</button>
              {saved && <span style={{ color: GREEN, fontWeight: 700, fontSize: 14 }}>✅ Kaydedildi</span>}
            </div>
          </form>
        </div>

        <div style={{ marginTop: 18, background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #e8edf3", boxShadow: "0 4px 14px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 style={{ color: BLUE, fontSize: 18, fontWeight: 800, margin: 0 }}>Randevular ({randevular.length})</h2>
            {randevular.length > 0 && (
              <button onClick={temizle} style={{ background: "#e04444", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Listeyi Temizle</button>
            )}
          </div>
          {yukleniyor ? (
            <p style={{ color: "#8a97a5", fontSize: 14, margin: 0 }}>Yükleniyor…</p>
          ) : randevular.length === 0 ? (
            <p style={{ color: "#8a97a5", fontSize: 14, margin: 0 }}>Henüz randevu oluşturulmadı.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                <thead>
                  <tr>
                    {["Ad Soyad", "Telefon", "Plaka", "Şehir", "Tarih / Saat"].map((h) => (
                      <th key={h} style={{ textAlign: "left", padding: "9px 10px", borderBottom: "2px solid #e8edf3", color: "#2b3a4d", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {randevular.map((r) => (
                    <tr key={r.id}>
                      <td style={{ padding: "9px 10px", borderBottom: "1px solid #eef2f6" }}>{r.ad}</td>
                      <td style={{ padding: "9px 10px", borderBottom: "1px solid #eef2f6" }}>{r.tel || "-"}</td>
                      <td style={{ padding: "9px 10px", borderBottom: "1px solid #eef2f6", fontWeight: 700 }}>{r.plaka}</td>
                      <td style={{ padding: "9px 10px", borderBottom: "1px solid #eef2f6" }}>{r.sehir}</td>
                      <td style={{ padding: "9px 10px", borderBottom: "1px solid #eef2f6", whiteSpace: "nowrap" }}>{r.tarih} {r.saat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div style={{ marginTop: 18, background: "#fff7ec", border: `1px solid ${GOLD}`, borderRadius: 12, padding: "16px 20px", fontSize: 13.5, color: "#6b5a3d" }}>
          <strong style={{ color: GOLD }}>Not:</strong> Bu demo panelde ayarlar yalnızca bu tarayıcıda saklanır (localStorage). Gerçek, çok kullanıcılı bir yönetim için verilerin sunucuda (backend + veritabanı) tutulması gerekir.
        </div>
      </div>
    </div>
  );
}
