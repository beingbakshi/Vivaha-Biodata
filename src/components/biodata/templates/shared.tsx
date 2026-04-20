import type { Biodata } from "@/lib/biodata";
import { User } from "lucide-react";

export type TemplateProps = { data: Biodata };

export function Photo({
  src,
  ring,
  rounded = "rounded-md",
}: {
  src?: string;
  ring?: string;
  rounded?: string;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt="profile"
        className={`h-full w-full object-cover ${rounded}`}
        crossOrigin="anonymous"
      />
    );
  }
  return (
    <div
      className={`flex h-full w-full items-center justify-center ${rounded}`}
      style={{ background: ring ?? "#f3eee2" }}
    >
      <User className="h-16 w-16 text-neutral-400" />
    </div>
  );
}

export function Row({
  label,
  value,
  labelW = 140,
}: {
  label: string;
  value?: string | null;
  labelW?: number;
}) {
  if (!value) return null;
  return (
    <div
      className="grid gap-3 py-1.5 text-[13px] leading-snug"
      style={{ gridTemplateColumns: `${labelW}px 1fr` }}
    >
      <div className="font-medium text-neutral-600">{label}</div>
      <div className="text-neutral-900">{value}</div>
    </div>
  );
}
