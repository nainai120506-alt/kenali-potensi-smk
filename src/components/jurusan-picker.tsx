import { JURUSAN, type JurusanId } from "@/lib/jurusan";
import { JurusanVisual } from "./jurusan-visual";

export function JurusanPicker({ value, onChange }: { value: JurusanId; onChange: (id: JurusanId) => void }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-3">
      {JURUSAN.map((j) => (
        <button key={j.id} onClick={() => onChange(j.id)} className={`flex shrink-0 items-center gap-2 rounded-2xl border-2 p-1.5 pr-4 text-sm font-bold transition ${value === j.id ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-card hover:border-primary/50"}`}>
          <JurusanVisual jurusan={j} className="size-9 rounded-xl [&_span]:text-xl" />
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
