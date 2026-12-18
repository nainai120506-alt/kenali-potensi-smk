import { describe, expect, it } from "vitest";
import { JURUSAN } from "@/lib/jurusan";
import { BIDANG } from "@/lib/bidang";
import { bidangJurusan, cariJurusan, katalogSearch } from "@/lib/catalog";

describe("katalog eksplorasi", () => {
  it("mempertahankan 14 jurusan lama dalam 51 jurusan unik", () => {
    expect(JURUSAN).toHaveLength(51);
    expect(new Set(JURUSAN.map((j) => j.id)).size).toBe(51);
    expect(new Set(JURUSAN.map((j) => j.nama)).size).toBe(51);
    for (const id of ["tkj", "rpl", "dkv", "tkr", "tbsm", "tl", "tp", "akl", "mplb", "bdp", "kul", "php", "kep", "tbs"]) expect(JURUSAN.some((j) => j.id === id)).toBe(true);
  });
  it("mengelompokkan semua jurusan dalam delapan bidang termasuk Kesehatan", () => {
    expect(BIDANG).toHaveLength(8);
    expect(BIDANG.map((b) => cariJurusan(b.id).length)).toEqual([14, 5, 14, 2, 10, 3, 2, 1]);
    expect(bidangJurusan("kep")).toBe("kesehatan");
    expect(bidangJurusan("tbs")).toBe("kecantikan");
  });
  it("menggabungkan nama terkait tanpa menghilangkan pencariannya", () => {
    expect(cariJurusan("seni", "Pembuatan Film").map((j) => j.id)).toEqual(["film"]);
    expect(cariJurusan("teknologi", "Teknik Konstruksi dan Properti").map((j) => j.id)).toEqual(["konstruksi"]);
    expect(cariJurusan("bisnis", "bisnis ritel").map((j) => j.id)).toEqual(["retail"]);
  });
  it("tautan langsung memilih bidang yang benar, sementara URL salah kembali ke bidang", () => {
    expect(katalogSearch({ j: "film", b: "bisnis" })).toEqual({ j: "film", b: "seni" });
    expect(katalogSearch({ j: "tidak-ada", b: "salah" })).toEqual({});
    expect(cariJurusan("seni", "tidak ada")).toEqual([]);
  });
  it("mempertahankan spasi saat mengetik nama jurusan beberapa kata", () => {
    expect(katalogSearch({ b: "agribisnis", q: "Nautika " }).q).toBe("Nautika ");
    expect(cariJurusan("agribisnis", " Nautika Kapal Niaga ").map((j) => j.id)).toEqual(["nkn"]);
  });
});
