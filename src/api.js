// Backend API adresi. Yayında (Render) REACT_APP_API_URL ile ayarlanır; yoksa localhost.
export const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3001";

async function j(url, opts) {
  const r = await fetch(API_BASE + url, opts);
  if (!r.ok) throw new Error("API " + r.status);
  return r.json();
}
const JSONH = { "Content-Type": "application/json" };

// Ayarlar
export const apiGetSettings = () => j("/api/settings");
export const apiSaveSettings = (s) => j("/api/settings", { method: "PUT", headers: JSONH, body: JSON.stringify(s) });

// Randevular
export const apiGetRandevular = () => j("/api/randevular");
export const apiAddRandevu = (r) => j("/api/randevular", { method: "POST", headers: JSONH, body: JSON.stringify(r) });
export const apiClearRandevular = () => j("/api/randevular", { method: "DELETE" });

// Uyku önleme pingi (Render ücretsiz plan 15 dk'da uyur)
export const apiPing = () => fetch(API_BASE + "/health").catch(() => {});
