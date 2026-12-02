// Oluşturulan randevular - backend'de tutulur, admin panelde listelenir.
import { apiGetRandevular, apiAddRandevu, apiClearRandevular } from "./api";

export async function getRandevular() {
  try { return await apiGetRandevular(); } catch { return []; }
}

export async function addRandevu(r) {
  try { return await apiAddRandevu(r); } catch { return null; }
}

export async function clearRandevular() {
  try { await apiClearRandevular(); } catch {}
}
