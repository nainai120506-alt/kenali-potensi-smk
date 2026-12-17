import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoAsset from "@/assets/logo-kompas.png.asset.json";
const logo = logoAsset.url;

const NAV = [
  { to: "/jurusan", label: "Informasi Jurusan" },
  { to: "/pekerjaan", label: "Prospek Kerja" },
  { to: "/kemampuan", label: "Kemampuan" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
          <img src={logo} alt="Logo Kenali Potensimu" width={1024} height={1024} className="size-9 object-contain" />
          Kenali Potensimu
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-primary" activeProps={{ className: "bg-secondary text-primary" }}>
              {n.label}
            </Link>
          ))}
          <Link to="/tes-minat" className="ml-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90">
            Tes Minat
          </Link>
        </nav>
        <button className="rounded-lg p-2 hover:bg-secondary md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {[...NAV, { to: "/tes-minat", label: "Tes Minat" } as const].map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-border bg-secondary/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 py-8 text-center">
        <div className="flex items-center gap-2">
          <img src={logo} alt="" width={1024} height={1024} loading="lazy" className="size-8 object-contain" />
          <p className="font-display text-xl font-semibold">Kenali Potensimu</p>
        </div>
        <p className="max-w-md text-sm text-muted-foreground">Panduan eksplorasi jurusan SMK di Kota Padang, Sumatera Barat. Kenali pilihanmu dan siapkan masa depanmu.</p>
        <p className="text-xs text-muted-foreground">Foto kegiatan: <a href="https://unsplash.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-primary">Unsplash</a></p>
      </div>
    </footer>
  );
}

export function PageHero({ emoji, title, subtitle }: { emoji: string; title: string; subtitle: string }) {
  return (
    <section className="border-b border-border/60 bg-hero">
      <div className="mx-auto max-w-3xl px-4 py-10 text-center">
        <div className="text-3xl" aria-hidden="true">{emoji}</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{subtitle}</p>
      </div>
    </section>
  );
}
