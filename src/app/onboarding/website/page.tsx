import type { Metadata } from "next";
import { WebsiteSetup } from "./website-setup";

export const metadata: Metadata = {
  title: "Your website",
};

export default function WebsitePage() {
  return <WebsiteSetup />;
}
