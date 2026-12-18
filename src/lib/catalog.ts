import { BIDANG, type BidangId } from "./bidang";
import { JURUSAN, type JurusanId } from "./jurusan";

export const ALIAS: Partial<Record<JurusanId, string[]>> = {
  konstruksi: ["Teknik Konstruksi dan Properti"],
  film: ["Pembuatan Film"],
  retail: ["Bisnis Ritel"],
  kecantikan: ["Kecantikan dan Spa", "Tata Kecantikan Kulit dan Rambut"],
  tbs: ["Desain dan Produksi Busana"],
};
export function bidangJurusan(id: JurusanId): BidangId {
  return BIDANG.find((b) => b.nama === JURUSAN.find((j) => j.id === id)?.bidang)!.id;
}
export interface KatalogSearch { b?: string; j?: JurusanId; q?: string }
export function katalogSearch(s: Record<string, unknown>): KatalogSearch {
  const j = typeof s["j"] === "string" ? JURUSAN.find((x) => x.id === s["j"]) : undefined;
  const b = BIDANG.find((x) => x.id === s["b"]);
  // Keep word separators while the visitor types; trim only when matching.
  const q = typeof s["q"] === "string" ? s["q"] : "";
  return { ...(b ? { b: b.id } : {}), ...(j ? { j: j.id, b: bidangJurusan(j.id) } : {}), ...(q ? { q } : {}) };
}
export function cariJurusan(b: string, q = "") {
  const bidang = BIDANG.find((x) => x.id === b);
  return JURUSAN.filter((j) => j.bidang === bidang?.nama && [j.nama, j.singkatan, ...(ALIAS[j.id] ?? [])].join(" ").toLocaleLowerCase("id").includes(q.trim().toLocaleLowerCase("id")));
}
