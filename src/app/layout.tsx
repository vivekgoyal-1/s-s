import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { ExperienceProvider } from "@/components/ui/ExperienceProvider";
import { GrainOverlay } from "@/components/effects/GrainOverlay";
import { Nav } from "@/components/ui/Nav";
import { AudioToggle } from "@/components/ui/AudioToggle";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const title = "Sweety & Shyam · 22 June 2026";
const description =
  "Padharo — a royal Marwari wedding invitation. Sweety & Shyam request the honour of your presence at RTC Palace, Bhiwani, on the 22nd of June, 2026.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sweety-weds-shyam.vercel.app"),
  title,
  description,
  applicationName: "Padharo · Sweety & Shyam",
  keywords: ["wedding", "Sweety", "Shyam", "Marwari", "Bhiwani", "invitation"],
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/posters/palace-courtyard.jpg", width: 1280, height: 720, alt: "Sweety & Shyam" }],
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#1A0907",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-ivory font-body text-ink antialiased">
        <ExperienceProvider>
          <GrainOverlay />
          <ScrollProgress />
          <Nav />
          <AudioToggle />
          {children}
        </ExperienceProvider>
      </body>
    </html>
  );
}
