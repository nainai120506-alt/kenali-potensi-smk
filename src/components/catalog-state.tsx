import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
export function CatalogError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return <div className="mx-auto max-w-2xl p-8 text-center"><h1 className="text-2xl font-semibold">Informasi belum dapat dimuat</h1><p className="mt-3 text-muted-foreground">Coba lagi untuk membaca informasi jurusan.</p><button onClick={async () => { await router.invalidate(); reset(); }} className="mt-5 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">Coba lagi</button></div>;
}
export function CatalogNotFound() {
  return <div className="p-8 text-center"><h1 className="text-2xl">Jurusan tidak ditemukan</h1><Link to="/jurusan" search={{}} className="mt-4 block text-primary">Kembali ke daftar bidang</Link></div>;
}
