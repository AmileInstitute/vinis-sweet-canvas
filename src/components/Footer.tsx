import Link from "next/link";
import { policyList } from "@/lib/policies";
import { categories, site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";
import { OrderButton } from "./order/OrderButton";
import { Reveal } from "./Reveal";
import { ArrowRight, Facebook, Instagram, WhatsApp } from "./icons";

export function Footer() {
  return (
    <footer className="grain relative isolate mt-2 overflow-hidden rounded-t-[1.75rem] bg-ink text-cream sm:mt-6 sm:rounded-none">
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(176_110_110/0.35),transparent)]" />

      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-8 sm:pt-20">
        {/* CTA band */}
        <div className="flex flex-col items-stretch justify-between gap-5 border-b border-cream/10 pb-9 sm:items-start sm:gap-8 sm:pb-16 md:flex-row md:items-end">
          <Reveal variant="mask" className="max-w-2xl">
            <h2 className="font-serif text-[1.85rem] leading-[1.06] sm:text-[3.4rem] sm:leading-[1.04]">
              Your next celebration <em className="text-blush-200">deserves</em> a beautiful cake.
            </h2>
          </Reveal>
          <Reveal delay={200} className="shrink-0">
          <OrderButton
            className="btn-shine flex w-full items-center justify-center gap-2 rounded-full bg-cream px-7 py-4 active:scale-[0.98] sm:inline-flex sm:w-auto text-[0.84rem] font-medium tracking-wide text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-blush-100 hover:shadow-[0_16px_30px_-12px_rgb(0_0_0/0.5)]"
          >
            Start your order
            <ArrowRight className="size-4" />
          </OrderButton>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-9 sm:gap-12 sm:py-16 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1.1fr_1.1fr]">
          <div className="col-span-2 sm:col-span-1">
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              Fresh cream, 100% eggless cakes handcrafted to order in {site.location.replace(", Ireland", "")}.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-11 place-items-center rounded-full border border-cream/15 transition duration-300 hover:-translate-y-1 hover:-rotate-6 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid size-11 place-items-center rounded-full border border-cream/15 transition duration-300 hover:-translate-y-1 hover:-rotate-6 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <Facebook className="size-5" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid size-11 place-items-center rounded-full border border-cream/15 transition duration-300 hover:-translate-y-1 hover:-rotate-6 hover:border-cream hover:bg-cream hover:text-ink"
              >
                <WhatsApp className="size-5" />
              </a>
            </div>
          </div>

          <FooterCol title="Cakes" links={categories.map((c) => ({ label: c.label, href: "/#cakes" }))} />
          <FooterCol
            title="Explore"
            links={[
              { label: "Offers", href: "/#offers" },
              { label: "Our story", href: "/#story" },
              { label: "Client love", href: "/#story" },
              { label: "FAQ", href: "/#faq" },
            ]}
          />
          <FooterCol
            title="Policies"
            className="col-span-2 sm:col-span-1"
            listClassName="grid grid-cols-2 gap-x-6 gap-y-1 sm:block sm:space-y-3"
            links={[
              ...policyList.map((p) => ({ label: p.label, href: `/${p.slug}` })),
              { label: "All policies", href: "/policies" },
            ]}
          />
          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-serif text-lg italic text-blush-200">Contact</h3>
            <ul className="mt-2 space-y-1 text-sm text-cream/80 sm:mt-5 sm:space-y-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-draw inline-block py-1 transition hover:text-cream sm:inline sm:py-0 sm:pb-0.5">
                  {site.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="link-draw inline-block py-1 transition hover:text-cream sm:inline sm:py-0 sm:pb-0.5">
                  @{site.instagramHandle}
                </a>
              </li>
              <li>
                <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="link-draw inline-block py-1 transition hover:text-cream sm:inline sm:py-0 sm:pb-0.5">
                  Facebook: {site.facebookName}
                </a>
              </li>
              <li>{site.location}</li>
              <li className="text-cream/50">By order only</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-cream/10 py-6 text-xs sm:gap-3 sm:py-8 text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>HSE notified home kitchen · Made with love in Ireland</p>
          <p>
            Designed &amp; built by{" "}
            <a
              href="https://www.marketingpulse.in/"
              target="_blank"
              rel="noopener"
              className="link-draw pb-0.5 text-cream/70 transition hover:text-cream"
            >
              Marketing Pulse
            </a>
          </p>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden
        className="pointer-events-none -mb-[0.2em] select-none whitespace-nowrap text-center font-serif text-[15vw] leading-none tracking-[-0.04em] text-cream/[0.05]"
      >
        Sweet Canvas
      </p>
    </footer>
  );
}

function FooterCol({
  title,
  links,
  className,
  listClassName = "space-y-1 sm:space-y-3",
}: {
  title: string;
  links: { label: string; href: string }[];
  className?: string;
  listClassName?: string;
}) {
  return (
    <div className={className}>
      <h3 className="font-serif text-lg italic text-blush-200">{title}</h3>
      <ul className={`mt-2 text-sm text-cream/80 sm:mt-5 ${listClassName}`}>
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="link-draw inline-block py-1 transition hover:text-cream sm:inline sm:py-0 sm:pb-0.5">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
