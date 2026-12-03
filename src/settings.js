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
// WhatsApp numarasını Türkiye formatına çevirir: 905XXXXXXXXX
// 0532..., 532..., +90532..., 0090532... hepsi düzelir.
export function normalizeWhatsapp(raw) {
  let d = (raw || "").replace(/[^0-9]/g, "");
  if (d.startsWith("00")) d = d.slice(2);          // 00 uluslararası öneki
  if (d.startsWith("90") && d.length === 12) return d; // zaten doğru
  if (d.startsWith("0")) d = d.slice(1);           // baştaki 0'ı at (0532 -> 532)
  if (!d.startsWith("90") && d.length === 10) d = "90" + d; // 10 hane ise başına 90
  return d;
}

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
