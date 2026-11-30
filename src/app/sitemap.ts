import type { MetadataRoute } from "next";
import { policiesUpdated, policyList } from "@/lib/policies";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/policies"), lastModified: policiesUpdated.iso, changeFrequency: "yearly", priority: 0.5 },
    ...policyList.map((p) => ({
      url: url(`/${p.slug}`),
      lastModified: policiesUpdated.iso,
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
