"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { OrderButton } from "./order/OrderButton";
import { useOrder } from "./order/OrderContext";
import { ArrowRight, WhatsApp } from "./icons";

/**
 * Hero cakes, left → right. Each frame keeps its photo's exact ratio, so a shape
 * only trims corners/background — never the cake itself.
 * `delay` orders the load-in from the centre outwards.
 */
const heroCakes = [
  {
    src: "/images/hero/cake-4.webp", w: 1066, h: 1280, shape: "hero-shape-scallop", tint: "bg-blush-300", delay: 2,
    alt: "Lilac buttercream cake with mini designer shopping bags and pearls",
    sizes: "(max-width: 640px) 26vw, 240px",
    className: "z-10 w-[25%] mb-[9%] -rotate-[5deg] sm:w-[20.5%] sm:mb-[6%]",
  },
  {
    src: "/images/hero/cake-2.webp", w: 720, h: 1280, shape: "hero-shape-pill", tint: "bg-butter-100", delay: 1,
    alt: "Pastel yellow birthday cake with cute duckling toppers",
    sizes: "(max-width: 640px) 20vw, 180px",
    className: "z-20 w-[19%] mb-[3%] -mx-[5.5%] -rotate-[2deg] sm:w-[15.5%] sm:mb-[2%] sm:-mx-[1%]",
  },
  {
    src: "/images/hero/cake-1.webp", w: 1066, h: 1280, shape: "hero-shape-arch", tint: "bg-berry-500/25", delay: 0,
    alt: "White fresh cream birthday cake with a red organza bow and gold pearls",
    sizes: "(max-width: 640px) 36vw, 300px",
    className: "z-30 w-[34%] sm:w-[26%]",
  },
  {
    src: "/images/hero/cake-3.webp", w: 720, h: 1280, shape: "hero-shape-petal", tint: "bg-sage-200", delay: 1,
    alt: "Pink drip birthday cake with lollipops, candy balls and a name topper",
    sizes: "(max-width: 640px) 20vw, 180px",
    className: "z-20 w-[19%] mb-[3%] -mx-[5.5%] rotate-[2deg] sm:w-[15.5%] sm:mb-[2%] sm:-mx-[1%]",
  },
  {
    src: "/images/hero/cake-5.webp", w: 1066, h: 1280, shape: "hero-shape-squircle", tint: "bg-blush-200", delay: 2,
    alt: "White polka-dot birthday cake with a doll topper and name cookies",
    sizes: "(max-width: 640px) 26vw, 240px",
    className: "z-10 w-[25%] mb-[9%] rotate-[5deg] sm:w-[20.5%] sm:mb-[6%]",
  },
];

export function Hero() {
  const openOrder = useOrder();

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

      {/* Cake collage — five real cakes, each in its own shape */}
      <div className="relative mt-6 sm:mt-8">
        {/* Table surface */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(180deg,#f5e4df_0%,#f8ece8_60%,#fbf3f0_100%)]">
          <div className="absolute inset-x-0 top-0 h-6 -translate-y-1/2 bg-[linear-gradient(180deg,transparent,rgb(255_255_255/0.55),transparent)] blur-sm" />
        </div>

        <div className="relative mx-auto flex max-w-6xl items-end justify-center px-2 pb-10 sm:px-6 sm:pb-16">
          {heroCakes.map((c, i) => (
            <button
              key={c.src}
              type="button"
              onClick={() => openOrder({ mode: "custom" })}
              aria-label="Order a custom cake like this"
              className={`group relative shrink-0 cursor-pointer ${c.className}`}
            >
              <span className="load-rise block" style={{ "--d": `${650 + c.delay * 140}ms` } as CSSProperties}>
                <span className="contact-shadow absolute inset-x-[10%] -bottom-[4%] h-[8%] transition-transform duration-700 group-hover:scale-x-90" />
                <span className="block transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-y-2.5">
                  <span
                    className="product-shadow relative block animate-float"
                    style={{ aspectRatio: `${c.w} / ${c.h}`, animationDelay: `${i * -1.6}s` }}
                  >
                    {/* tinted twin, offset behind the photo */}
                    <span className={`absolute inset-0 translate-x-[5%] translate-y-[3.5%] ${c.shape} ${c.tint}`} />
                    <span className={`absolute inset-0 overflow-hidden ${c.shape}`}>
                      <Image
                        src={c.src}
                        alt={c.alt}
                        fill
                        sizes={c.sizes}
                        {...(c.delay === 0 ? { preload: true } : { loading: "eager" as const })}
                        className="object-cover"
                      />
                    </span>
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
