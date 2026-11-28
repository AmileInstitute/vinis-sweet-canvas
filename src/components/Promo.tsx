import Image from "next/image";
import { OrderButton } from "./order/OrderButton";
import { Countdown } from "./Countdown";
import { Reveal } from "./Reveal";
import { ArrowRight, Gift, Truck } from "./icons";

export function Promo() {
  return (
    <section id="offers" className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-28">
      <div className="grid gap-3 sm:gap-5 lg:grid-cols-[1.55fr_1fr]">
        {/* Main festive offer */}
        <Reveal variant="scale" className="h-full">
          <article className="grain group relative isolate h-full overflow-hidden rounded-[1.6rem] bg-[linear-gradient(135deg,#7a1c35_0%,#9c2c48_48%,#bd5a6c_100%)] p-5 text-white sm:rounded-[2rem] sm:p-12 shadow-card transition-shadow duration-700 hover:shadow-[0_40px_80px_-30px_rgb(116_26_50/0.55)] sm:p-12">
            <div className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(255_220_225/0.35),transparent)] transition-transform duration-[1.5s] group-hover:-translate-x-10 group-hover:translate-y-10" />
            <div className="pointer-events-none absolute -bottom-40 left-1/3 -z-10 size-[380px] rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.12),transparent)]" />

            <div className="grid items-center gap-6 md:grid-cols-[1.15fr_1fr]">
              <div className="relative z-10">
                <div className="flex items-end justify-between gap-2">
                  <Reveal variant="mask" delay={150}>
                    <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-blush-100 sm:hidden">
                      Limited offer
                    </span>
                    <h2 className="font-serif text-[2.15rem] leading-[1] sm:text-[3.4rem]">
                      15% off festive
                      <br />
                      <em className="whitespace-nowrap text-blush-200">pre-orders</em>
                    </h2>
                  </Reveal>
                  <div className="relative -mr-2 -mt-2 aspect-[4/5] w-[96px] shrink-0 md:hidden">
                    <Image
                      src="/images/products/celebration-tier.png"
                      alt=""
                      fill
                      sizes="96px"
                      className="object-contain object-bottom drop-shadow-[0_14px_16px_rgb(40_6_16/0.4)]"
                    />
                  </div>
                </div>
                <Reveal delay={300}>
                  <p className="mt-3 max-w-sm text-[0.9rem] leading-relaxed text-white/80 sm:mt-5 sm:text-[0.98rem]">
                    Christmas is coming. Reserve your cake early and enjoy 15% off every fresh cream cake ordered
                    before 15 December.
                  </p>
                </Reveal>

                <Reveal delay={420}>
                  <span className="mt-4 inline-block rounded-full border border-dashed sm:mt-7 border-white/40 px-4 py-2 font-mono text-xs tracking-[0.2em] transition-colors duration-300 hover:border-white hover:bg-white/10">
                    CODE: MERRY15
                  </span>
                  <div className="mt-4 sm:mt-7">
                    <Countdown until="2026-12-15T23:59:59+00:00" />
                  </div>
                  <OrderButton
                    mode="order"
                    promo="MERRY15"
                    className="btn-shine mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 active:scale-[0.98] sm:mt-8 sm:inline-flex sm:w-auto text-[0.84rem] font-medium tracking-wide text-berry-700 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgb(40_6_16/0.5)]"
                  >
                    Pre-order now
                    <ArrowRight className="size-4" />
                  </OrderButton>
                </Reveal>
              </div>

              <Reveal variant="right" delay={250} className="relative mx-auto -mb-12 -mr-6 hidden w-full max-w-[380px] md:block">
                <span className="absolute inset-x-[12%] bottom-[2%] h-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(40_6_16/0.55),transparent)] blur-md transition-transform duration-700 group-hover:scale-x-90" />
                <div className="relative aspect-[4/5] transition-transform duration-[900ms] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-y-3 group-hover:-rotate-2">
                  <Image
                    src="/images/products/celebration-tier.png"
                    alt="Two-tier ivory celebration cake with a cascade of roses"
                    fill
                    sizes="(max-width: 768px) 80vw, 380px"
                    className="object-contain object-bottom drop-shadow-[0_24px_30px_rgb(40_6_16/0.35)]"
                  />
                </div>
              </Reveal>
            </div>
          </article>
        </Reveal>

        {/* Supporting offers */}
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-1">
          <Reveal variant="scale" delay={150} className="h-full">
            <MiniOffer
              tint="bg-[linear-gradient(150deg,#fbeae6_0%,#f3d6d0_100%)]"
              icon={<Gift className="size-6 text-berry-500" />}
              title="10% off your first order"
              text={
                <>
                  New to Vini’s? Mention <span className="font-medium text-ink">HELLO10</span> when you order.
                </>
              }
              image="/images/products/bento-cake.png"
            />
          </Reveal>
          <Reveal variant="scale" delay={300} className="h-full">
            <MiniOffer
              tint="bg-[linear-gradient(150deg,#eef2ee_0%,#d9e3db_100%)]"
              icon={<Truck className="size-6 text-ink-soft" />}
              title="Free delivery over €60"
              text="Across our local Dublin & Co. Meath area, carefully hand-delivered."
              image="/images/products/cupcakes-trio.png"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MiniOffer({
  tint,
  icon,
  title,
  text,
  image,
}: {
  tint: string;
  icon: React.ReactNode;
  title: string;
  text: React.ReactNode;
  image: string;
}) {
  return (
    <article
      className={`group relative flex h-full items-center gap-3 overflow-hidden rounded-[1.4rem] ${tint} p-4 pr-2 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:block sm:min-h-[250px] sm:rounded-[2rem] sm:p-8`}
    >
      <div className="min-w-0 flex-1">
      <span className="hidden size-12 place-items-center sm:inline-grid rounded-full bg-white/70 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
        {icon}
      </span>
      <h3 className="font-serif text-[1.3rem] leading-[1.1] text-ink sm:mt-6 sm:max-w-[11rem] sm:text-[1.85rem] sm:leading-[1.05]">{title}</h3>
      <p className="mt-1 text-[0.8rem] leading-snug text-ink-soft sm:mt-3 sm:max-w-[13rem] sm:text-sm sm:leading-relaxed">{text}</p>
      </div>
      <div className="relative aspect-square w-[92px] shrink-0 sm:absolute sm:-bottom-5 sm:-right-4 sm:w-[46%] sm:max-w-[210px] transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-x-2 group-hover:-translate-y-3 group-hover:rotate-[-4deg] group-hover:scale-105">
        <Image src={image} alt="" fill sizes="210px" className="product-shadow object-contain object-bottom" />
      </div>
    </article>
  );
}
