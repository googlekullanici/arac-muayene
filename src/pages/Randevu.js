import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../Layout";
import CityInput from "../CityInput";
import { BLUE, GOLD, GREEN, CREAM, PageBanner, nearestStation, isValidPlate } from "../theme";
import { getSettings, loadSettings } from "../settings";
import { addRandevu } from "../randevular";

const KIRMIZI = "#e04444";

// Bilgilendirme yazıları - statik (artık admin panelden gelmiyor)
const BILGI_YAZILARI = [
  "Ücretsiz randevunuzu online olarak hızlıca oluşturabilirsiniz.",
  "Randevu işlemleri tamamen ücretsizdir; resmi kanallar dışında ödeme yapmayınız.",
  "Muayene öncesi ruhsat ve zorunlu trafik sigortanızı yanınızda bulundurunuz.",
  "Randevu saatinizden en az 15 dakika önce istasyonda hazır bulununuz.",
];

// --- Statik takvim/uygunluk verisi (ileride dinamik yapılacak) ---
const YIL = 2026;
const AY = 11;                 // Aralık (0 = Ocak)
const AY_ADI = "Aralık";
const ACIK_GUNLER = [28, 29, 30, 31];   // seçilebilir günler; diğerleri pasif
const TUM_SAATLER = ["09:00", "10:00", "11:00", "13:00", "14:20", "15:00", "16:00", "17:00"];
const MUSAIT_SAAT = {          // hangi günde hangi saatler boş
  28: ["14:20"],               // 28'inde sadece 14:20 boş
  29: TUM_SAATLER,             // 29/30/31 her saat boş
  30: TUM_SAATLER,
  31: TUM_SAATLER,
};
const GUN_BASLIK = ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"];

