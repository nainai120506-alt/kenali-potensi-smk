import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { BIDANG, SUMBER_SPEKTRUM } from "@/lib/bidang";
import { ALIAS, bidangJurusan, cariJurusan, type KatalogSearch } from "@/lib/catalog";
import { JURUSAN, getJurusan } from "@/lib/jurusan";
import { JurusanVisual } from "./jurusan-visual";

export type ExplorerRoute = "/jurusan" | "/pekerjaan" | "/kemampuan";
export function JurusanExplorer({ to, search, onSearch, children }: { to: ExplorerRoute; search: KatalogSearch; onSearch: (s: KatalogSearch) => void; children?: ReactNode }) {
  const j = search.j ? getJurusan(search.j) : null;
  const b = BIDANG.find((x) => x.id === (j ? bidangJurusan(j.id) : search.b));
  const list = b ? cariJurusan(b.id, search.q) : [];
  return <div className="mx-auto max-w-5xl px-4 py-8">
    <nav aria-label="Tahapan eksplorasi" className="mb-7 flex flex-wrap items-center gap-2 text-sm">
      <Link to={to} search={{}} className={`rounded-full px-3 py-1.5 ${!b ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}>1. Pilih Bidang</Link>
      <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
      {b ? <Link to={to} search={{ b: b.id }} className={`rounded-full px-3 py-1.5 ${!j ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}>2. Pilih Jurusan</Link> : <span className="text-muted-foreground">2. Pilih Jurusan</span>}
      <ArrowRight className="size-4 text-muted-foreground" aria-hidden="true" />
      <span className={j ? "rounded-full bg-primary px-3 py-1.5 text-primary-foreground" : "text-muted-foreground"}>3. Lihat Informasi</span>
    </nav>
    {!b ? <>
      <h2 className="text-2xl font-semibold">Pilih bidang keahlianmu</h2>
      <p className="mt-2 text-sm text-muted-foreground">{BIDANG.length} bidang • {JURUSAN.length} jurusan. Mulai dari bidang yang ingin kamu kenali.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BIDANG.map((bidang) => <Link key={bidang.id} to={to} search={{ b: bidang.id }} className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40 hover:shadow-glow">
          <span className="grid size-12 place-items-center rounded-xl bg-secondary text-2xl" aria-hidden="true">{bidang.icon}</span>
          <h3 className="mt-4 text-lg font-semibold">{bidang.nama}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{bidang.deskripsi}</p>
          <span className="mt-4 text-xs font-medium text-muted-foreground">{cariJurusan(bidang.id).length} jurusan</span>
          <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary">Lihat jurusan <ArrowRight className="size-4" /></span>
        </Link>)}
      </div>
      <div className="mt-6 rounded-xl bg-secondary/60 p-4 text-sm leading-relaxed text-secondary-foreground">
        Panduan untuk eksplorasi SMK di Kota Padang, Sumatera Barat. Nama dan pembukaan jurusan dapat berbeda antar sekolah dan tahun penerimaan. Konfirmasi ketersediaan langsung ke sekolah tujuan; katalog ini bukan daftar resmi sekolah penyelenggara.
        <a href={SUMBER_SPEKTRUM} target="_blank" rel="noreferrer" className="mt-2 block font-semibold underline underline-offset-4">Rujukan penamaan: Spektrum Keahlian Direktorat SMK ↗</a>
      </div>
    </> : <>
      <Link to={to} search={j ? { b: b.id, ...(search.q ? { q: search.q } : {}) } : {}} className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft className="size-4" />{j ? "Kembali ke daftar jurusan" : "Kembali ke daftar bidang"}</Link>
      {j ? <>
        <p className="mt-4 text-xs font-semibold text-primary">{b.nama}</p>
        {ALIAS[j.id] && <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Nama terkait/alternatif: {ALIAS[j.id]?.join(", ")}. Nama pada sekolah dapat mengikuti spektrum atau kurikulum berbeda.</p>}
        {children}
      </> : <>
        <h2 className="mt-5 text-2xl font-semibold">{b.icon} {b.nama}</h2>
        <p className="mt-2 text-sm text-muted-foreground">Pilih jurusan untuk melihat informasi lengkapnya.</p>
        <label className="mt-5 flex max-w-lg items-center gap-3 rounded-xl border border-input bg-card px-4 py-3"><Search className="size-4 shrink-0 text-muted-foreground" /><span className="sr-only">Cari jurusan dalam bidang</span><input aria-label="Cari jurusan dalam bidang" value={search.q ?? ""} onChange={(e) => onSearch({ b: b.id, ...(e.target.value ? { q: e.target.value } : {}) })} placeholder="Cari nama atau singkatan jurusan…" className="w-full min-w-0 bg-transparent text-sm outline-hidden focus-visible:ring-2 focus-visible:ring-ring" /></label>
        <p className="mt-4 text-sm text-muted-foreground" role="status">Menampilkan {list.length} jurusan.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((jur) => <Link key={jur.id} to={to} search={{ b: b.id, j: jur.id, ...(search.q ? { q: search.q } : {}) }} className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/40 hover:shadow-glow">
            <JurusanVisual jurusan={jur} className="aspect-[16/10] w-full" />
            <div className="p-5"><p className="text-xs font-semibold text-primary">{jur.singkatan}</p><h3 className="mt-1 text-lg font-semibold">{jur.nama}</h3><p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{jur.deskripsi}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">Lihat informasi <ArrowRight className="size-4" /></span></div>
          </Link>)}
        </div>
        {!list.length && <div className="mt-5 rounded-xl border border-border bg-card p-6 text-sm">Tidak ada jurusan yang sesuai. <Link to={to} search={{ b: b.id }} className="font-semibold text-primary underline">Hapus pencarian</Link></div>}
      </>}
    </>}
  </div>;
}
