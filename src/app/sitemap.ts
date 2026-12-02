import type { MetadataRoute } from "next";
import { policiesUpdated, policyList } from "@/lib/policies";
import { siteUpdated } from "@/lib/seo";
import { products, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  return [
    {
      url: url("/"),
      lastModified: siteUpdated,
      changeFrequency: "weekly",
      priority: 1,
      images: [
        ...[1, 2, 3, 4, 5].map((n) => url(`/images/hero/cake-${n}.webp`)),
        ...products.map((p) => url(p.image)),
      ],
    },
    { url: url("/policies"), lastModified: policiesUpdated.iso, changeFrequency: "yearly", priority: 0.5 },
    ...policyList.map((p) => ({
      url: url(`/${p.slug}`),
      lastModified: policiesUpdated.iso,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
