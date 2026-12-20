import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FOTO } from "@/lib/images";
import { JURUSAN } from "@/lib/jurusan";

const IMAGE_DIR = path.resolve(process.cwd(), "public/images");
const PENDUKUNG = ["hero-classroom.jpg", "hero-siswa-smk.png", "logo-buku.png", "logo-kompas.png"];

function expectValidImage(name: string) {
  const file = path.join(IMAGE_DIR, name);
  expect(existsSync(file), `${name} harus tersedia di public/images`).toBe(true);
  const bytes = readFileSync(file);
  if (name.endsWith(".jpg")) expect(bytes.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
  if (name.endsWith(".png")) expect(bytes.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
}

describe("gambar lokal", () => {
  it("memberi setiap jurusan file JPG lokal yang valid", () => {
    expect(Object.keys(FOTO)).toHaveLength(JURUSAN.length);
    for (const jurusan of JURUSAN) {
      const src = FOTO[jurusan.id];
      expect(src).toBe(`/images/${jurusan.id}.jpg`);
      expectValidImage(jurusan.id + ".jpg");
    }
  });

  it("menyimpan seluruh gambar pendukung dengan format aslinya", () => {
    for (const name of PENDUKUNG) expectValidImage(name);
    expect(readdirSync(IMAGE_DIR).sort()).toHaveLength(55);
  });
});