export default function Randevu() {
  const [st, setSt] = useState(getSettings());
  useEffect(() => { loadSettings().then(setSt); }, []);
  const loc = useLocation();
  const pre = loc.state || {};

  const [sent, setSent] = useState(false);
  const [asama, setAsama] = useState(0); // 0: ilk hal (kırmızı), 1: onay bekliyor (yeşil)
  const [kaydediliyor, setKaydediliyor] = useState(false);
  const [pencere, setPencere] = useState(false); // tarihe tıklayınca açılan bilgi penceresi
  const [gun, setGun] = useState(null);
  const [saat, setSaat] = useState(null);
  const [form, setForm] = useState({
    ad: "",
    tel: "",
    plaka: pre.plate || "",
    ruhsat: pre.ruhsat || "",
    sehir: pre.city || "",
  });
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const near = nearestStation(form.sehir);
  const kenar = asama === 0 ? KIRMIZI : GREEN;

  // Ayın gün ızgarası
  const ilkGun = new Date(YIL, AY, 1).getDay();            // 0=Pazar
  const gunSayisi = new Date(YIL, AY + 1, 0).getDate();     // 31
  const hucreler = [];
  for (let i = 0; i < ilkGun; i++) hucreler.push(null);
  for (let d = 1; d <= gunSayisi; d++) hucreler.push(d);

  const secGun = (d) => {
    if (!ACIK_GUNLER.includes(d)) return;
    setGun(d); setSaat(null); setAsama(0); setPencere(true);
  };

  const saatler = gun ? (MUSAIT_SAAT[gun] || []) : [];

  const tikla = async (e) => {
    e.preventDefault();
    if (asama === 0) {
      if (!form.ad.trim()) { alert("Lütfen ad soyad giriniz."); return; }
      if (!isValidPlate(form.plaka)) { alert("Lütfen geçerli bir plaka giriniz (örn. 34 ABC 123)."); return; }
      if (!form.sehir) { alert("Lütfen şehir seçiniz."); return; }
      if (!gun || !saat) { alert("Lütfen takvimden gün ve saat seçiniz."); return; }
      setAsama(1);
      return;
    }
    // 2. tıklama: randevuyu oluştur  (--> bu kısmı sen ayarlayacaksın)
    setKaydediliyor(true);
    await addRandevu({
      ad: form.ad, tel: form.tel, plaka: form.plaka, ruhsat: form.ruhsat,
      sehir: form.sehir, tarih: `${gun} ${AY_ADI}`, saat,
    });
    setKaydediliyor(false);
    setSent(true);
  };

  const sifirla = () => {
    setSent(false); setAsama(0); setGun(null); setSaat(null); setKaydediliyor(false);
    setForm({ ad: "", tel: "", plaka: "", ruhsat: "", sehir: "" });
  };

  const inp = { width: "100%", padding: "12px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, boxSizing: "border-box" };
  const lbl = { display: "block", fontWeight: 700, color: "#2b3a4d", marginBottom: 7, fontSize: 14.5 };

  return (
    <Layout>
      <PageBanner title="Randevu Al" crumb="RANDEVU" />

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px 20px", display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 36 }} className="tt-ist">
        {/* Sol: bilgilendirme */}
        <div>
          <div style={{ background: CREAM, borderRadius: 14, padding: 26, marginBottom: 18, border: `2px solid ${kenar}`, transition: "border-color 0.2s" }}>
            <h3 style={{ color: BLUE, fontSize: 18, fontWeight: 800, margin: "0 0 14px" }}>Bilgilendirme</h3>
            {BILGI_YAZILARI.map((y, i) => (
              <p key={i} style={{ margin: i < BILGI_YAZILARI.length - 1 ? "0 0 12px" : 0, fontSize: 14.5, lineHeight: 1.6, color: "#33465a" }}>{y}</p>
            ))}
          </div>
          <a href={`https://wa.me/${(st.whatsapp || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Merhaba, araç muayene randevusu hakkında bilgi almak istiyorum.")}`}
            target="_blank" rel="noopener noreferrer"
            style={{ display: "block", background: "#fff", border: "1px solid #e8edf3", borderRadius: 14, padding: 22, textDecoration: "none" }}>
            <div style={{ fontSize: 13, color: "#8a97a5", marginBottom: 4 }}>Çağrı Merkezi</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: GOLD }}>{st.cagri}</div>
          </a>
        </div>

        {/* Sağ: randevu formu */}
        <div>
          {sent ? (
            <div style={{ background: "#eafaf0", border: "1px solid #9fe0b8", borderRadius: 14, padding: "28px 30px" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: GREEN, marginBottom: 10 }}>✅ Randevunuz Oluşturuldu</div>
              <p style={{ fontSize: 15, color: "#1d7a46", margin: "0 0 16px" }}>
                Sayın <strong>{form.ad}</strong>, randevu talebiniz alınmıştır. (Demo)
              </p>
              <div style={{ background: "#fff", borderRadius: 10, padding: 18, fontSize: 14.5, color: "#33465a", lineHeight: 1.8 }}>
                <div><strong>Plaka:</strong> {form.plaka}</div>
                <div><strong>Şehir:</strong> {form.sehir}</div>
                {near && <div><strong>İstasyon:</strong> {near.station.name} (~{near.km} km)</div>}
                <div><strong>Tarih / Saat:</strong> {gun} {AY_ADI} — {saat}</div>
              </div>
              <button onClick={sifirla}
                style={{ marginTop: 18, background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "12px 24px", fontWeight: 700, fontSize: 14.5, cursor: "pointer" }}>
                Yeni Randevu
              </button>
            </div>
          ) : (
            <form onSubmit={tikla} style={{ background: "#fff", border: "1px solid #e8edf3", borderRadius: 14, padding: 28, boxShadow: "0 4px 14px rgba(0,0,0,0.04)" }}>
              <h3 style={{ color: BLUE, fontSize: 20, fontWeight: 800, margin: "0 0 18px" }}>Randevu Bilgileri</h3>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={lbl}>Ad Soyad</label>
                  <input style={inp} value={form.ad} onChange={upd("ad")} placeholder="Ad Soyad" />
                </div>
                <div>
                  <label style={lbl}>Telefon</label>
                  <input style={inp} value={form.tel} onChange={upd("tel")} placeholder="" />
                </div>
                <div>
                  <label style={lbl}>Plaka No</label>
                  <input style={inp} value={form.plaka} onChange={(e) => setForm({ ...form, plaka: e.target.value.toUpperCase() })} placeholder="34 ABC 123" />
                </div>
                <div>
                  <label style={lbl}>Ruhsat Seri / No</label>
                  <input style={inp} value={form.ruhsat} onChange={(e) => setForm({ ...form, ruhsat: e.target.value.toUpperCase() })} placeholder="AA 123456" />
                </div>
              </div>

              <label style={{ ...lbl, marginTop: 16 }}>Şehir (81 il)</label>
              <CityInput value={form.sehir} onChange={(v) => setForm({ ...form, sehir: v })} placeholder="Şehir yazın (örn. ist...)" style={inp} />
              {near && (
                <div style={{ marginTop: 6, fontSize: 13, color: BLUE, fontWeight: 600 }}>
                  📍 En yakın istasyon: {near.station.name} (~{near.km} km)
                </div>
              )}

              {/* Takvim */}
              <label style={{ ...lbl, marginTop: 18 }}>Tarih — {AY_ADI} {YIL}</label>
              <div style={{ border: "1px solid #e8edf3", borderRadius: 10, padding: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 4 }}>
                  {GUN_BASLIK.map((g) => (
                    <div key={g} style={{ textAlign: "center", fontSize: 12, fontWeight: 700, color: "#98a3b0", padding: "2px 0" }}>{g}</div>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
                  {hucreler.map((d, i) => {
                    if (d === null) return <div key={i} />;
                    const acik = ACIK_GUNLER.includes(d);
                    const secili = gun === d;
                    return (
                      <button key={i} type="button" disabled={!acik} onClick={() => secGun(d)}
                        style={{
                          padding: "9px 0", borderRadius: 8, fontSize: 14, fontWeight: 700,
                          border: secili ? `2px solid ${BLUE}` : "1px solid #e4e9ef",
                          background: secili ? BLUE : acik ? "#fff" : "#f4f6f9",
                          color: secili ? "#fff" : acik ? "#2b3a4d" : "#c2cad4",
                          cursor: acik ? "pointer" : "not-allowed",
                        }}>
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tarihe tıklayınca açılan bilgi penceresi (admin yazıları) */}
              {pencere && (
                <div onClick={() => setPencere(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 4000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
                  <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 14, padding: "24px 26px", maxWidth: 440, width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
                    <h3 style={{ color: BLUE, fontSize: 18, fontWeight: 800, margin: "0 0 14px" }}>Bilgilendirme</h3>
                    {[st.yazi1, st.yazi2, st.yazi3, st.yazi4].filter(Boolean).map((y, i, arr) => (
                      <p key={i} style={{ margin: i < arr.length - 1 ? "0 0 12px" : 0, fontSize: 14.5, lineHeight: 1.6, color: "#33465a" }}>{y}</p>
                    ))}
                    <button type="button" onClick={() => setPencere(false)} style={{ marginTop: 18, width: "100%", background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "12px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Tamam</button>
                  </div>
                </div>
              )}

              {/* Saatler */}
              <label style={{ ...lbl, marginTop: 16 }}>Saat {gun ? `(${gun} ${AY_ADI})` : ""}</label>
              {!gun ? (
                <div style={{ fontSize: 13.5, color: "#98a3b0" }}>Önce takvimden bir gün seçiniz.</div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                  {TUM_SAATLER.map((h) => {
                    const bos = saatler.includes(h);
                    const secili = saat === h;
                    return (
                      <button key={h} type="button" disabled={!bos} onClick={() => { setSaat(h); setAsama(0); }}
                        style={{
                          padding: "10px 0", borderRadius: 8, fontSize: 14, fontWeight: 700,
                          border: secili ? `2px solid ${GREEN}` : "1px solid #e4e9ef",
                          background: secili ? GREEN : bos ? "#fff" : "#f4f6f9",
                          color: secili ? "#fff" : bos ? "#2b3a4d" : "#c2cad4",
                          cursor: bos ? "pointer" : "not-allowed",
                          textDecoration: bos ? "none" : "line-through",
                        }}>
                        {h}
                      </button>
                    );
                  })}
                </div>
              )}

              {asama === 1 && (
                <div style={{ marginTop: 14, fontSize: 13.5, color: GREEN, fontWeight: 700 }}>
                  Onaylamak için tekrar “Onayla ve Oluştur”a tıklayın.
                </div>
              )}

              <button type="submit" disabled={kaydediliyor} style={{ marginTop: 16, width: "100%", background: kaydediliyor ? "#9bb4d1" : asama === 1 ? GREEN : BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "14px", fontWeight: 700, fontSize: 15.5, cursor: kaydediliyor ? "wait" : "pointer", transition: "background 0.2s" }}>
                {kaydediliyor ? "Oluşturuluyor..." : asama === 1 ? "Onayla ve Oluştur" : "Randevu Oluştur"}
              </button>
              {kaydediliyor && (
                <div style={{ marginTop: 10, fontSize: 13, color: "#8a97a5", textAlign: "center" }}>
                  Bu işlem birkaç saniye sürebilir.
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}
