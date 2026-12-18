import type { Metadata } from "next";
import { WebsiteSetup } from "./website-setup";

export const metadata: Metadata = {
  title: "Your website · Creators.app",
};

export default function WebsitePage() {
  return <WebsiteSetup />;
}
