import { readingMinutes, type Block, type Policy } from "@/lib/policies";
import { SiteShell } from "../SiteShell";
import { Check, Close, Heart, Info, MapPin } from "../icons";
import { HelpBand, PageHero, PolicyMeta, policyIcons } from "./PolicyParts";
import { PolicyToc } from "./PolicyToc";
import { RichText } from "./RichText";

const pad = (n: number) => String(n).padStart(2, "0");

/** The one template every policy page uses. */
export function PolicyPage({ policy }: { policy: Policy }) {
  const Icon = policyIcons[policy.slug];
  const toc = policy.sections.map((s) => ({ id: s.id, title: s.title }));

  return (
    <SiteShell activeTab="">
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Policies", href: "/policies" },
          { label: policy.label, href: `/${policy.slug}` },
        ]}
        icon={<Icon className="size-5" />}
        eyebrow="Customer policy"
        title={policy.title}
        intro={policy.intro}
      >
        <PolicyMeta minutes={readingMinutes(policy)} />
      </PageHero>

      <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <PolicyToc items={toc} />
          </aside>

          <article className="min-w-0 max-w-3xl">
            <AtAGlance items={policy.highlights} />

            {policy.sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="border-t border-ink/10 py-8 first-of-type:border-t-0 sm:py-11"
              >
                <h2
                  id={`${s.id}-title`}
                  className="flex items-baseline gap-3 font-serif text-[1.45rem] leading-tight text-ink sm:gap-4 sm:text-[1.95rem]"
                >
                  <span className="font-sans text-[0.76rem] font-semibold tabular-nums tracking-[0.1em] text-berry-600 sm:text-[0.84rem]">
                    {pad(i + 1)}
                  </span>
                  <span>{s.title}</span>
                </h2>
                <div className="mt-4 space-y-4 text-[0.95rem] leading-[1.75] text-ink-soft sm:mt-5 sm:text-[1.02rem]">
                  {s.blocks.map((b, j) => (
                    <PolicyBlock key={j} block={b} />
                  ))}
                </div>
              </section>
            ))}

            {policy.closing && (
              <div className="flex items-start gap-3.5 rounded-[1.4rem] bg-[linear-gradient(150deg,#fbeae6_0%,#f3d6d0_100%)] p-5 sm:gap-4 sm:p-7">
                <Heart className="mt-1 size-5 shrink-0 text-berry-600" />
                <p className="font-serif text-[1.15rem] italic leading-snug text-ink sm:text-[1.35rem]">{policy.closing}</p>
              </div>
            )}
          </article>
        </div>
      </div>

      <HelpBand current={policy.slug} topic={policy.title} />
    </SiteShell>
  );
}

function AtAGlance({ items }: { items: string[] }) {
  return (
    <div className="mb-4 rounded-[1.4rem] bg-porcelain p-5 shadow-card ring-1 ring-ink/[0.04] sm:mb-6 sm:rounded-[1.75rem] sm:p-8">
      <h2 className="font-serif text-[1.35rem] italic text-berry-700 sm:text-[1.6rem]">At a glance</h2>
      <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <span className="mt-[0.2rem] grid size-6 shrink-0 place-items-center rounded-full bg-blush-100 text-berry-600">
              <Check className="size-3.5" strokeWidth={2.2} />
            </span>
            <span className="text-[0.93rem] leading-relaxed text-ink-soft sm:text-[0.99rem]">
              <RichText text={t} />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-ink/[0.07] pt-4 text-[0.76rem] leading-relaxed text-ink-muted sm:text-[0.8rem]">
        This summary is here to help. The full details below are what apply to your order.
      </p>
    </div>
  );
}

function PolicyBlock({ block: b }: { block: Block }) {
  switch (b.type) {
    case "p":
      return (
        <p>
          <RichText text={b.text} />
        </p>
      );

    case "list":
      return (
        <ul className="space-y-3">
          {b.items.map((t) => (
            <li key={t} className="relative pl-6">
              <span aria-hidden className="absolute left-1 top-[0.72em] size-1.5 rounded-full bg-berry-500" />
              <RichText text={t} />
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="space-y-2.5">
          {b.items.map((t, i) => (
            <li
              key={t}
              className="flex gap-3.5 rounded-2xl bg-porcelain p-4 text-[0.93rem] leading-relaxed shadow-soft ring-1 ring-ink/[0.04] sm:p-5 sm:text-[0.98rem]"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blush-100 font-sans text-[0.75rem] font-semibold text-berry-700">
                {i + 1}
              </span>
              <span className="pt-0.5">
                <RichText text={t} />
              </span>
            </li>
          ))}
        </ol>
      );

    case "note":
      return (
        <div className="flex gap-3 rounded-2xl bg-blush-50 p-4 ring-1 ring-blush-200 sm:p-5">
          <Info className="mt-[0.2rem] size-5 shrink-0 text-berry-600" />
          <p className="text-[0.9rem] leading-relaxed sm:text-[0.96rem]">
            <RichText text={b.text} />
          </p>
        </div>
      );

    case "cards":
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {b.items.map((c) => {
            const good = c.tone === "good";
            return (
              <div
                key={c.title}
                className={`rounded-2xl p-5 ring-1 sm:p-6 ${good ? "bg-sage-100 ring-sage-200" : "bg-blush-100 ring-blush-200"}`}
              >
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">{c.label}</p>
                <p className="mt-2 flex items-center gap-2 font-serif text-[1.25rem] leading-tight text-ink sm:text-[1.4rem]">
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full ${
                      good ? "bg-white/80 text-[#3d7a4f]" : "bg-white/80 text-berry-600"
                    }`}
                  >
                    {good ? <Check className="size-3.5" strokeWidth={2.4} /> : <Close className="size-3.5" strokeWidth={2.4} />}
                  </span>
                  {c.title}
                </p>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft sm:text-[0.93rem]">{c.text}</p>
              </div>
            );
          })}
        </div>
      );

    case "tags":
      return (
        <ul className="flex flex-wrap gap-2">
          {b.items.map((t) => (
            <li
              key={t}
              className="inline-flex items-center gap-1.5 rounded-full bg-porcelain px-3.5 py-1.5 text-[0.86rem] text-ink shadow-soft ring-1 ring-ink/[0.06]"
            >
              {b.icon === "pin" && <MapPin className="size-4 text-berry-600" />}
              {t}
            </li>
          ))}
        </ul>
      );

    case "table":
      return (
        <div className="overflow-hidden rounded-2xl bg-porcelain shadow-soft ring-1 ring-ink/[0.06]">
          <table className="w-full border-collapse text-left text-[0.86rem] leading-snug sm:text-[0.93rem]">
            <thead className="bg-blush-50 text-[0.66rem] uppercase tracking-[0.16em] text-ink-muted sm:text-[0.7rem]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  {b.head[0]}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                  {b.head[1]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/[0.07]">
              {b.rows.map(([a, c]) => (
                <tr key={a} className="align-top">
                  <td className="w-[55%] px-4 py-3.5 text-ink sm:px-5">{a}</td>
                  <td className="px-4 py-3.5 text-ink-soft sm:px-5">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
