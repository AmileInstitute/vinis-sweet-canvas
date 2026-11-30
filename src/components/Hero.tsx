"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { FLAVOUR_COUNT, heroProducts } from "@/lib/site";
import { OrderButton } from "./order/OrderButton";
import { useOrder } from "./order/OrderContext";
import { ArrowLeft, ArrowRight, WhatsApp } from "./icons";

const COUNT = heroProducts.length;

export function Hero() {
  const [{ active, prev }, setState] = useState({ active: 0, prev: 0 });
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const openOrder = useOrder();

  const setActive = useCallback(
    (i: number) => setState((s) => (s.active === i ? s : { active: i, prev: s.active })),
    [],
  );
  const go = useCallback(
    (dir: 1 | -1) => setState((s) => ({ active: (s.active + dir + COUNT) % COUNT, prev: s.active })),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused, go]);

  const current = heroProducts[active];

  return (
    <section
      id="top"
      className="grain relative isolate overflow-hidden bg-[linear-gradient(180deg,#e9cbc5_0%,#eed6d0_45%,#f3e1dc_100%)] pt-[80px] sm:pt-[124px]"
    >
      {/* Soft studio light */}
      <div className="pointer-events-none absolute left-1/2 top-[-10%] -z-10 h-[80%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.6),transparent)]" />

      {/* Headline */}
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
        <h1 className="font-serif text-[2.55rem] leading-[1] text-ink sm:text-[4rem] lg:text-[4.6rem]">
          <span className="load-mask" style={{ "--d": "250ms" } as CSSProperties}>
            <span>Eggless cakes,</span>
          </span>
          <span className="load-mask" style={{ "--d": "400ms" } as CSSProperties}>
            <span>
              <em className="text-berry-600">beautifully</em> made.
            </span>
          </span>
        </h1>
        <p
          className="load-up mx-auto mt-4 max-w-[20rem] text-[0.95rem] leading-relaxed text-ink-soft sm:mt-6 sm:max-w-md sm:text-[1rem]"
          style={{ "--d": "650ms" } as CSSProperties}
        >
          Fresh cream, 100% eggless celebration cakes — handcrafted to order with love in Dublin &amp; Co. Meath.
        </p>
        <div
          className="load-up mt-6 flex items-center justify-center gap-2.5 sm:mt-8 sm:gap-3"
          style={{ "--d": "800ms" } as CSSProperties}
        >
          <a
            href="#cakes"
            className="btn-shine inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 active:scale-[0.97] sm:flex-none text-[0.84rem] font-medium tracking-wide text-cream shadow-[0_14px_30px_-14px_rgb(44_33_36/0.6)] transition duration-300 hover:-translate-y-0.5 hover:bg-berry-600 hover:shadow-[0_18px_34px_-14px_rgb(150_37_65/0.7)] sm:px-7"
          >
            Explore cakes
            <ArrowRight className="size-4" />
          </a>
          <OrderButton
            product={current.id}
            className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 px-5 py-3.5 active:scale-[0.97] sm:flex-none text-[0.84rem] font-medium tracking-wide text-ink backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:shadow-soft sm:px-7"
          >
            <WhatsApp className="size-4 text-[#25D366] transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110" />
            Order now
          </OrderButton>
        </div>
      </div>

      {/* Product stage */}
      <div
        className="relative mt-1 touch-pan-y sm:-mt-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          touchX.current = null;
          setPaused(false);
          if (start === null) return;
          const dx = e.changedTouches[0].clientX - start;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {/* Table surface */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(180deg,#f5e4df_0%,#f8ece8_60%,#fbf3f0_100%)]">
          <div className="absolute inset-x-0 top-0 h-6 -translate-y-1/2 bg-[linear-gradient(180deg,transparent,rgb(255_255_255/0.55),transparent)] blur-sm" />
        </div>

        <div className="relative mx-auto h-[clamp(250px,60vw,470px)] max-w-6xl [--offset:82%] sm:[--offset:100%]">
          {heroProducts.map((p, i) => {
            const pos = (i - active + COUNT) % COUNT; // 0 = centre, 1 = right, 2 = left
            const prevPos = (i - prev + COUNT) % COUNT;
            // A cake jumping from one side to the other fades in instead of sweeping across the stage.
            const wraps = (prevPos === 1 && pos === 2) || (prevPos === 2 && pos === 1);
            const isCenter = pos === 0;
            const x = pos === 0 ? "0%" : pos === 1 ? "var(--offset)" : "calc(var(--offset) * -1)";
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => (isCenter ? openOrder({ product: p.id }) : setActive(i))}
                tabIndex={isCenter ? -1 : 0}
                aria-label={isCenter ? `Order ${p.name}` : `Show ${p.name}`}
                className={`group absolute bottom-[9%] left-1/2 w-[min(60vw,400px)] origin-bottom ${
                  wraps ? "" : "transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)]"
                } ${
                  isCenter ? "z-20 cursor-pointer" : "z-10 cursor-pointer hover:brightness-[1.03]"
                }`}
                style={{
                  transform: `translateX(calc(-50% + ${x})) translateY(${isCenter ? "0" : "-7%"}) scale(${isCenter ? 1 : 0.66})`,
                }}
              >
                <span className="load-rise block" style={{ "--d": `${700 + i * 160}ms` } as CSSProperties}>
                <span
                  key={wraps ? `in-${active}` : "still"}
                  className={`block ${wraps ? "motion-safe:animate-[fadeUp_.9s_ease_both]" : ""}`}
                >
                <span className="contact-shadow absolute inset-x-[8%] -bottom-[3%] h-[9%] transition-transform duration-700 group-hover:scale-x-90" />
                <span className="block transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-y-3">
                <span
                  className="relative block aspect-square animate-float"
                  style={{ animationDelay: `${i * -2.3}s` }}
                >
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 60vw, 440px"
                    {...(i === 0 ? { preload: true } : { loading: "eager" as const })}
                    className="product-shadow object-contain object-bottom"
                  />
                </span>
                </span>
                </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Caption + controls */}
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 pb-8 sm:gap-5 sm:pb-16">
          <div key={current.id} className="text-center motion-safe:animate-[fadeUp_.7s_cubic-bezier(.2,.75,.2,1)]">
            <p className="font-serif text-[1.6rem] leading-tight text-ink sm:text-[2.1rem]">{current.name}</p>
            <p className="mt-1 text-[0.82rem] text-ink-soft sm:mt-1.5 sm:text-sm">
              <span className="font-serif italic">{current.note}</span>
              <span className="hidden sm:inline">
                <span className="mx-2.5 text-ink/25">·</span>
                any design, all {FLAVOUR_COUNT} flavours
              </span>
            </p>
          </div>

          <div className="load-up flex items-center gap-5" style={{ "--d": "1100ms" } as CSSProperties}>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous cake"
              className="grid size-10 place-items-center rounded-full border border-ink/15 bg-white/50 text-ink backdrop-blur transition duration-300 active:scale-90 sm:size-11 hover:scale-105 hover:border-ink hover:bg-ink hover:text-cream"
            >
              <ArrowLeft className="size-4" />
            </button>
            <div className="flex items-center gap-2">
              {heroProducts.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show ${p.name}`}
                  aria-current={i === active}
                  className={`relative h-1.5 rounded-full transition-all duration-500 after:absolute after:-inset-x-1.5 after:-inset-y-4 after:content-[''] ${
                    i === active ? "w-7 bg-ink" : "w-1.5 bg-ink/25 hover:bg-ink/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next cake"
              className="grid size-10 place-items-center rounded-full border border-ink/15 bg-white/50 text-ink backdrop-blur transition duration-300 active:scale-90 sm:size-11 hover:scale-105 hover:border-ink hover:bg-ink hover:text-cream"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
