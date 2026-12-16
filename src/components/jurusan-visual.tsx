import { FOTO } from "@/lib/images";
import type { Jurusan } from "@/lib/jurusan";

export function JurusanVisual({ jurusan, className = "", priority = false }: { jurusan: Jurusan; className?: string; priority?: boolean }) {
  const foto = FOTO[jurusan.id];
  return foto ? <img src={foto} alt={`Kegiatan yang berkaitan dengan ${jurusan.nama}`} width={800} height={600} {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} className={`object-cover ${className}`} />
    : <div className={`grid place-items-center bg-secondary text-primary ${className}`} role="img" aria-label={`Ilustrasi ${jurusan.nama}`}><span className="text-5xl" aria-hidden="true">{jurusan.icon}</span></div>;
}
