import "./globals.css";
import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { ThemeInit } from "@/components/ThemeInit";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.headline}`,
  description: profile.summary,
  metadataBase: new URL(profile.links.portfolio || "http://localhost:3000"),
  openGraph: {
    title: `${profile.name} — ${profile.headline}`,
    description: profile.summary,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.headline}`,
    description: profile.summary
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeInit />
        {children}
      </body>
    </html>
  );
}
