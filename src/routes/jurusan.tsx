import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Award, BookOpen, Clock, FlaskConical, GraduationCap, Wrench } from "lucide-react";
import { PageHero } from "@/components/site-layout";
import { JurusanExplorer } from "@/components/jurusan-explorer";
import { JurusanVisual } from "@/components/jurusan-visual";
import { CatalogError, CatalogNotFound } from "@/components/catalog-state";
import { katalogSearch } from "@/lib/catalog";
import { majorDetailOptions } from "@/lib/catalog-query";
import type { JurusanId } from "@/lib/jurusan";

export const Route = createFileRoute("/jurusan")({
  validateSearch: katalogSearch,
  loaderDeps: ({ search }) => ({ j: search.j }),
  loader: async ({ context, deps }) => { if (deps.j) await context.queryClient.ensureQueryData(majorDetailOptions(deps.j)); },
  head: () => ({ meta: [
    { title: "Informasi Jurusan SMK di Kota Padang — Kenali Potensimu" },
    { name: "description", content: "Eksplorasi delapan bidang dan jurusan SMK: materi, alat praktik, kegiatan, serta pilihan pendidikan untuk siswa SMP di Kota Padang." },
    { property: "og:title", content: "Informasi Jurusan SMK di Kota Padang" },
    { property: "og:description", content: "Pilih bidang, pilih jurusan, lalu kenali materi dan kegiatan belajarnya." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  errorComponent: CatalogError, notFoundComponent: CatalogNotFound,
  component: JurusanPage,
});
function JurusanPage() {
  const search = Route.useSearch();
  const nav = Route.useNavigate();
  return <><PageHero emoji="📚" title="Informasi Jurusan" subtitle="Panduan eksplorasi SMK di Kota Padang. Bandingkan materi, alat praktik, kegiatan belajar, dan pilihan pendidikan setelah lulus." />
    <JurusanExplorer to="/jurusan" search={search} onSearch={(s) => nav({ search: s, replace: true })}>{search.j && <Detail id={search.j} />}</JurusanExplorer>
  </>;
}
function Detail({ id }: { id: JurusanId }) {
  const { data } = useSuspenseQuery(majorDetailOptions(id));
  if (!data) throw notFound();
  const jur = data.major;
  const info = data.details;
  return <article className="mt-5 overflow-hidden rounded-2xl border border-border bg-card">
    <JurusanVisual jurusan={jur} priority className="aspect-[5/2] w-full" />
              <div className="space-y-5 p-5 sm:p-6">
                <header>
                  <p className="text-xs font-semibold text-primary">{jur.singkatan} • {jur.bidang}</p>
                  <h2 className="text-2xl">{jur.icon} {jur.nama}</h2>
                  <p className="leading-relaxed">{jur.deskripsi}</p>
                </header>

                <section>
                  <h3 className="flex items-center gap-2 font-semibold"><BookOpen className="size-4 text-primary" /> Materi yang dipelajari</h3>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {jur.dipelajari.map((d) => <li key={d} className="rounded-lg bg-secondary/70 px-3 py-2 text-sm">{d}</li>)}
                  </ul>
                </section>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold"><Clock className="size-4 text-primary" /> Lama belajar</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{jur.lamaBelajar}</p>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <h3 className="flex items-center gap-2 text-sm font-semibold"><GraduationCap className="size-4 text-primary" /> Pilihan kuliah</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{jur.kuliah.join(", ")}</p>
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
                  <Link to="/pekerjaan" search={{ j: jur.id }} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Lihat prospek kerja</Link>
                  <Link to="/kemampuan" search={{ j: jur.id }} className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">Lihat kemampuan</Link>
                </div>
              </div>
  </article>;
}
