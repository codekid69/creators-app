import type { Metadata } from "next";
import { readState } from "@/lib/demo";
import { PROFILE_STATES } from "./profile-state";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = {
  title: "Complete your profile · Creators.app",
};

type ProfilePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/**
 * 3f Profile Completion (PRO-001). `?state=` opens any other 3f frame:
 * photo, filled, username-taken, file-too-large, photo-required, crop, upload-failed.
 */
export default async function ProfilePage({ searchParams }: ProfilePageProps) {
  const { state } = await searchParams;
  return <ProfileForm initialState={readState(state, PROFILE_STATES)} />;
}
