import { describe, it, expect } from "vitest";
import { hitungHasil, PERTANYAAN } from "@/lib/quiz";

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
