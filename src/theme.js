import React from "react";

export const BLUE = "#2A67AC";
export const BLUE_DARK = "#1f4f88";
export const GOLD = "#D68221";
export const GREEN = "#7cb342";
export const CREAM = "#f5f2ec";

// Türk plaka doğrulama: 2 haneli il (01-81) + 1-3 harf + 2-4 rakam.
// Örn geçerli: 34ABC123, 06 A 1234, 35 BZ 45.  Geçersiz: 123456, ABC, 99 X 1.
export function isValidPlate(raw) {
  const p = (raw || "").toUpperCase().replace(/\s+/g, "");
  const m = p.match(/^(\d{2})([A-Z]{1,3})(\d{2,4})$/);
  if (!m) return false;
  const il = parseInt(m[1], 10);
  if (il < 1 || il > 81) return false;
  const harf = m[2].length, rakam = m[3].length;
  if (harf === 1) return rakam === 4 || rakam === 5;
  if (harf === 2) return rakam === 3 || rakam === 4;
  if (harf === 3) return rakam === 2 || rakam === 3;
  return false;
}

export const STATIONS = [
  { id: 1, name: "TÜVTÜRK İstanbul - Hadımköy", city: "İstanbul", pos: [41.13, 28.68] },
  { id: 2, name: "TÜVTÜRK Ankara - Sincan", city: "Ankara", pos: [39.97, 32.58] },
  { id: 3, name: "TÜVTÜRK İzmir - Kemalpaşa", city: "İzmir", pos: [38.43, 27.42] },
  { id: 4, name: "TÜVTÜRK Bursa - Nilüfer", city: "Bursa", pos: [40.21, 28.95] },
  { id: 5, name: "TÜVTÜRK Antalya - Kepez", city: "Antalya", pos: [36.95, 30.71] },
  { id: 6, name: "TÜVTÜRK Adana - Seyhan", city: "Adana", pos: [37.00, 35.32] },
  { id: 7, name: "TÜVTÜRK Konya - Selçuklu", city: "Konya", pos: [37.93, 32.49] },
  { id: 8, name: "TÜVTÜRK Gaziantep - Şehitkamil", city: "Gaziantep", pos: [37.07, 37.38] },
  { id: 9, name: "TÜVTÜRK Samsun - Tekkeköy", city: "Samsun", pos: [41.24, 36.46] },
  { id: 10, name: "TÜVTÜRK Kayseri - Kocasinan", city: "Kayseri", pos: [38.75, 35.48] },
  { id: 11, name: "TÜVTÜRK Mersin - Tarsus", city: "Mersin", pos: [36.92, 34.89] },
  { id: 12, name: "TÜVTÜRK Eskişehir - Odunpazarı", city: "Eskişehir", pos: [39.76, 30.57] },
  { id: 13, name: "TÜVTÜRK Diyarbakır - Bağlar", city: "Diyarbakır", pos: [37.93, 40.19] },
  { id: 14, name: "TÜVTÜRK Erzurum - Yakutiye", city: "Erzurum", pos: [39.92, 41.28] },
  { id: 15, name: "TÜVTÜRK Trabzon - Arsin", city: "Trabzon", pos: [40.95, 39.93] },
  { id: 16, name: "TÜVTÜRK Şanlıurfa - Haliliye", city: "Şanlıurfa", pos: [37.16, 38.80] },
  { id: 17, name: "TÜVTÜRK Van - İpekyolu", city: "Van", pos: [38.50, 43.38] },
];

