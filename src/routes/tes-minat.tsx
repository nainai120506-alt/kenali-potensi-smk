import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from "lucide-react";
import { PERTANYAAN, hitungHasil, hitungBidang } from "@/lib/quiz";
import { getJurusan } from "@/lib/jurusan";
import { JurusanVisual } from "@/components/jurusan-visual";
import { PageHero } from "@/components/site-layout";

export const Route = createFileRoute("/tes-minat")({
  head: () => ({
    meta: [
      { title: "Tes Minat Jurusan SMK — Kenali Potensimu" },
      { name: "description", content: "Eksplorasi minat melalui 25 pertanyaan untuk delapan bidang dan 51 jurusan SMK. Panduan bagi siswa SMP di Kota Padang." },
      { property: "og:title", content: "Tes Minat Jurusan SMK" },
      { property: "og:description", content: "Kenali minat pada bidang dan jurusan SMK di Kota Padang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const [mulai, setMulai] = useState(false);
  const [idx, setIdx] = useState(0);
  const [jawaban, setJawaban] = useState<(number | undefined)[]>([]);
  const [selesai, setSelesai] = useState(false);
  const hasil = useMemo(() => (selesai ? hitungHasil(jawaban) : []), [selesai, jawaban]);

  const reset = () => { setIdx(0); setJawaban([]); setSelesai(false); setMulai(true); };

  if (!mulai)
    return (
      <>
        <PageHero emoji="🧭" title="Tes Minat" subtitle="Jawab 25 pertanyaan dengan jujur sesuai dirimu. Tidak ada jawaban benar atau salah!" />
        <div className="mx-auto max-w-2xl px-4 py-12 text-center">
          <div className="grid gap-4 sm:grid-cols-3">
            {[["📝", "25 pertanyaan"], ["🎯", "8–12 pilihan jawaban"], ["⏱️", "Waktu fleksibel"]].map(([e, t]) => (
              <div key={t} className="rounded-3xl border border-border bg-card p-5 shadow-sm"><p className="text-3xl">{e}</p><p className="mt-2 font-bold">{t}</p></div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">10 pertanyaan mengenal bidang dan 15 pertanyaan tentang kegiatan jurusan. Pilih yang ingin kamu pelajari, bukan yang sudah kamu kuasai. Hasilnya adalah panduan refleksi, bukan tes psikologi atau syarat penerimaan sekolah.</p>
          <button onClick={() => setMulai(true)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-glow transition hover:scale-105">
            Mulai Tes Sekarang <ArrowRight />
          </button>
        </div>
      </>
    );

  if (selesai) {
    const [top, ...lain] = hasil;
    if (!top) return null;
    const jur = getJurusan(top.id);
    const bidang = hitungBidang(jawaban);
    const utama = bidang[0]!;
    const setara = hasil.filter((h) => h.persen === top.persen).length;
    const spesifik = jawaban.slice(10).some((op, i) => op !== undefined && (PERTANYAAN[i + 10]?.opsi[op]?.ke.length ?? 0) > 0);
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <section className="mb-6 rounded-2xl border border-border bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Bidang keahlian yang paling sesuai</p>
          <h2 className="mt-2 text-2xl font-semibold">{utama.icon} {utama.nama}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{utama.persen}% jawaban pengenalan bidangmu mengarah ke bidang ini ({utama.alasan.length} dari 10). Ini berbeda dari persentase kecocokan jurusan yang juga memperhitungkan kegiatan spesifik.</p>
          <div className="mt-4 flex flex-wrap gap-2">{bidang.filter((b) => b.persen > 0).map((b) => <Link key={b.id} to="/jurusan" search={{ b: b.id }} className="rounded-full bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground">{b.nama} · {b.persen}%</Link>)}</div>
          {bidang.filter((b) => b.persen === utama.persen).length > 1 && <p className="mt-3 text-xs text-muted-foreground">Beberapa bidang memperoleh hasil yang sama. Kamu bisa mengeksplorasi semuanya.</p>}
        </section>
        {!spesifik && <p className="mb-5 rounded-xl bg-secondary p-4 text-sm">Minat pada kegiatan jurusan belum terlihat. Rekomendasi berikut baru berdasarkan pengenalan bidang; coba pengalaman praktik sebelum memilih.</p>}
        <div className="overflow-hidden rounded-3xl bg-hero text-foreground shadow-glow">
          <div className="grid md:grid-cols-[1fr_1.3fr]">
            <JurusanVisual jurusan={jur} priority className="h-full min-h-48 max-h-80 w-full" />
            <div className="p-8">
              <p className="flex items-center gap-2 font-bold text-primary"><Trophy className="size-5" /> Jurusan yang direkomendasikan</p>
              <p className="mt-3 font-display text-7xl font-bold text-primary">{top.persen}%</p>
              <h1 className="mt-1 text-2xl font-bold text-foreground">kecocokan minat dengan {jur.nama} {jur.icon}</h1>
              <p className="mt-3 text-sm opacity-90">{jur.deskripsi}</p>
              {setara > 1 && <p className="mt-3 text-xs">Ada {setara} jurusan dengan persentase yang sama; urutan bukan penentu pilihan terbaik.</p>}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-bold">Kenapa {top.persen}%?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Kamu memilih {top.alasan.length} jawaban yang berkaitan dengan {jur.singkatan}. Pertanyaan bidang bernilai 0,4 poin dan kegiatan spesifik bernilai 2 poin. Total {Number(top.skor.toFixed(1))} dari {Number(top.maks.toFixed(1))} poin yang mungkin diperoleh menghasilkan {top.persen}% (dibulatkan). Jawabanmu mengarah pada kegiatan berikut:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {top.alasan.map((a) => <li key={a} className="rounded-xl bg-secondary px-3 py-2 text-sm">💡 “{a}”</li>)}
          </ul>
          <p className="mt-4 text-sm">
            Kemampuan seperti <b>{jur.softSkill.map((s) => s.nama.toLowerCase()).join(", ")}</b> sangat dibutuhkan di jurusan ini, dan dapat kamu kembangkan selama belajar. Tes ini mengukur ketertarikan, bukan kemampuanmu saat ini. Peluang kariermu antara lain: <b>{jur.pekerjaan.map((p) => p.judul).join(", ")}</b>.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Hasil ini bukan jaminan keberhasilan, pengukuran psikologis baku, atau keputusan penerimaan sekolah. Periksa ketersediaan jurusan di sekolah Kota Padang dan diskusikan pilihanmu dengan guru serta keluarga.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/jurusan" search={{ j: top.id }} className="rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">Lihat informasi jurusan</Link>
            <Link to="/kemampuan" search={{ j: top.id }} className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">Lihat kemampuan {jur.singkatan}</Link>
            <Link to="/pekerjaan" search={{ j: top.id }} className="rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">Lihat prospek kerja</Link>
          </div>
        </div>

        <h2 className="mt-10 text-2xl font-bold">Jurusan lain yang juga cocok</h2>
        <div className="mt-4 space-y-3">
          {lain.filter((h) => h.persen > 0).slice(0, 5).map((h) => {
            const j = getJurusan(h.id);
            return (
              <Link key={h.id} to="/jurusan" search={{ j: h.id }} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-3">
                <JurusanVisual jurusan={j} className="size-14 rounded-xl [&_span]:text-2xl" />
                <div className="min-w-0">
                  <p className="truncate font-bold">{j.icon} {j.nama}</p>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-hero" style={{ width: `${h.persen}%` }} /></div>
                  {h.alasan[0] && <p className="mt-1 truncate text-xs text-muted-foreground">Karena kamu memilih “{h.alasan[0]}”</p>}
                </div>
                <p className="text-xl font-bold text-primary">{h.persen}%</p>
              </Link>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <button onClick={reset} className="inline-flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 font-bold text-primary hover:bg-secondary"><RotateCcw className="size-4" /> Ulangi Tes</button>
        </div>
      </div>
    );
  }

  const q = PERTANYAAN[idx];
  if (!q) return null;
  const terpilih = jawaban[idx];
  const progress = ((idx + 1) / PERTANYAAN.length) * 100;
  const pilih = (i: number) => { const n = [...jawaban]; n[idx] = i; setJawaban(n); };
  const terakhir = idx === PERTANYAAN.length - 1;

  return (
    <div className="bg-soft">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="flex justify-between text-sm font-bold"><span>Pertanyaan {idx + 1} dari {PERTANYAAN.length}</span><span className="text-primary">{Math.round(progress)}%</span></div>
        <p className="mt-2 text-xs text-muted-foreground">{idx < 10 ? "Mengenal bidang keahlian" : "Mengenal kegiatan jurusan"}</p>
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-hero transition-all" style={{ width: `${progress}%` }} /></div>
        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-glow md:p-8">
          <h1 className="text-2xl font-bold md:text-3xl">{q.tanya}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Pilih satu jawaban yang paling menggambarkan dirimu.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {q.opsi.map((op, i) => (
              <button key={op.teks} onClick={() => pilih(i)} aria-pressed={terpilih === i} className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition ${terpilih === i ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60 hover:bg-secondary"}`}>
                <span className="text-2xl">{op.emoji}</span>{op.teks}
              </button>
            ))}
          </div>
          <div className="mt-8 flex justify-between gap-3">
            <button disabled={idx === 0} onClick={() => setIdx(idx - 1)} className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold text-muted-foreground disabled:opacity-30"><ArrowLeft className="size-4" /> Kembali</button>
            <button disabled={terpilih === undefined} onClick={() => (terakhir ? setSelesai(true) : setIdx(idx + 1))} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-glow disabled:opacity-40">
              {terakhir ? "Lihat Hasil" : "Lanjut"} <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
