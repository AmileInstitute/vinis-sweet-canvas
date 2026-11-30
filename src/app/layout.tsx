import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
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
    default: `${site.name} — Fresh Cream Eggless Cakes in Dublin & Meath`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    locale: "en_IE",
  },
};

export const viewport: Viewport = {
  themeColor: "#f6e4df",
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
