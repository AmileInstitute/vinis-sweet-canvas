"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FLAVOUR_COUNT, categories, flavourNames, products, type CategoryId, type Product } from "@/lib/site";
import { tints } from "@/lib/tints";
import { OrderButton } from "./order/OrderButton";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ArrowRight, Plus, Sparkle } from "./icons";


type Filter = "all" | CategoryId;

export function Collection() {
  const [filter, setFilter] = useState<Filter>("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const list = filter === "all" ? products : products.filter((p) => p.category === filter);
  const tabs: { id: Filter; label: string }[] = [{ id: "all", label: "All cakes" }, ...categories];

  function choose(id: Filter, el: HTMLButtonElement) {
    setFilter(id);
    el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    // If the chip bar is stuck mid-list, jump back to the top of the results
    const grid = gridRef.current;
    if (grid && grid.getBoundingClientRect().top < 0) {
      grid.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <section id="cakes" className="relative bg-porcelain py-10 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col items-center">
          <SectionHeading
            title={
              <>
                Made for every <em className="text-berry-600">moment</em>
              </>
            }
            intro="Every cake is baked fresh to order, 100% eggless and finished by hand. Choose a favourite or let us design something just for you."
          />
          {/* The rule the whole menu hangs on: design and flavour are chosen separately */}
          <Reveal delay={200}>
            <a
              href="#flavours"
              className="group mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.78rem] text-ink-soft shadow-soft ring-1 ring-ink/[0.05] transition hover:-translate-y-0.5 hover:text-ink sm:mt-6 sm:px-5 sm:text-[0.86rem]"
            >
              <Sparkle className="size-3.5 shrink-0 text-berry-600 transition-transform duration-700 group-hover:rotate-90" />
              <span>
                Every design is available in <strong className="font-medium text-ink">all {FLAVOUR_COUNT} flavours</strong>
              </span>
              <ArrowRight className="size-3.5 shrink-0 rotate-90 opacity-60" />
            </a>
          </Reveal>
        </div>

        {/* Category chips — stick under the header on phones */}
        <div className="sticky top-[60px] z-30 -mx-4 mt-5 border-b border-ink/[0.04] bg-porcelain/92 py-2.5 backdrop-blur-xl sm:static sm:mx-0 sm:mt-10 sm:border-0 sm:bg-transparent sm:py-0 sm:backdrop-blur-none">
          <Reveal delay={250}>
            <div
              role="tablist"
              aria-label="Cake categories"
              className="rail flex gap-2 overflow-x-auto px-4 sm:flex-wrap sm:justify-center sm:px-0"
            >
              {tabs.map((t) => {
                const on = filter === t.id;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={on}
                    type="button"
                    onClick={(e) => choose(t.id, e.currentTarget)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[0.8rem] tracking-wide transition-all duration-300 active:scale-95 sm:px-5 sm:py-2.5 sm:text-[0.84rem] ${
                      on
                        ? "bg-ink text-cream shadow-[0_10px_24px_-12px_rgb(44_33_36/0.6)]"
                        : "border border-ink/10 bg-white text-ink-soft hover:-translate-y-0.5 hover:border-ink/25 hover:text-ink hover:shadow-soft"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {filter !== "all" && (
          <p
            key={filter}
            className="mt-3 text-center font-serif text-[0.95rem] italic text-ink-muted motion-safe:animate-[fadeUp_.6s_ease_both] sm:mt-6 sm:text-lg"
          >
            {categories.find((c) => c.id === filter)?.blurb}
          </p>
        )}

        <div
          ref={gridRef}
          key={filter}
          className="mt-4 grid scroll-mt-[120px] grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-3"
        >
          {list.map((p, i) => (
            <Reveal key={p.id} variant="scale" delay={(i % 2) * 90} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
          {filter === "all" && (
            <Reveal variant="scale" delay={120} className="col-span-2 h-full">
              <CustomCard />
            </Reveal>
          )}
        </div>

        <FlavourPanel />
      </div>
    </section>
  );
}

/** All 16 flavours, with the note that any design can be made in any of them. */
function FlavourPanel() {
  return (
    <Reveal delay={100}>
      <div
        id="flavours"
        className="mt-6 scroll-mt-[120px] rounded-[1.25rem] bg-white px-5 py-7 text-center shadow-soft ring-1 ring-ink/[0.04] sm:mt-10 sm:rounded-[1.75rem] sm:px-10 sm:py-10"
      >
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-berry-600">Our flavours</p>
        <h3 className="mt-2 font-serif text-[1.7rem] leading-tight text-ink sm:text-[2.3rem]">
          Any design, <em className="text-berry-600">any of {FLAVOUR_COUNT} flavours</em>
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[0.86rem] leading-relaxed text-ink-soft sm:mt-3 sm:text-[0.95rem]">
          Each cake above is shown in one flavour, but every design can be made in any of the flavours below. Just pick
          your favourite when you order.
        </p>
        <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2 sm:mt-7 sm:gap-2.5">
          {flavourNames.map((f) => (
            <li
              key={f}
              className="rounded-full border border-ink/10 bg-porcelain px-3.5 py-1.5 font-serif text-[0.95rem] text-ink sm:px-4 sm:text-[1.05rem]"
            >
              {f}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  return (
    <article
      className={`group relative h-full overflow-hidden rounded-[1.25rem] ${tints[p.tint]} shadow-soft ring-1 ring-ink/[0.03] transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)] hover:-translate-y-1.5 hover:shadow-card active:scale-[0.98] sm:rounded-[1.75rem]`}
    >
      <OrderButton
        product={p.id}
        className="flex h-full flex-col rounded-[inherit] outline-none focus-visible:ring-4 focus-visible:ring-blush-200"
      >
        {/* soft spotlight that blooms on hover */}
        <span className="pointer-events-none absolute left-1/2 top-[34%] size-[85%] -translate-x-1/2 -translate-y-1/2 scale-75 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.75),transparent)] opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100" />
        {p.badge && (
          <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-white/85 px-2 py-0.5 font-serif text-[0.68rem] italic text-berry-700 backdrop-blur sm:left-5 sm:top-5 sm:px-3 sm:py-1 sm:text-[0.82rem]">
            {p.badge}
          </span>
        )}

        <span className="relative mx-auto mt-7 block aspect-[5/4] w-[88%] sm:mt-10 sm:w-[78%]">
          <span className="contact-shadow absolute inset-x-[10%] -bottom-[2%] h-[10%] transition-all duration-500 group-hover:inset-x-[14%] group-hover:opacity-80" />
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 40vw, 320px"
            className="product-shadow object-contain object-bottom transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-y-3 group-hover:-rotate-2 group-hover:scale-[1.05]"
          />
        </span>

        <span className="mt-3 flex flex-1 flex-col px-3 pb-3 sm:mt-7 sm:px-6 sm:pb-6">
          <h3 className="font-serif text-[1.02rem] leading-[1.15] text-ink transition-colors duration-300 group-hover:text-berry-700 sm:text-[1.45rem] sm:leading-tight">
            {p.name}
          </h3>
          <span className="mt-1 line-clamp-2 text-[0.74rem] leading-snug text-ink-soft sm:mt-1.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
            {p.description}
          </span>
          <span className="mt-auto flex items-end justify-between gap-2 pt-3 sm:pt-5">
            <span className="flex items-center gap-1.5 text-[0.7rem] leading-tight text-ink-muted sm:text-[0.8rem]">
              <Sparkle className="size-3 shrink-0 text-berry-600/70 sm:size-3.5" />
              <span>
                <span className="hidden sm:inline">In all </span>
                {FLAVOUR_COUNT} flavours
              </span>
            </span>
            {/* Phones: round add button */}
            <span
              aria-hidden
              className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-cream shadow-[0_8px_16px_-8px_rgb(44_33_36/0.7)] sm:hidden"
            >
              <Plus className="size-4" strokeWidth={2} />
            </span>
            {/* Larger screens: labelled pill */}
            <span className="hidden items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-5 py-2.5 text-[0.76rem] font-medium tracking-wide text-ink backdrop-blur transition group-hover:border-ink group-hover:bg-ink group-hover:text-cream sm:inline-flex">
              Order
              <Plus className="size-3.5 transition-transform duration-500 group-hover:rotate-90" />
            </span>
          </span>
        </span>
      </OrderButton>
    </article>
  );
}

function CustomCard() {
  return (
    <article className="grain group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.25rem] bg-ink p-5 text-cream shadow-card transition-transform duration-500 hover:-translate-y-1.5 sm:rounded-[1.75rem] sm:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(201_143_140/0.45),transparent)] transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-x-16 group-hover:translate-y-16 group-hover:scale-125" />
      <div className="relative">
        <Sparkle className="size-6 text-blush-300 transition-transform duration-700 group-hover:rotate-180 group-hover:scale-110 sm:size-7" />
        <h3 className="mt-3 font-serif text-[1.6rem] leading-[1.05] sm:mt-7 sm:text-[2.2rem] sm:leading-[1.02]">
          Dreaming of something <em className="text-blush-200">unique?</em>
        </h3>
        <p className="mt-2 max-w-xs text-[0.85rem] leading-relaxed text-cream/70 sm:mt-4 sm:text-sm">
          Share your theme, colours or an inspiration photo — we’ll design a one-of-a-kind eggless cake around it.
        </p>
      </div>
      <OrderButton
        mode="custom"
        className="btn-shine relative mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-[0.84rem] font-medium tracking-wide text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-blush-100 active:scale-[0.98] sm:mt-10 sm:inline-flex sm:w-fit"
      >
        Design my cake
        <ArrowRight className="size-4" />
      </OrderButton>
    </article>
  );
}