// 81 il ve yaklaşık koordinatları (lat, lng)
export const IL = [
  { n: "Adana", pos: [37.00, 35.32] }, { n: "Adıyaman", pos: [37.76, 38.28] }, { n: "Afyonkarahisar", pos: [38.76, 30.54] },
  { n: "Ağrı", pos: [39.72, 43.05] }, { n: "Amasya", pos: [40.65, 35.83] }, { n: "Ankara", pos: [39.93, 32.85] },
  { n: "Antalya", pos: [36.90, 30.70] }, { n: "Artvin", pos: [41.18, 41.82] }, { n: "Aydın", pos: [37.84, 27.84] },
  { n: "Balıkesir", pos: [39.65, 27.88] }, { n: "Bilecik", pos: [40.14, 29.98] }, { n: "Bingöl", pos: [38.88, 40.50] },
  { n: "Bitlis", pos: [38.40, 42.11] }, { n: "Bolu", pos: [40.74, 31.61] }, { n: "Burdur", pos: [37.72, 30.29] },
  { n: "Bursa", pos: [40.19, 29.06] }, { n: "Çanakkale", pos: [40.15, 26.41] }, { n: "Çankırı", pos: [40.60, 33.62] },
  { n: "Çorum", pos: [40.55, 34.95] }, { n: "Denizli", pos: [37.78, 29.09] }, { n: "Diyarbakır", pos: [37.91, 40.24] },
  { n: "Edirne", pos: [41.68, 26.56] }, { n: "Elazığ", pos: [38.68, 39.22] }, { n: "Erzincan", pos: [39.75, 39.50] },
  { n: "Erzurum", pos: [39.90, 41.27] }, { n: "Eskişehir", pos: [39.78, 30.52] }, { n: "Gaziantep", pos: [37.07, 37.38] },
  { n: "Giresun", pos: [40.91, 38.39] }, { n: "Gümüşhane", pos: [40.46, 39.48] }, { n: "Hakkari", pos: [37.57, 43.74] },
  { n: "Hatay", pos: [36.20, 36.16] }, { n: "Isparta", pos: [37.76, 30.55] }, { n: "Mersin", pos: [36.80, 34.63] },
  { n: "İstanbul", pos: [41.01, 28.98] }, { n: "İzmir", pos: [38.42, 27.14] }, { n: "Kars", pos: [40.60, 43.10] },
  { n: "Kastamonu", pos: [41.39, 33.78] }, { n: "Kayseri", pos: [38.73, 35.49] }, { n: "Kırklareli", pos: [41.74, 27.22] },
  { n: "Kırşehir", pos: [39.15, 34.17] }, { n: "Kocaeli", pos: [40.77, 29.92] }, { n: "Konya", pos: [37.87, 32.48] },
  { n: "Kütahya", pos: [39.42, 29.99] }, { n: "Malatya", pos: [38.36, 38.31] }, { n: "Manisa", pos: [38.61, 27.43] },
  { n: "Kahramanmaraş", pos: [37.58, 36.93] }, { n: "Mardin", pos: [37.31, 40.74] }, { n: "Muğla", pos: [37.22, 28.36] },
  { n: "Muş", pos: [38.73, 41.49] }, { n: "Nevşehir", pos: [38.62, 34.71] }, { n: "Niğde", pos: [37.97, 34.68] },
  { n: "Ordu", pos: [40.98, 37.88] }, { n: "Rize", pos: [41.02, 40.52] }, { n: "Sakarya", pos: [40.69, 30.44] },
  { n: "Samsun", pos: [41.29, 36.33] }, { n: "Siirt", pos: [37.93, 41.95] }, { n: "Sinop", pos: [42.03, 35.15] },
  { n: "Sivas", pos: [39.75, 37.02] }, { n: "Tekirdağ", pos: [40.98, 27.51] }, { n: "Tokat", pos: [40.31, 36.55] },
  { n: "Trabzon", pos: [41.00, 39.72] }, { n: "Tunceli", pos: [39.11, 39.55] }, { n: "Şanlıurfa", pos: [37.17, 38.79] },
  { n: "Uşak", pos: [38.68, 29.41] }, { n: "Van", pos: [38.49, 43.41] }, { n: "Yozgat", pos: [39.82, 34.81] },
  { n: "Zonguldak", pos: [41.45, 31.79] }, { n: "Aksaray", pos: [38.37, 34.03] }, { n: "Bayburt", pos: [40.26, 40.22] },
  { n: "Karaman", pos: [37.18, 33.22] }, { n: "Kırıkkale", pos: [39.85, 33.52] }, { n: "Batman", pos: [37.88, 41.13] },
  { n: "Şırnak", pos: [37.52, 42.46] }, { n: "Bartın", pos: [41.63, 32.34] }, { n: "Ardahan", pos: [41.11, 42.70] },
  { n: "Iğdır", pos: [39.92, 44.04] }, { n: "Yalova", pos: [40.65, 29.28] }, { n: "Karabük", pos: [41.20, 32.63] },
  { n: "Kilis", pos: [36.72, 37.12] }, { n: "Osmaniye", pos: [37.07, 36.25] }, { n: "Düzce", pos: [40.84, 31.16] },
];

