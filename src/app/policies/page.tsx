import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { HelpBand, PageHero, PolicyCard, PolicyMeta } from "@/components/policy/PolicyParts";
import { ArrowRight, Shield } from "@/components/icons";
import { policyList } from "@/lib/policies";
import { baseOpenGraph, twitterCard } from "@/lib/seo";
import { site } from "@/lib/site";

const description = `Refunds and cancellations, delivery and collection, allergens, terms and privacy: everything you need to know before ordering from ${site.name}.`;

export const metadata: Metadata = {
  title: "Our Policies",
  description,
  alternates: { canonical: "/policies" },
  openGraph: { ...baseOpenGraph, title: `Our Policies | ${site.name}`, description, url: "/policies" },
  twitter: twitterCard(`Our Policies | ${site.name}`, description),
};

const essentials = [
  { value: "Full payment", label: "confirms your order", href: "/refund-policy#order-confirmation" },
  { value: "72 hours", label: "notice for changes and cancellations", href: "/refund-policy#cancellations" },
  { value: "2 hours", label: "to report a damaged or incorrect cake", href: "/refund-policy#damaged-or-incorrect" },
  { value: "Free delivery", label: "to selected areas in Dublin & Meath", href: "/delivery-and-collection#delivery" },
];

export default function PoliciesPage() {
  return (
    <SiteShell activeTab="">
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Policies", href: "/policies" },
        ]}
        icon={<Shield className="size-5" />}
        eyebrow="Policies"
        title={
          <>
            Clear, simple <em className="text-berry-600">policies</em>
          </>
        }
        intro="So you know exactly what to expect, from the moment you place your order to the moment you cut the cake."
      >
        <PolicyMeta />
      </PageHero>

      <section aria-labelledby="essentials" className="mx-auto max-w-6xl px-4 pt-8 sm:px-8 sm:pt-16">
        <h2 id="essentials" className="font-serif text-[1.6rem] text-ink sm:text-[2.2rem]">
          The essentials
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-4">
          {essentials.map((e) => (
            <li key={e.value}>
              <Link
                href={e.href}
                className="group flex h-full flex-col rounded-[1.3rem] bg-porcelain p-4 shadow-soft ring-1 ring-ink/[0.05] transition duration-500 hover:-translate-y-1 hover:shadow-card active:scale-[0.99] sm:p-6"
              >
                <span className="font-serif text-[1.35rem] leading-tight text-berry-600 sm:text-[1.9rem]">{e.value}</span>
                <span className="mt-1.5 text-[0.8rem] leading-snug text-ink-soft sm:text-[0.9rem]">{e.label}</span>
                <span className="mt-auto pt-3">
                  <ArrowRight className="size-4 text-ink-muted transition-colors group-hover:text-berry-600" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="all-policies" className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-20">
        <h2 id="all-policies" className="font-serif text-[1.6rem] text-ink sm:text-[2.2rem]">
          All policies
        </h2>
        <ul className="mt-4 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {policyList.map((p) => (
            <li key={p.slug}>
              <PolicyCard policy={p} />
            </li>
          ))}
        </ul>
      </section>

      <HelpBand />
    </SiteShell>
  );
}
