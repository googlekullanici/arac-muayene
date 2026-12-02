// Site ayarları - backend'de tutulur. localStorage yalnızca ilk anlık görüntü için önbellek.
import { apiGetSettings, apiSaveSettings } from "./api";

const KEY = "tt_settings";
const DEFAULTS = {
  whatsapp: "908502228888",
  cagri: "0850 222 88 88",
  email: "info@ornek-muayene.com",
  yazi1: "Ücretsiz randevunuzu online olarak hızlıca oluşturabilirsiniz.",
  yazi2: "Randevu işlemleri tamamen ücretsizdir; resmi kanallar dışında ödeme yapmayınız.",
  yazi3: "Muayene öncesi ruhsat ve zorunlu trafik sigortanızı yanınızda bulundurunuz.",
  yazi4: "Randevu saatinizden en az 15 dakika önce istasyonda hazır bulununuz.",
};

// Senkron (önbellekten) - ilk render için
export function getSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
  catch { return { ...DEFAULTS }; }
}

function cache(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  return s;
}

// Backend'den yükle
export async function loadSettings() {
  try { return cache({ ...DEFAULTS, ...(await apiGetSettings()) }); }
  catch { return getSettings(); }
}

// Backend'e kaydet
export async function saveSettings(s) {
  try { return cache({ ...DEFAULTS, ...(await apiSaveSettings(s)) }); }
  catch { return cache({ ...getSettings(), ...s }); }
}
