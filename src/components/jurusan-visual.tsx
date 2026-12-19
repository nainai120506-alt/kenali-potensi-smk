import { FOTO } from "@/lib/images";
import type { Jurusan } from "@/lib/jurusan";

export function JurusanVisual({ jurusan, className = "", priority = false }: { jurusan: Jurusan; className?: string; priority?: boolean }) {
  const foto = FOTO[jurusan.id];
  return <img src={foto} alt={`Kegiatan yang berkaitan dengan ${jurusan.nama}`} width={800} height={600} {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} className={`object-cover ${className}`} />;
}
