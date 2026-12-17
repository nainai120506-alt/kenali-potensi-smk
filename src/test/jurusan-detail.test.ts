import { describe, expect, it } from "vitest";
import { INFO_JURUSAN, JURUSAN } from "@/lib/jurusan";

describe("informasi tambahan jurusan", () => {
  it("melengkapi ke-51 jurusan dengan alat, praktik, karier, dan latihan", () => {
    expect(JURUSAN).toHaveLength(51);
    for (const jurusan of JURUSAN) {
      const info = INFO_JURUSAN[jurusan.id];
      expect(info.alatPraktik.length, jurusan.id).toBeGreaterThanOrEqual(6);
      expect(info.kegiatanPraktik.length, jurusan.id).toBeGreaterThanOrEqual(4);
      expect(info.sertifikasi.length, jurusan.id).toBeGreaterThanOrEqual(2);
      expect(info.tempatKerja.length, jurusan.id).toBeGreaterThanOrEqual(4);
      expect(info.jenjangKarier.length, jurusan.id).toBe(3);
      expect(info.persiapan.length, jurusan.id).toBe(3);
      expect(info.latihan.length, jurusan.id).toBe(3);
    }
  });
});