export const CITIES = IL.map((i) => i.n).sort((a, b) => a.localeCompare(b, "tr"));

function _haversine(a, b) {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLon = ((b[1] - a[1]) * Math.PI) / 180;
  const la1 = (a[0] * Math.PI) / 180, la2 = (b[0] * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Girilen il adına en yakın muayene istasyonunu döndürür
export function nearestStation(cityName) {
  const il = IL.find((i) => i.n.toLocaleLowerCase("tr") === (cityName || "").trim().toLocaleLowerCase("tr"));
  if (!il) return null;
  let best = null, bd = Infinity;
  for (const st of STATIONS) {
    const d = _haversine(il.pos, st.pos);
    if (d < bd) { bd = d; best = st; }
  }
  return best ? { station: best, km: Math.round(bd), il: il.n } : null;
}

export function Icon({ name, size = 30, color = "#fff" }) {
  const s = { width: size, height: size, stroke: color, strokeWidth: 1.7, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
    steps: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="12" r="2.5" /><line x1="8.5" y1="12" x2="15.5" y2="12" /><path d="M12 7 v-3 M12 20 v-3" /></>,
    calc: <><rect x="5" y="3" width="14" height="18" rx="2" /><line x1="8" y1="7" x2="16" y2="7" /><line x1="8" y1="11" x2="9" y2="11" /><line x1="12" y1="11" x2="13" y2="11" /><line x1="8" y1="15" x2="9" y2="15" /><line x1="12" y1="15" x2="13" y2="15" /></>,
    pin: <><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></>,
    doc: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="16" x2="13" y2="16" /></>,
    car: <><path d="M4 16v-3l2-5a2 2 0 0 1 1.9-1.3h8.2A2 2 0 0 1 18 7l2 5v3" /><path d="M4 16h16v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1 M7 19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2" /><circle cx="7.5" cy="16" r="1.3" /><circle cx="16.5" cy="16" r="1.3" /></>,
    leaf: <><path d="M5 19c0-8 5-13 14-13 0 9-5 14-14 13Z" /><path d="M5 19c3-4 6-6 9-7" /></>,
    doc2: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /></>,
    shield: <><path d="M12 3l7 3v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6Z" /><path d="M9 12l2 2 4-4" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  };
  return <svg viewBox="0 0 24 24" style={s}>{paths[name] || paths.doc}</svg>;
}

export function Logo({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#dfe6ee" stroke="#9fb3c8" strokeWidth="3" />
      <polygon points="33,10 67,10 90,33 90,67 67,90 33,90 10,67 10,33" fill={BLUE} />
      <text x="50" y="46" fontFamily="Arial" fontSize="19" fontWeight="bold" fill="#fff" textAnchor="middle">TÜV</text>
      <text x="50" y="68" fontFamily="Arial" fontSize="19" fontWeight="bold" fill="#fff" textAnchor="middle">TÜRK</text>
    </svg>
  );
}

// İç sayfa başlık afişi
export function PageBanner({ title, crumb }) {
  return (
    <div style={{ background: CREAM, borderBottom: "1px solid #e7e1d6" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "34px 20px" }}>
        <div style={{ fontSize: 13, color: "#8a7f6c", fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>{crumb}</div>
        <h1 style={{ color: BLUE, fontSize: 30, fontWeight: 800, margin: 0 }}>{title}</h1>
      </div>
    </div>
  );
}
