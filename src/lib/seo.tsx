import type { Metadata } from "next";
import { categories, faqs, products, site } from "./site";

/** Bump when the home page content changes meaningfully (used by the sitemap). */
export const siteUpdated = "2026-12-02";

/** Other names people search for: the Instagram/Facebook brand and the domain name. */
export const alternateNames = ["Vini’s Eggless Temptations", "Vini’s Cake Studio", "Vinis Cake Studio"];

export const homeTitle = `Eggless Cakes in Dublin & Meath | ${site.name}`;
export const homeDescription =
  "Fresh cream, 100% eggless custom cakes handmade to order in Dublin & Co. Meath. 16 flavours, birthday and celebration designs, free delivery in selected areas.";

export const keywords = [
  "eggless cakes Dublin",
  "eggless cakes Meath",
  "eggless birthday cakes",
  "custom cakes Dublin",
  "fresh cream cakes",
  "celebration cakes Navan",
  "cakes Rathmines",
  "cakes Adamstown",
  "Indian fusion cakes",
  "rasmalai cake",
];

/** The share card (src/app/opengraph-image.jpg). Sub-pages must list it themselves to keep it. */
export const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${site.name} — fresh cream, 100% eggless celebration cakes in Dublin & Co. Meath`,
};

/** Shared Open Graph fields. Next replaces (not merges) `openGraph` per page, so spread this in. */
export const baseOpenGraph = {
  siteName: site.name,
  locale: "en_IE",
  type: "website",
  images: [shareImage],
} satisfies NonNullable<Metadata["openGraph"]>;

/** Twitter/X card for sub-pages (same image as Open Graph). */
export function twitterCard(title: string, description: string): Metadata["twitter"] {
  return { card: "summary_large_image", title, description, images: [shareImage] };
}

const abs = (path: string) => new URL(path, site.url).toString();

/** "[label](/href)" → "label", for plain-text answers in structured data. */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function homeJsonLd() {
  const bakeryId = abs("/#bakery");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Bakery",
        "@id": bakeryId,
        name: site.name,
        alternateName: alternateNames,
        description: homeDescription,
        slogan: "Baked with love, just for you",
        url: abs("/"),
        logo: { "@type": "ImageObject", url: abs("/images/logo.png"), width: 512, height: 512 },
        image: [
          abs("/opengraph-image.jpg"),
          ...[1, 2, 3, 4, 5].map((n) => abs(`/images/hero/cake-${n}.webp`)),
        ],
        telephone: `+${site.whatsappNumber}`,
        address: { "@type": "PostalAddress", addressLocality: "Dublin", addressRegion: "County Dublin", addressCountry: "IE" },
        areaServed: [
          { "@type": "City", name: "Dublin" },
          { "@type": "AdministrativeArea", name: "County Meath" },
          ...site.collectionPoints.map((name) => ({ "@type": "Place", name })),
        ],
        servesCuisine: ["Eggless cakes", "Fresh cream cakes", "Custom celebration cakes", "Indian fusion cakes"],
        currenciesAccepted: "EUR",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+${site.whatsappNumber}`,
          contactType: "customer service",
          areaServed: "IE",
          availableLanguage: ["English"],
        },
        sameAs: [site.instagramUrl, site.facebookUrl],
        hasMenu: {
          "@type": "Menu",
          name: "Cake flavours",
          url: abs("/#cakes"),
          hasMenuSection: categories.map((c) => ({
            "@type": "MenuSection",
            name: c.label,
            description: c.blurb,
            hasMenuItem: products
              .filter((p) => p.category === c.id)
              .map((p) => ({
                "@type": "MenuItem",
                name: `${p.name} cake`,
                description: `${p.description}. 100% eggless.`,
                image: abs(p.image),
              })),
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": abs("/#website"),
        url: abs("/"),
        name: site.name,
        alternateName: alternateNames,
        inLanguage: "en-IE",
        publisher: { "@id": bakeryId },
      },
      {
        "@type": "WebPage",
        "@id": abs("/#webpage"),
        url: abs("/"),
        name: homeTitle,
        description: homeDescription,
        inLanguage: "en-IE",
        isPartOf: { "@id": abs("/#website") },
        about: { "@id": bakeryId },
        primaryImageOfPage: { "@type": "ImageObject", url: abs("/opengraph-image.jpg"), width: 1200, height: 630 },
      },
      {
        "@type": "FAQPage",
        "@id": abs("/#faq"),
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
        })),
      },
    ],
  };
}

/** Escapes "<" so JSON can't close the script tag early. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
