import { Handshake } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { introCopy } from "../copy";

const RINGS = [180, 300, 420];

/** Decorative tilted request card and brand ping on the right of the C0 hero. */
export function RequestPreview() {
  const { preview } = introCopy;

  return (
    // Below 1280px the hero is too narrow for the tilted card beside the copy, so it is left out.
    <div aria-hidden className="pointer-events-none absolute inset-0 select-none max-xl:hidden">
      {RINGS.map((size) => (
        <span
          key={size}
          className="absolute rounded-full border border-[#2d2c31]"
          style={{ width: size, height: size, left: 907 - size / 2, top: 201 - size / 2 }}
        />
      ))}

      <div className="absolute top-[127px] left-[715px] h-[108px] w-[258px] rotate-[3.15deg] rounded-[12px] bg-white px-4 pt-[15px] shadow-[0_12px_32px_rgb(0_0_0/0.25)]">
        <div className="flex items-center gap-2.5">
          <Avatar initials={preview.initial} tone="light" size={24} className="text-[10px] font-semibold" />
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] leading-4 font-semibold text-ink-strong">{preview.name}</p>
            <p className="text-[10px] leading-[14px] whitespace-nowrap text-ink-secondary">{preview.detail}</p>
          </div>
          <p className="mt-2 text-[13px] font-semibold text-ink-strong">{preview.price}</p>
        </div>
        <div className="mt-[9px] flex gap-[7px]">
          <span className="flex h-[33px] flex-1 items-center justify-center rounded-control border border-line text-[13px] font-semibold text-ink-strong">
            {preview.decline}
          </span>
          <span className="flex h-[33px] flex-1 items-center justify-center rounded-control bg-ink-strong text-[13px] font-semibold text-white">
            {preview.accept}
          </span>
        </div>
      </div>

      <span className="absolute top-[261px] left-[828px] flex h-[26px] w-[162px] items-center justify-center gap-1.5 rounded-full bg-white text-[10.5px] font-semibold text-ink-strong">
        <Handshake className="size-3" strokeWidth={1.75} />
        {preview.brandPing}
      </span>
    </div>
  );
}
