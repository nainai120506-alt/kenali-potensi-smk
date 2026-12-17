import { describe, it, expect } from "vitest";
import { hitungHasil, PERTANYAAN, hitungBidang } from "@/lib/quiz";

import { JURUSAN } from "@/lib/jurusan";
import { bidangJurusan } from "@/lib/catalog";

describe("tes minat", () => {
  it("has 25 questions with many options each", () => {
    expect(PERTANYAAN).toHaveLength(25);
    PERTANYAAN.forEach((p) => expect(p.opsi.length).toBeGreaterThanOrEqual(7));
  });
  it("answering everything toward TKJ ranks TKJ first with high percentage and reasons", () => {
    const jawaban = PERTANYAAN.map((p) => {
      const solo = p.opsi.findIndex((o) => o.ke.length === 1 && o.ke[0] === "tkj");
      const any = p.opsi.findIndex((o) => o.ke.includes("tkj"));
      return solo >= 0 ? solo : any >= 0 ? any : undefined;
    });
    const [top] = hitungHasil(jawaban);
    expect(top?.id).toBe("tkj");
    expect(top?.persen).toBeGreaterThanOrEqual(90);
    expect(top?.alasan.length).toBeGreaterThan(10);
  });
});


describe("tes minat semua jurusan", () => {
  for (const j of JURUSAN) {
    it(`dapat merekomendasikan ${j.nama} dari jawaban yang sesuai`, () => {
      const jawaban = PERTANYAAN.map((q) => {
        const sesuai = q.opsi.findIndex((op) => op.ke.includes(j.id));
        return sesuai >= 0 ? sesuai : q.opsi.findIndex((op) => op.ke.length === 0);
      });
      const [top] = hitungHasil(jawaban);
      expect(top?.id).toBe(j.id);
      expect(top?.persen).toBe(100);
      expect(top?.alasan).toHaveLength(13);
      expect(top?.maks).toBeCloseTo(10);
      expect(hitungBidang(jawaban)[0]?.id).toBe(bidangJurusan(j.id));
      expect(hitungBidang(jawaban)[0]?.persen).toBe(100);
    });
  }
  it("jawaban kosong atau indeks tidak valid tidak menghasilkan kecocokan", () => {
    for (const jawaban of [[], Array(25).fill(999), Array(25).fill(-1)]) {
      expect(hitungHasil(jawaban).every((h) => h.persen === 0 && h.alasan.length === 0)).toBe(true);
      expect(hitungBidang(jawaban).every((h) => h.persen === 0)).toBe(true);
    }
  });
  it("hasil deterministik, tidak berubah urutan, dan tetap pada rentang 0–100", () => {
    const jawaban = PERTANYAAN.map((_, i) => i % 8);
    const hasil = hitungHasil(jawaban);
    expect(hitungHasil(jawaban)).toEqual(hasil);
    expect(hasil.every((h) => h.persen >= 0 && h.persen <= 100)).toBe(true);
    expect(hasil.map((h) => h.persen)).toEqual(hasil.map((h) => h.persen).sort((a, b) => b - a));
  });
  it("minat spesifik lebih menentukan daripada bidang saja", () => {
    const jawaban = PERTANYAAN.map((q) => q.opsi.findIndex((op) => op.ke.includes("animasi")));
    const hasil = hitungHasil(jawaban);
    expect(hasil.find((h) => h.id === "animasi")?.persen).toBe(100);
    expect(hasil.find((h) => h.id === "film")?.persen).toBe(40);
  });
});
