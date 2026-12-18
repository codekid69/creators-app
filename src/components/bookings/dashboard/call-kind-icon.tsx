import { Phone, Video } from "lucide-react";
import type { CallKind } from "@/lib/data";
import { cn } from "@/lib/cn";

/** Video camera or phone glyph next to a call's type ("Video · 30 min"). */
export function CallKindIcon({ kind, className }: { kind: CallKind; className?: string }) {
  const Icon = kind === "video" ? Video : Phone;
  return <Icon aria-hidden className={cn("size-3.5 shrink-0", className)} strokeWidth={1.5} />;
}
