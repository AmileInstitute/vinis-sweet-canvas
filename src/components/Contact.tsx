import { site, whatsappLink } from "@/lib/site";
import { LeadForm } from "./order/LeadForm";
import { ArrowRight, Clock, Facebook, Instagram, MapPin, WhatsApp } from "./icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="px-2 py-2 sm:px-6 sm:py-6">
      <div className="grain relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(160deg,#f3dcd6_0%,#ecd0ca_50%,#e6c4bd_100%)] px-3 py-10 sm:rounded-[2.5rem] sm:px-10 sm:py-24 lg:px-16">
        <div className="pointer-events-none absolute -left-32 top-10 -z-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.55),transparent)]" />

        <div className="mx-auto grid max-w-6xl gap-7 sm:gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Info */}
          <div className="px-2 sm:px-0">
            <Reveal variant="mask">
              <h2 className="font-serif text-[2.05rem] leading-[1.04] text-ink sm:text-[3.3rem] sm:leading-[1.02]">
                Let’s bake something <em className="text-berry-600">beautiful.</em>
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-3 max-w-md text-[0.93rem] leading-relaxed text-ink-soft sm:mt-5 sm:text-[1rem]">
                Tell us about your celebration and we’ll get back to you on WhatsApp — usually within a few hours.
              </p>
            </Reveal>

            <ul className="mt-5 grid grid-cols-2 gap-2 sm:mt-10 sm:block sm:space-y-3">
              <InfoRow
                index={0}
                href={whatsappLink()}
                icon={<WhatsApp className="size-5 text-[#25D366]" />}
                title="WhatsApp"
                value={site.whatsappDisplay}
              />
              <InfoRow
                index={1}
                href={site.instagramUrl}
                icon={<Instagram className="size-5 text-berry-500" />}
                title="Instagram"
                value={`@${site.instagramHandle}`}
              />
              <InfoRow
                index={2}
                href={site.facebookUrl}
                icon={<Facebook className="size-5 text-[#1877F2]" />}
                title="Facebook"
                value={site.facebookName}
              />
              <InfoRow index={3} icon={<MapPin className="size-5 text-ink-soft" />} title="Serving" value={site.location} />
              <InfoRow
                index={4}
                icon={<Clock className="size-5 text-ink-soft" />}
                title="Order ahead"
                value="3–5 days for most cakes"
                className="col-span-2 sm:col-span-1"
              />
            </ul>
          </div>

          {/* Form */}
          <Reveal variant="right" delay={200}>
          <div className="rounded-[1.4rem] bg-white/85 p-4 shadow-card sm:rounded-[2rem] ring-1 ring-white backdrop-blur-xl transition-shadow duration-700 hover:shadow-[0_40px_80px_-35px_rgb(116_26_50/0.4)] sm:p-10">
            <h3 className="font-serif text-[1.5rem] text-ink sm:text-[1.9rem]">Cake enquiry</h3>
            <p className="mt-1 text-[0.82rem] text-ink-soft sm:mt-1.5 sm:text-sm">
              Order one of our cakes or describe your own design — we’ll open WhatsApp with everything ready to send.
            </p>

            <div className="mt-5 sm:mt-8">
              <LeadForm variant="inline" />
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  title,
  value,
  href,
  index,
  className = "",
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
  index: number;
  className?: string;
}) {
  const inner = (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/80 shadow-soft sm:size-12 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">{icon}</span>
      <span className="min-w-0 max-w-full">
        <span className="block text-[0.7rem] text-ink-muted sm:text-xs">{title}</span>
        <span className="block break-words text-[0.8rem] leading-snug text-ink sm:truncate sm:text-[0.98rem]">{value}</span>
      </span>
      {href && <ArrowRight className="ml-auto hidden size-4 sm:block shrink-0 text-ink-muted transition group-hover:translate-x-1 group-hover:text-ink" />}
    </>
  );
  const cls =
    "group flex h-full flex-col items-start gap-2 rounded-2xl border border-white/60 bg-white/45 p-3 backdrop-blur transition-all duration-500 active:scale-[0.98] sm:flex-row sm:items-center sm:gap-4 sm:bg-white/35 sm:pr-5";
  return (
    <li className={className}>
      <Reveal delay={200 + index * 100} className="h-full">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:translate-x-1.5 hover:bg-white/75 hover:shadow-soft`}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
      </Reveal>
    </li>
  );
}
