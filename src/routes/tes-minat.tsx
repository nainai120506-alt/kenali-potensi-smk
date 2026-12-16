import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, Trophy } from "lucide-react";
import { PERTANYAAN, hitungHasil } from "@/lib/quiz";
import { getJurusan } from "@/lib/jurusan";
import { FOTO } from "@/lib/images";
import { PageHero } from "@/components/site-layout";

export const Route = createFileRoute("/tes-minat")({
  head: () => ({
    meta: [
      { title: "Tes Minat Jurusan SMK — Kenali Potensimu" },
      { name: "description", content: "Jawab 25 pertanyaan refleksi diri dan temukan jurusan SMK yang paling cocok untukmu." },
      { property: "og:title", content: "Tes Minat Jurusan SMK" },
      { property: "og:description", content: "Temukan jurusan SMK yang paling cocok untukmu." },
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
            {[["📝", "25 pertanyaan"], ["🎯", "7–10 pilihan jawaban"], ["⏱️", "± 7 menit"]].map(([e, t]) => (
              <div key={t} className="rounded-3xl border border-border bg-card p-5 shadow-sm"><p className="text-3xl">{e}</p><p className="mt-2 font-bold">{t}</p></div>
            ))}
          </div>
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
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="overflow-hidden rounded-3xl bg-hero text-slate-800 shadow-glow">
          <div className="grid md:grid-cols-[1fr_1.3fr]">
            <img src={FOTO[top.id]} alt={jur.nama} className="h-full max-h-80 w-full object-cover" />
            <div className="p-8">
              <p className="flex items-center gap-2 font-bold text-blue-800"><Trophy className="size-5" /> Hasil Tes Minatmu</p>
              <p className="mt-3 font-display text-7xl font-bold text-blue-900">{top.persen}%</p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">cocok dengan jurusan {jur.nama} {jur.icon}</h1>
              <p className="mt-3 text-sm opacity-90">{jur.deskripsi}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
          <h2 className="text-xl font-bold">Kenapa {top.persen}%?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Dari pertanyaan yang berhubungan dengan {jur.singkatan}, kamu memilih {top.alasan.length} jawaban yang sangat sesuai dengan karakter siswa {jur.singkatan}. Jawaban-jawabanmu menunjukkan minat pada hal-hal seperti:
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {top.alasan.map((a) => <li key={a} className="rounded-xl bg-secondary px-3 py-2 text-sm">💡 “{a}”</li>)}
          </ul>
          <p className="mt-4 text-sm">
            Kemampuan seperti <b>{jur.softSkill.map((s) => s.nama.toLowerCase()).join(", ")}</b> sangat dibutuhkan di jurusan ini, dan jawabanmu menunjukkan kamu punya bibitnya. Peluang kariermu antara lain: <b>{jur.pekerjaan.map((p) => p.judul).join(", ")}</b>.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/kemampuan" search={{ j: top.id }} className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">Lihat kemampuan {jur.singkatan}</Link>
            <Link to="/pekerjaan" search={{ j: top.id }} className="rounded-full bg-secondary px-4 py-2 text-sm font-bold text-secondary-foreground">Lihat prospek kerja</Link>
          </div>
        </div>

        <h2 className="mt-10 text-2xl font-bold">Jurusan lain yang juga cocok</h2>
        <div className="mt-4 space-y-3">
          {lain.slice(0, 5).map((h) => {
            const j = getJurusan(h.id);
            return (
              <div key={h.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-border bg-card p-3">
                <img src={FOTO[h.id]} alt="" className="size-14 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate font-bold">{j.icon} {j.nama}</p>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-hero" style={{ width: `${h.persen}%` }} /></div>
                  {h.alasan[0] && <p className="mt-1 truncate text-xs text-muted-foreground">Karena kamu memilih “{h.alasan[0]}”</p>}
                </div>
                <p className="text-xl font-bold text-primary">{h.persen}%</p>
              </div>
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
        <div className="mt-2 h-3 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-hero transition-all" style={{ width: `${progress}%` }} /></div>
        <div className="mt-6 rounded-3xl border border-border bg-card p-6 shadow-glow md:p-8">
          <h1 className="text-2xl font-bold md:text-3xl">{q.tanya}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Pilih satu jawaban yang paling menggambarkan dirimu.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {q.opsi.map((op, i) => (
              <button key={op.teks} onClick={() => pilih(i)} className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition ${terpilih === i ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary/60 hover:bg-secondary"}`}>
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
