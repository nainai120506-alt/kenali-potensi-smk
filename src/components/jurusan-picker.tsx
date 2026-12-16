import { JURUSAN, type JurusanId } from "@/lib/jurusan";
import { FOTO } from "@/lib/images";

export function JurusanPicker({ value, onChange }: { value: JurusanId; onChange: (id: JurusanId) => void }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-3">
      {JURUSAN.map((j) => (
        <button key={j.id} onClick={() => onChange(j.id)} className={`flex shrink-0 items-center gap-2 rounded-2xl border-2 p-1.5 pr-4 text-sm font-bold transition ${value === j.id ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-card hover:border-primary/50"}`}>
          <img src={FOTO[j.id]} alt="" className="size-9 rounded-xl object-cover" />
          {j.singkatan}
        </button>
      ))}
    </div>
  );
}

export const jurusanSearch = (s: Record<string, unknown>): { j?: JurusanId } => {
  const v = s["j"];
  return typeof v === "string" && JURUSAN.some((x) => x.id === v) ? { j: v as JurusanId } : {};
};
