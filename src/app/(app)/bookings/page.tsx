import type { Metadata } from "next";
import { BookingsScreen } from "@/components/bookings/bookings-screen";
import { parseBookingsView, type BookingsSearchParams } from "@/components/bookings/views";

export const metadata: Metadata = {
  title: "Bookings · Creators.app",
};

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<BookingsSearchParams>;
}) {
  return <BookingsScreen view={parseBookingsView(await searchParams)} />;
}
