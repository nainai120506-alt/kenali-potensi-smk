import { createFileRoute, notFound } from "@tanstack/react-router";
import { CheckCircle2, MapPin, TrendingUp, Wallet } from "lucide-react";


import { PageHero } from "@/components/site-layout";
import { useSuspenseQuery } from "@tanstack/react-query";
import { JurusanExplorer } from "@/components/jurusan-explorer";
import { JurusanVisual } from "@/components/jurusan-visual";
import { CatalogError, CatalogNotFound } from "@/components/catalog-state";
import { katalogSearch } from "@/lib/catalog";
import { majorDetailOptions } from "@/lib/catalog-query";
import type { JurusanId } from "@/lib/jurusan";

export const Route = createFileRoute("/pekerjaan")({
  validateSearch: katalogSearch,
  loaderDeps: ({ search }) => ({ j: search.j }),
  loader: async ({ context, deps }) => { if (deps.j) await context.queryClient.ensureQueryData(majorDetailOptions(deps.j)); },
  errorComponent: CatalogError, notFoundComponent: CatalogNotFound,
  head: () => ({
    meta: [
      { title: "Prospek Kerja Lulusan SMK di Kota Padang — Kenali Potensimu" },
      { name: "description", content: "Pilihan pekerjaan, tempat kerja, kisaran gaji, dan jenjang karier untuk lulusan setiap jurusan SMK." },
      { property: "og:title", content: "Prospek Kerja Lulusan SMK" },
      { property: "og:description", content: "Kenali pekerjaan dan jenjang karier setelah lulus SMK." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const nav = Route.useNavigate();
  return <><PageHero emoji="💼" title="Rekomendasi Pekerjaan" subtitle="Lihat pilihan karier, tempat bekerja, dan langkah awal yang bisa kamu siapkan. Panduan eksplorasi SMK di Kota Padang." />
    <JurusanExplorer to="/pekerjaan" search={search} onSearch={(s) => nav({ search: s, replace: true })}>{search.j && <Detail id={search.j} />}</JurusanExplorer>
  </>;
}
function Detail({ id }: { id: JurusanId }) {
  const { data } = useSuspenseQuery(majorDetailOptions(id));
  if (!data) throw notFound();
  const jur = data.major;
  const info = data.details;
  return <>
        <div className="mt-5 grid items-center gap-5 rounded-2xl border border-border bg-soft p-5 md:grid-cols-[180px_1fr]">
          <JurusanVisual jurusan={jur} priority className="aspect-[4/3] w-full rounded-xl object-cover md:h-36" />
          <div>
            <p className="text-xs font-semibold text-primary">{jur.singkatan}</p>
            <h2 className="mt-1 text-2xl font-semibold">{jur.nama}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Lulusan {jur.singkatan} dapat bekerja, berwirausaha, atau melanjutkan pendidikan. Gaji dan posisi awal berbeda sesuai kemampuan, pengalaman, dan perusahaan.</p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-xl font-semibold">Pilihan pekerjaan</h3>
          <p className="mt-1 text-sm text-muted-foreground">Berikut contoh pekerjaan yang berkaitan dengan kompetensi {jur.singkatan}.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jur.pekerjaan.map((p) => (
              <article key={p.judul} className="rounded-2xl border border-border bg-card p-5">
                <div className="grid size-10 place-items-center rounded-xl bg-secondary text-xl">{p.icon}</div>
                <h4 className="mt-3 text-lg font-semibold">{p.judul}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.deskripsi}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground"><Wallet className="size-3.5" /> {p.gaji}</p>
              </article>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">*Kisaran gaji hanya gambaran umum, bukan data resmi. Nominalnya dapat berbeda menurut kota, perusahaan, pengalaman, dan kemampuan.</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-border bg-card p-5">
            <h3 className="flex items-center gap-2 text-lg font-semibold"><TrendingUp className="size-5 text-primary" /> Contoh jenjang karier</h3>
            <ol className="mt-4 space-y-3">
              {info.jenjangKarier.map((tahap, i) => (
                <li key={tahap} className="flex gap-3 text-sm"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold text-primary">{i + 1}</span><span className="pt-0.5">{tahap}</span></li>
              ))}
            </ol>
          </section>
          <section className="rounded-2xl border border-border bg-card p-5">
            <h3 className="flex items-center gap-2 text-lg font-semibold"><MapPin className="size-5 text-primary" /> Tempat bekerja</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {info.tempatKerja.map((tempat) => <li key={tempat} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">{tempat}</li>)}
            </ul>
          </section>
        </div>

        <section className="mt-4 rounded-2xl bg-secondary/70 p-5">
          <h3 className="text-lg font-semibold">Yang bisa disiapkan dari sekarang</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {info.persiapan.map((siap) => <li key={siap} className="flex gap-2 text-sm leading-relaxed"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />{siap}</li>)}
          </ul>
        </section>

  </>;
}
