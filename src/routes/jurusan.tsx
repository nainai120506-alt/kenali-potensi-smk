import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Award, BookOpen, Clock, FlaskConical, GraduationCap, Wrench } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { INFO_JURUSAN, JURUSAN, type Jurusan } from "@/lib/jurusan";
import { FOTO } from "@/lib/images";
import { PageHero } from "@/components/site-layout";

export const Route = createFileRoute("/jurusan")({
  head: () => ({
    meta: [
      { title: "Informasi Jurusan SMK — Kenali Potensimu" },
      { name: "description", content: "Penjelasan 14 jurusan SMK: materi, alat praktik, kegiatan, lama belajar, sertifikasi, dan pilihan kuliah." },
      { property: "og:title", content: "Informasi Jurusan SMK" },
      { property: "og:description", content: "Penjelasan lengkap jurusan, materi, dan praktik di SMK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JurusanPage,
});

function JurusanPage() {
  const bidang = ["Semua", ...Array.from(new Set(JURUSAN.map((j) => j.bidang)))];
  const [filter, setFilter] = useState("Semua");
  const [pilih, setPilih] = useState<Jurusan | null>(null);
  const list = filter === "Semua" ? JURUSAN : JURUSAN.filter((j) => j.bidang === filter);
  const info = pilih ? INFO_JURUSAN[pilih.id] : null;
  return (
    <>
      <PageHero emoji="📚" title="Informasi Jurusan" subtitle="Bandingkan materi, alat praktik, kegiatan belajar, dan pilihan pendidikan setelah lulus." />
      <div className="mx-auto max-w-5xl px-4 py-8">
        <div className="flex flex-wrap justify-center gap-2" aria-label="Saring berdasarkan bidang">
          {bidang.map((b) => (
            <button key={b} onClick={() => setFilter(b)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${filter === b ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent/50"}`}>
              {b}
            </button>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">Menampilkan {list.length} jurusan. Pilih kartu untuk membaca detailnya.</p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((j) => (
            <button key={j.id} onClick={() => setPilih(j)} className="group overflow-hidden rounded-2xl border border-border bg-card text-left transition hover:border-primary/30 hover:shadow-glow">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={FOTO[j.id]} alt={`Kegiatan yang berkaitan dengan ${j.nama}`} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded-full bg-card/95 px-2.5 py-1 text-[11px] font-semibold text-primary">{j.bidang}</span>
              </div>
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{j.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-primary">{j.singkatan}</p>
                    <h3 className="text-base font-semibold leading-snug">{j.nama}</h3>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{j.deskripsi}</p>
                <p className="mt-3 text-sm font-semibold text-primary">Lihat detail dan alat praktik →</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <Dialog open={!!pilih} onOpenChange={(o) => !o && setPilih(null)}>
        <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto p-0">
          {pilih && info && (
            <>
              <img src={FOTO[pilih.id]} alt={`Kegiatan yang berkaitan dengan ${pilih.nama}`} className="aspect-[5/2] w-full object-cover" />
              <div className="space-y-5 p-5 sm:p-6">
                <DialogHeader>
                  <p className="text-xs font-semibold text-primary">{pilih.singkatan} • {pilih.bidang}</p>
                  <DialogTitle className="text-2xl">{pilih.icon} {pilih.nama}</DialogTitle>
                  <DialogDescription className="leading-relaxed">{pilih.deskripsi}</DialogDescription>
                </DialogHeader>

                <section>
                  <h3 className="flex items-center gap-2 font-semibold"><BookOpen className="size-4 text-primary" /> Materi yang dipelajari</h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {pilih.dipelajari.map((d) => <li key={d} className="rounded-lg bg-secondary/70 px-3 py-2 text-sm">{d}</li>)}
                  </ul>
                </section>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold"><Clock className="size-4 text-primary" /> Lama belajar</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{pilih.lamaBelajar}</p>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold"><GraduationCap className="size-4 text-primary" /> Pilihan kuliah</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{pilih.kuliah.join(", ")}</p>
                  </div>
                </div>

                <details className="rounded-xl border border-border p-4" open>
                  <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><Wrench className="size-4 text-primary" /> Alat dan media praktik</summary>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {info.alatPraktik.map((alat) => <li key={alat} className="rounded-full bg-secondary px-3 py-1.5 text-xs text-secondary-foreground">{alat}</li>)}
                  </ul>
                </details>

                <details className="rounded-xl border border-border p-4">
                  <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><FlaskConical className="size-4 text-primary" /> Contoh kegiatan praktik</summary>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {info.kegiatanPraktik.map((kegiatan) => <li key={kegiatan}>{kegiatan}</li>)}
                  </ul>
                </details>

                <details className="rounded-xl border border-border p-4">
                  <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><Award className="size-4 text-primary" /> Contoh sertifikasi atau bukti kompetensi</summary>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {info.sertifikasi.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                  <p className="mt-3 text-xs text-muted-foreground">Jenis sertifikasi dan kelengkapan alat berbeda di tiap sekolah. Tanyakan langsung ke sekolah tujuanmu.</p>
                </details>

                <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                  <Link to="/pekerjaan" search={{ j: pilih.id }} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Lihat prospek kerja</Link>
                  <Link to="/kemampuan" search={{ j: pilih.id }} className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">Lihat kemampuan</Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
