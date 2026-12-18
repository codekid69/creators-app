import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Only used by the lo-fi dummy landing page, which the Figma draws in Inter. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://creators-app-mu.vercel.app"),
  title: { default: "Creators.app", template: "%s · Creators.app" },
  description: "Get booked for 1:1 calls by fans and brands. Login, onboarding and bookings flows built from the Figma design.",
  applicationName: "Creators.app",
  openGraph: {
    type: "website",
    siteName: "Creators.app",
    title: "Creators.app",
    description: "Login, onboarding and bookings flows built from the Figma design.",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
