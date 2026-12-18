import type { Metadata } from "next";
import Link from "next/link";
import { FRAMES, type FrameGroup } from "@/lib/frames";

export const metadata: Metadata = {
  title: "Frame index · Creators.app",
};

const GROUPS: FrameGroup[] = ["Auth", "Bookings"];

export default function FramesPage() {
  return (
    <main className="mx-auto max-w-[960px] px-6 py-12">
      <h1 className="text-[24px] leading-8 font-semibold text-ink-strong">Frame index</h1>
      <p className="mt-1 text-[14px] text-ink-secondary">
        Every Figma frame and the URL that reproduces it. Open a link to see that exact state.
      </p>

      {GROUPS.map((group) => (
        <section key={group} aria-labelledby={`group-${group}`} className="mt-10">
          <h2
            id={`group-${group}`}
            className="flex items-center gap-2 text-[12px] font-semibold tracking-[0.06em] text-ink-tertiary uppercase"
          >
            {group}
            <span className="rounded-full bg-surface-subtle px-2 py-0.5 text-[11px] text-ink-secondary">
              {FRAMES[group].length}
            </span>
          </h2>
          <ul className="mt-3 divide-y divide-line overflow-hidden rounded-panel border border-line">
            {FRAMES[group].map((frame) => (
              <li key={frame.name}>
                <Link
                  href={frame.href}
                  className="flex items-center justify-between gap-6 px-4 py-3 hover:bg-surface-subtle focus-visible:bg-surface-subtle"
                >
                  <span className="text-[14px] font-medium text-ink">{frame.name}</span>
                  <span className="shrink-0 font-mono text-[12px] text-ink-tertiary">
                    {decodeURIComponent(frame.href)}
                    <span className="ml-3 text-ink-disabled">1440×{frame.height}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
