import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { baseOpenGraph, homeDescription, homeTitle, keywords } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

// Display: Fraunces with the "soft" axis maxed — bold, rounded, warm and very readable.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
});

// Text: crisp grotesk, used at a medium weight for comfortable reading.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.name}`,
  },
  description: homeDescription,
  applicationName: site.name,
  keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "food",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    ...baseOpenGraph,
    title: homeTitle,
    description: homeDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
  appleWebApp: { title: site.shortName, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#f3e1dc",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IE" className={`${fraunces.variable} ${instrument.variable} antialiased`}>
      <body className="pb-tabbar min-h-screen overflow-x-hidden">{children}</body>
    </html>
  );
}
