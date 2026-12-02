import type { Metadata } from "next";
import { Collection } from "@/components/Collection";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Promo } from "@/components/Promo";
import { SiteShell } from "@/components/SiteShell";
import { Story } from "@/components/Story";
import { JsonLd, homeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <SiteShell>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <Marquee />
      <Promo />
      <Collection />
      <Story />
      <Contact />
      <Faq />
    </SiteShell>
  );
}
