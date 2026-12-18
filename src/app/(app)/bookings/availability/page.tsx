import type { Metadata } from "next";
import { readState } from "@/lib/demo";
import { AvailabilityScreen } from "@/components/availability/availability-screen";
import { AVAILABILITY_STATES } from "@/components/availability/presets";

export const metadata: Metadata = { title: "Availability · Creators.app" };

type AvailabilityPageProps = {
  searchParams: Promise<{ state?: string | string[] }>;
};

export default async function AvailabilityPage({ searchParams }: AvailabilityPageProps) {
  const state = readState((await searchParams).state, AVAILABILITY_STATES);
  // A new key remounts the screen, so moving between forced states starts each one fresh.
  return <AvailabilityScreen key={state ?? "live"} state={state} />;
}
