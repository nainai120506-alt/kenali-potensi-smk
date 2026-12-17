import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Briefcase, Brain, ClipboardCheck } from "lucide-react";
import heroAsset from "@/assets/hero-siswa-smk.png.asset.json";
const hero = heroAsset.url;
import { BIDANG } from "@/lib/bidang";
import { JURUSAN } from "@/lib/jurusan";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kenali Potensimu — Eksplorasi SMK di Kota Padang" },
      { name: "description", content: "Panduan eksplorasi jurusan SMK di Kota Padang untuk siswa SMP: bidang, jurusan, prospek kerja, kemampuan, dan tes minat." },
      { property: "og:title", content: "Kenali Potensimu" },
      { property: "og:description", content: "Kenali bidang dan jurusan SMK untuk merencanakan pendidikan di Kota Padang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FITUR = [
  { to: "/jurusan", icon: BookOpen, judul: "Informasi Jurusan", desc: "Pilih bidang dan kenali materi, alat praktik, serta pilihan kuliah dari 51 jurusan SMK." },
  { to: "/pekerjaan", icon: Briefcase, judul: "Prospek Kerja", desc: "Pilihan karier, tempat kerja, kisaran gaji, dan jenjang yang bisa ditempuh." },
  { to: "/kemampuan", icon: Brain, judul: "Kemampuan", desc: "Keterampilan teknis, sikap penting, dan cara mulai melatihnya." },
  { to: "/tes-minat", icon: ClipboardCheck, judul: "Tes Minat", desc: "Jawab 25 pertanyaan refleksi diri dan lihat jurusan yang paling sesuai." },
] as const;

function Index() {
  return (
    <>
      <section className="border-b border-border/60 bg-hero">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-[1.05fr_0.95fr] md:py-16">
          <div>
            <span className="inline-flex rounded-full border border-primary/15 bg-card/80 px-3 py-1 text-xs font-semibold text-primary">Panduan Eksplorasi Jurusan SMK di Kota Padang</span>
            <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Kenali Potensimu, <span className="text-primary">Temukan Masa Depanmu!</span>
            </h1>
            <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
              Jelajahi berbagai bidang keahlian dan jurusan SMK di Kota Padang. Kenali minatmu, temukan potensi dirimu, dan persiapkan langkah menuju masa depan.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/tes-minat" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:bg-primary/90">
                Mulai Tes Minat <ArrowRight className="size-4" />
              </Link>
              <Link to="/jurusan" className="rounded-full border border-primary/20 bg-card/70 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-card">
                Jelajahi Jurusan
              </Link>
            </div>
          </div>
          <div>
            <img src={hero} alt="Siswa belajar dan berdiskusi di dalam kelas" fetchPriority="high" width={1200} height={900} className="aspect-[4/3] w-full rounded-2xl border border-card object-cover shadow-glow" />
            <p className="mt-3 text-center text-xs text-muted-foreground">{BIDANG.length} bidang • {JURUSAN.length} jurusan • 25 pertanyaan untuk mengenal minatmu</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Mulai langkah demi langkah</p>
          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">Empat cara mengenal pilihanmu</h2>
          <p className="mt-2 text-sm text-muted-foreground">Baca informasinya terlebih dahulu atau langsung coba tes minat.</p>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {FITUR.map((f, i) => (
            <Link key={f.to} to={f.to} className="group flex gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/30 hover:shadow-glow">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
                <f.icon className="size-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Langkah {i + 1}</p>
                <h3 className="mt-0.5 text-lg font-semibold">{f.judul}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">Buka fitur <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-soft py-12">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">Temukan bidang yang menarik untukmu</h2>
              <p className="mt-2 text-sm text-muted-foreground">Mulai dari bidang, pilih jurusan, lalu kenali kegiatan belajar dan gambaran kariernya.</p>
            </div>
            <Link to="/jurusan" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">Lihat semua {JURUSAN.length} jurusan <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BIDANG.map((b) => (
              <Link key={b.id} to="/jurusan" search={{ b: b.id }} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/30">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-xl" aria-hidden="true">{b.icon}</span>
                <span className="min-w-0 text-sm font-semibold">{b.nama}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
