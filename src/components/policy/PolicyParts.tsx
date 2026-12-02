import type { Metadata } from "next";
import Link from "next/link";
import type { ComponentType, CSSProperties, ReactNode, SVGProps } from "react";
import { policiesUpdated, policyList, type Policy, type PolicySlug } from "@/lib/policies";
import { baseOpenGraph, twitterCard } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { ArrowRight, Calendar, Clock, Facebook, FileText, Instagram, Leaf, Lock, Receipt, Truck, WhatsApp } from "../icons";

export const policyIcons: Record<PolicySlug, ComponentType<SVGProps<SVGSVGElement>>> = {
  "refund-policy": Receipt,
  "delivery-and-collection": Truck,
  "allergen-information": Leaf,
  "terms-and-conditions": FileText,
  "privacy-policy": Lock,
};

export function policyMetadata(p: Policy): Metadata {
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/${p.slug}` },
    openGraph: {
      ...baseOpenGraph,
      title: `${p.title} | ${site.name}`,
      description: p.description,
      url: `/${p.slug}`,
      type: "article",
      modifiedTime: policiesUpdated.iso,
    },
    twitter: twitterCard(`${p.title} | ${site.name}`, p.description),
  };
}

/* ---------- Hero ---------- */

type Crumb = { label: string; href: string };

export function PageHero({
  crumbs,
  icon,
  eyebrow,
  title,
  intro,
  children,
}: {
  crumbs: Crumb[];
  icon: ReactNode;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  children?: ReactNode;
}) {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
  return (
    <section className="px-2 pt-[64px] sm:px-6 md:pt-[84px]">
      <div className="grain relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(160deg,#f3dcd6_0%,#ecd0ca_50%,#e6c4bd_100%)] px-4 pb-9 pt-6 sm:rounded-[2.5rem] sm:px-10 sm:pb-16 sm:pt-10">
        <div className="pointer-events-none absolute -left-32 top-10 -z-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.55),transparent)]" />
        <div className="pointer-events-none absolute -bottom-48 -right-24 -z-10 size-[460px] rounded-full bg-[radial-gradient(closest-side,rgb(200_40_90/0.12),transparent)]" />

        <div className="mx-auto max-w-6xl">
          <Breadcrumbs crumbs={crumbs} />

          <div className="load-up mt-7 flex items-center gap-3 sm:mt-12" style={d(60)}>
            <span className="grid size-10 place-items-center rounded-full bg-white/80 text-berry-600 shadow-soft sm:size-11">
              {icon}
            </span>
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ink-soft sm:text-[0.72rem]">
              {eyebrow}
            </span>
          </div>

          <h1 className="load-mask mt-4 max-w-4xl font-serif text-[2.3rem] leading-[1.02] text-ink sm:mt-5 sm:text-[3.6rem] lg:text-[4.1rem]">
            <span style={d(120)}>{title}</span>
          </h1>
          <p
            className="load-up mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-ink-soft sm:mt-6 sm:text-[1.08rem]"
            style={d(260)}
          >
            {intro}
          </p>
          {children && (
            <div className="load-up mt-5 sm:mt-7" style={d(380)}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site.url).toString(),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="load-up">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.76rem] text-ink-muted sm:text-[0.8rem]">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-medium text-ink-soft">
                  {c.label}
                </span>
              ) : (
                <>
                  <Link href={c.href} className="link-draw pb-0.5 transition-colors hover:text-ink">
                    {c.label}
                  </Link>
                  <span aria-hidden className="text-ink-muted/60">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}

/** "Last updated · x min read" row under the hero intro. */
export function PolicyMeta({ minutes }: { minutes?: number }) {
  return (
    <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.78rem] text-ink-soft sm:text-[0.84rem]">
      <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3.5 py-1.5 ring-1 ring-white/70 backdrop-blur">
        <Calendar className="size-4 text-berry-600" />
        Last updated <time dateTime={policiesUpdated.iso}>{policiesUpdated.label}</time>
      </span>
      {minutes && (
        <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-3.5 py-1.5 ring-1 ring-white/70 backdrop-blur">
          <Clock className="size-4 text-berry-600" />
          {minutes} min read
        </span>
      )}
    </p>
  );
}

/* ---------- Cards ---------- */

export function PolicyCard({ policy, compact }: { policy: Policy; compact?: boolean }) {
  const Icon = policyIcons[policy.slug];
  if (compact) {
    return (
      <Link
        href={`/${policy.slug}`}
        className="group flex items-center gap-4 rounded-2xl bg-porcelain p-4 shadow-soft ring-1 ring-ink/[0.05] transition duration-500 hover:-translate-y-0.5 hover:shadow-card active:scale-[0.99]"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush-100 text-berry-600 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
          <Icon className="size-[1.15rem]" />
        </span>
        <span className="min-w-0 flex-1 font-serif text-[1.05rem] leading-snug text-ink sm:text-[1.12rem]">
          {policy.title}
        </span>
        <ArrowRight className="size-4 shrink-0 text-ink-muted transition-colors group-hover:text-berry-600" />
      </Link>
    );
  }
  return (
    <Link
      href={`/${policy.slug}`}
      className="group flex h-full flex-col rounded-[1.4rem] bg-porcelain p-5 shadow-soft ring-1 ring-ink/[0.05] transition duration-500 hover:-translate-y-1 hover:shadow-card active:scale-[0.99] sm:p-7"
    >
      <span className="grid size-11 place-items-center rounded-full bg-blush-100 text-berry-600 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 sm:size-12">
        <Icon className="size-5" />
      </span>
      <h3 className="mt-4 font-serif text-[1.3rem] leading-snug text-ink sm:mt-5 sm:text-[1.45rem]">{policy.title}</h3>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft sm:text-[0.92rem]">{policy.description}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.8rem] font-medium tracking-wide text-berry-700">
        Read policy
        <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}

/* ---------- Bottom band: help + other policies ---------- */

export function HelpBand({ current, topic }: { current?: PolicySlug; topic?: string }) {
  const others = policyList.filter((p) => p.slug !== current);
  const message = topic
    ? `Hi Vini! I have a question about your ${topic} 😊`
    : "Hi Vini! I have a question about your policies 😊";
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-8 sm:pb-24">
      <div className={`grid gap-6 ${current ? "lg:grid-cols-[1fr_1.25fr] lg:gap-10" : ""}`}>
        <div className="grain relative isolate overflow-hidden rounded-[1.6rem] bg-[linear-gradient(150deg,#fbeae6_0%,#f3d6d0_100%)] p-6 sm:rounded-[2rem] sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-24 -z-10 size-[320px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.6),transparent)]" />
          <h2 className="font-serif text-[1.8rem] leading-[1.08] text-ink sm:text-[2.4rem]">
            Still have a <em className="text-berry-600">question?</em>
          </h2>
          <p className="mt-3 max-w-md text-[0.93rem] leading-relaxed text-ink-soft sm:text-[0.98rem]">
            We’re happy to help. Message us on WhatsApp and we’ll usually reply within a few hours.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[0.84rem] font-medium tracking-wide text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-berry-600 active:scale-[0.98]"
            >
              <WhatsApp className="size-4 text-[#25D366]" />
              Message us on WhatsApp
            </a>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 py-3.5 text-[0.84rem] font-medium tracking-wide text-ink transition duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-white active:scale-[0.98]"
            >
              <Instagram className="size-4 text-berry-500" />
              @{site.instagramHandle}
            </a>
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/70 px-6 py-3.5 text-[0.84rem] font-medium tracking-wide text-ink transition duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-white active:scale-[0.98]"
            >
              <Facebook className="size-4 text-[#1877F2]" />
              Facebook
            </a>
          </div>
        </div>

        {current && (
          <div>
            <h2 className="font-serif text-[1.45rem] text-ink sm:text-[1.8rem]">Other policies</h2>
            <div className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-3">
              {others.map((p) => (
                <PolicyCard key={p.slug} policy={p} compact />
              ))}
              <Link
                href="/policies"
                className="group flex items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/15 p-4 text-[0.84rem] font-medium text-ink-soft transition hover:border-ink/40 hover:text-ink"
              >
                All policies
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
