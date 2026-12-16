import type { ReactNode } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { Wrench, Heart, Lightbulb } from "lucide-react";
import { type Skill } from "@/lib/jurusan";

import { PageHero } from "@/components/site-layout";
import { useSuspenseQuery } from "@tanstack/react-query";
import { JurusanExplorer } from "@/components/jurusan-explorer";
import { JurusanVisual } from "@/components/jurusan-visual";
import { CatalogError, CatalogNotFound } from "@/components/catalog-state";
import { katalogSearch } from "@/lib/catalog";
import { majorDetailOptions } from "@/lib/catalog-query";
import type { JurusanId } from "@/lib/jurusan";

export const Route = createFileRoute("/kemampuan")({
  validateSearch: katalogSearch,
  loaderDeps: ({ search }) => ({ j: search.j }),
  loader: async ({ context, deps }) => { if (deps.j) await context.queryClient.ensureQueryData(majorDetailOptions(deps.j)); },
  errorComponent: CatalogError, notFoundComponent: CatalogNotFound,
  head: () => ({
    meta: [
      { title: "Kemampuan Setiap Jurusan SMK di Kota Padang — Kenali Potensimu" },
      { name: "description", content: "Keterampilan teknis, sikap penting, dan cara melatih kemampuan untuk setiap jurusan SMK." },
      { property: "og:title", content: "Kemampuan Setiap Jurusan SMK" },
      { property: "og:description", content: "Kenali dan latih kemampuan yang dibutuhkan tiap jurusan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function SkillList({ title, icon, items, tone }: { title: string; icon: ReactNode; items: Skill[]; tone: string }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h3 className="flex items-center gap-2 text-lg font-semibold">{icon} {title}</h3>
      <div className="mt-4 space-y-4">
        {items.map((s) => (
          <div key={s.nama}>
            <div className="flex justify-between gap-3 text-sm font-semibold"><span>{s.nama}</span><span className="text-primary">{s.level}%</span></div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
              <div className={`h-full rounded-full ${tone}`} style={{ width: `${s.level}%` }} />
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Page() {
  const search = Route.useSearch();
  const nav = Route.useNavigate();
  return <><PageHero emoji="🧠" title="Kemampuan yang Dibutuhkan" subtitle="Kenali kemampuan yang akan dikembangkan dan cara melatihnya. Panduan eksplorasi SMK di Kota Padang." />
    <JurusanExplorer to="/kemampuan" search={search} onSearch={(s) => nav({ search: s, replace: true })}>{search.j && <Detail id={search.j} />}</JurusanExplorer>
  </>;
}
function Detail({ id }: { id: JurusanId }) {
  const { data } = useSuspenseQuery(majorDetailOptions(id));
  if (!data) throw notFound();
  const jur = data.major;
  const info = data.details;
  return <>
        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-border bg-soft p-5 sm:flex-row sm:items-center">
          <JurusanVisual jurusan={jur} priority className="aspect-[4/3] w-full rounded-xl object-cover sm:size-28" />
          <div>
            <h2 className="text-2xl font-semibold">{jur.icon} {jur.nama}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{jur.deskripsi}</p>
          </div>
        </div>
        <p className="mt-4 rounded-xl bg-secondary/60 px-4 py-3 text-sm text-secondary-foreground">Kamu tidak harus sudah menguasai semuanya sebelum masuk SMK. Daftar ini menunjukkan kemampuan yang akan dilatih selama belajar.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <SkillList title="Keterampilan teknis" icon={<Wrench className="size-5 text-primary" />} items={jur.hardSkill} tone="bg-primary" />
          <SkillList title="Sikap dan karakter" icon={<Heart className="size-5 text-primary" />} items={jur.softSkill} tone="bg-accent" />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Persentase menunjukkan tingkat pentingnya kemampuan dalam jurusan, bukan nilai atau syarat masuk.</p>

        <section className="mt-7">
          <h3 className="flex items-center gap-2 text-xl font-semibold"><Lightbulb className="size-5 text-primary" /> Mulai melatih dari sekarang</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {info.latihan.map((latihan, i) => (
              <div key={latihan} className="rounded-2xl border border-border bg-card p-4">
                <span className="grid size-7 place-items-center rounded-full bg-secondary text-xs font-bold text-primary">{i + 1}</span>
                <p className="mt-3 text-sm leading-relaxed">{latihan}</p>
              </div>
            ))}
          </div>
        </section>

  </>;
}
