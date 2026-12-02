"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { OrderButton } from "./order/OrderButton";
import { useOrder } from "./order/OrderContext";
import { ArrowRight, WhatsApp } from "./icons";

/**
 * Hero cakes, in slide order. Each frame keeps its photo's exact ratio, so a shape
 * only trims corners/background — never the cake itself.
 */
const heroCakes = [
  { src: "/images/hero/cake-1.webp", w: 1066, h: 1280, shape: "hero-shape-arch", tint: "bg-berry-500/25",
    alt: "White fresh cream birthday cake with a red organza bow and gold pearls" },
  { src: "/images/hero/cake-2.webp", w: 720, h: 1280, shape: "hero-shape-pill", tint: "bg-butter-100",
    alt: "Pastel yellow birthday cake with cute duckling toppers" },
  { src: "/images/hero/cake-3.webp", w: 720, h: 1280, shape: "hero-shape-petal", tint: "bg-sage-200",
    alt: "Pink drip birthday cake with lollipops, candy balls and a name topper" },
  { src: "/images/hero/cake-4.webp", w: 1066, h: 1280, shape: "hero-shape-scallop", tint: "bg-blush-300",
    alt: "Lilac buttercream cake with mini designer shopping bags and pearls" },
  { src: "/images/hero/cake-5.webp", w: 1066, h: 1280, shape: "hero-shape-squircle", tint: "bg-blush-200",
    alt: "White polka-dot birthday cake with a doll topper and name cookies" },
];

const COUNT = heroCakes.length;
/** Copies on both ends, so neighbours peek in on wide screens and the loop wraps with no jump. */
const LEAD = 3;
const slides = [...heroCakes.slice(-LEAD), ...heroCakes, ...heroCakes.slice(0, 4)];
const AUTOPLAY_MS = 2000;

export function Hero() {
  const openOrder = useOrder();
  /** Real cake index. It briefly reaches -1 or COUNT (a copy) before snapping back. */
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const next = useCallback(() => {
    setAnimate(true);
    setIndex((i) => (i >= COUNT ? i : i + 1));
  }, []);
  const prev = useCallback(() => {
    setAnimate(true);
    setIndex((i) => (i < 0 ? i : i - 1));
  }, []);

  // On a copy, snap (without animation) to the real cake it shows. transitionend usually
  // does this first; the timer covers cases where it never fires (e.g. a background tab).
  const snap = useCallback(() => {
    setAnimate(false);
    setIndex((i) => (i >= COUNT ? i - COUNT : i < 0 ? i + COUNT : i));
  }, []);
  useEffect(() => {
    if (index >= 0 && index < COUNT) return;
    const t = setTimeout(snap, 1000);
    return () => clearTimeout(t);
  }, [index, snap]);

  // Re-enable the transition a frame after a snap.
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  // Autoplay every 2s; pauses only while a finger is on the slider.
  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, next]);

  const active = ((index % COUNT) + COUNT) % COUNT;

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
            className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 px-5 py-3.5 active:scale-[0.97] sm:flex-none text-[0.84rem] font-medium tracking-wide text-ink backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:shadow-soft sm:px-7"
          >
            <WhatsApp className="size-4 text-[#25D366] transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110" />
            Order now
          </OrderButton>
        </div>
      </div>

      {/* Cake slider — 1 cake on phones, 3 side by side from tablets up */}
      <div
        className="relative mt-6 touch-pan-y sm:mt-8"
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
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
        }}
      >
        {/* Table surface */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(180deg,#f5e4df_0%,#f8ece8_60%,#fbf3f0_100%)]">
          <div className="absolute inset-x-0 top-0 h-6 -translate-y-1/2 bg-[linear-gradient(180deg,transparent,rgb(255_255_255/0.55),transparent)] blur-sm" />
        </div>

        {/* Full-width window; on wider screens the side cakes fade out instead of being cut */}
        <div className="load-rise relative overflow-hidden md:[mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)]" style={{ "--d": "700ms" } as CSSProperties}>
        <div className="mx-auto max-w-6xl md:px-6">
          <div
            className={`flex [--per:1] md:[--per:3] ${
              animate ? "transition-transform duration-[900ms] ease-[cubic-bezier(.65,0,.25,1)]" : ""
            }`}
            style={{ transform: `translateX(calc(${-(index + LEAD)} * 100% / var(--per)))` }}
            onTransitionEnd={(e) => {
              if (e.target !== e.currentTarget) return;
              if (index < 0 || index >= COUNT) snap();
            }}
          >
            {slides.map((c, i) => {
              const clone = i < LEAD || i >= LEAD + COUNT;
              return (
                <div
                  key={i}
                  className="flex shrink-0 basis-[calc(100%/var(--per))] items-end justify-center px-4 pb-10 pt-4 sm:pb-16 md:px-5"
                  aria-hidden={clone || undefined}
                >
                  <button
                    type="button"
                    tabIndex={clone ? -1 : 0}
                    onClick={() => openOrder({ mode: "custom" })}
                    aria-label="Order a custom cake like this"
                    className="group relative cursor-pointer"
                  >
                    <span className="contact-shadow absolute inset-x-[10%] -bottom-[4%] h-[8%] transition-transform duration-700 group-hover:scale-x-90" />
                    <span className="block transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-y-2.5">
                      <span
                        className="product-shadow relative block h-[clamp(300px,82vw,430px)] animate-float md:h-[clamp(250px,30vw,390px)]"
                        style={{ aspectRatio: `${c.w} / ${c.h}`, animationDelay: `${((i - LEAD + COUNT) % COUNT) * -1.6}s` }}
                      >
                        {/* tinted twin, offset behind the photo */}
                        <span className={`absolute inset-0 translate-x-[5%] translate-y-[3.5%] ${c.shape} ${c.tint}`} />
                        <span className={`absolute inset-0 overflow-hidden ${c.shape}`}>
                          <Image
                            src={c.src}
                            alt={clone ? "" : c.alt}
                            fill
                            sizes="(max-width: 767px) 80vw, 340px"
                            {...(i === LEAD ? { preload: true } : { loading: "eager" as const })}
                            className="object-cover"
                          />
                        </span>
                      </span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        </div>

        {/* Dots */}
        <div className="relative -mt-4 flex justify-center gap-2 pb-8 sm:-mt-8 sm:pb-14">
          {heroCakes.map((c, i) => (
            <button
              key={c.src}
              type="button"
              onClick={() => {
                setAnimate(true);
                setIndex(i);
              }}
              aria-label={`Show cake ${i + 1} of ${COUNT}`}
              aria-current={active === i}
              className={`relative h-1.5 rounded-full transition-all duration-500 after:absolute after:-inset-x-1.5 after:-inset-y-4 after:content-[''] ${
                active === i ? "w-7 bg-ink" : "w-1.5 bg-ink/25 hover:bg-ink/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
