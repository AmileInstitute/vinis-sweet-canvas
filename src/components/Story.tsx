import Image from "next/image";
import { reviews } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Heart, Leaf, Shield, Sparkle, Star } from "./icons";

const promises = [
  { icon: Leaf, title: "100% eggless", text: "Every recipe perfected without eggs — soft, moist and light." },
  { icon: Sparkle, title: "Fresh cream only", text: "Real dairy cream, never artificial toppings. Not too sweet." },
  { icon: Shield, title: "HSE notified", text: "A registered home kitchen with strict hygiene standards." },
  { icon: Heart, title: "Made by hand", text: "Baked to order in small batches, finished with care." },
];

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden py-12 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-4 sm:gap-16 sm:px-8 lg:grid-cols-2 lg:gap-24">
        {/* Visual */}
        <div className="group relative mx-auto w-full max-w-[250px] sm:max-w-[520px]">
          <Reveal variant="clip">
            <div className="grain relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-[linear-gradient(180deg,#ecd0ca_0%,#f3e1dc_62%,#f8ece8_100%)] shadow-card">
              <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(180deg,#f6e7e3,#fbf3f0)]" />
              <div className="absolute inset-x-[9%] bottom-[12%] aspect-square transition-transform duration-[1.1s] ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-y-3 group-hover:scale-[1.04]">
                <span className="contact-shadow absolute inset-x-[8%] -bottom-[3%] h-[10%]" />
                <Image
                  src="/images/cakes/red-velvet.webp"
                  alt="Vini’s red velvet fresh cream cake with cream petals and red velvet crumb"
                  fill
                  sizes="(max-width: 1024px) 80vw, 440px"
                  className="product-shadow object-contain object-bottom"
                />
              </div>
            </div>
          </Reveal>
          <Reveal variant="left" delay={500} className="absolute -left-8 top-[16%]">
            <div className="animate-float rounded-2xl bg-white/90 px-3.5 py-2.5 shadow-soft sm:px-5 sm:py-4 backdrop-blur">
              <p className="font-serif text-2xl leading-none text-ink sm:text-3xl">100%</p>
              <p className="mt-1.5 text-xs text-ink-muted">eggless, always</p>
            </div>
          </Reveal>
          <Reveal variant="right" delay={700} className="absolute -right-8 bottom-[8%]">
            <div className="flex animate-float items-center gap-2.5 rounded-2xl bg-white/90 px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-4 shadow-soft backdrop-blur [animation-delay:-3.5s]">
              <span className="grid size-8 place-items-center rounded-full bg-blush-100 text-berry-500 sm:size-10">
                <Heart className="size-4 sm:size-5" />
              </span>
              <div>
                <p className="text-sm font-medium text-ink">Self-taught baker</p>
                <p className="text-xs text-ink-muted">Dublin &amp; Co. Meath</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Copy */}
        <div>
          <SectionHeading
            align="left"
            title={
              <>
                Baked with heart,
                <br />
                <em className="text-berry-600">never with eggs.</em>
              </>
            }
            intro="Vini’s Sweet Canvas began in a home kitchen with one simple wish — that everyone at the table could enjoy a beautiful celebration cake. Today every bake is still made personally by Vini: self-taught, endlessly curious, and obsessed with getting the cream just right."
          />

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-x-8 sm:gap-y-3">
            {promises.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={150 + i * 110}>
                <div className="group flex h-full flex-col gap-2.5 rounded-2xl bg-white/70 p-3.5 ring-1 ring-ink/[0.04] transition-colors duration-500 sm:-mx-3 sm:flex-row sm:gap-4 sm:bg-transparent sm:p-3 sm:ring-0 sm:hover:bg-white/70">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border sm:size-11 border-rose-400/30 bg-blush-50 text-berry-500 transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110 group-hover:border-berry-500 group-hover:bg-berry-500 group-hover:text-white">
                    <Icon className="size-[1.1rem] sm:size-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.02rem] leading-tight text-ink sm:text-lg">{title}</h3>
                    <p className="mt-1 text-[0.76rem] leading-snug text-ink-soft sm:text-sm sm:leading-relaxed">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Client love */}
      <div className="mx-auto mt-14 max-w-7xl px-4 sm:mt-28 sm:px-8">
        <SectionHeading
          title={
            <>
              Kind words, <em className="text-berry-600">sweet memories</em>
            </>
          }
        />
        <div className="rail -mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mt-12 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {reviews.map((r, i) => (
            <Reveal key={r.name} variant="up" delay={i * 140} className="w-[84%] shrink-0 snap-center md:h-full md:w-auto">
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-ink/5 bg-porcelain p-5 shadow-soft sm:rounded-[1.75rem] sm:p-8 transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)] hover:-translate-y-2 hover:shadow-card">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-2 -top-8 font-serif text-[9rem] leading-none text-blush-100 transition-all duration-700 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:text-blush-200"
                >
                  ”
                </span>
                <div className="relative flex gap-1 text-berry-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="size-4 transition-transform duration-300 group-hover:scale-125"
                      style={{ transitionDelay: `${s * 50}ms` }}
                    />
                  ))}
                </div>
                <blockquote className="relative mt-3 flex-1 font-serif text-[1.05rem] leading-snug text-ink sm:mt-5 sm:text-[1.2rem]">
                  “{r.quote}”
                </blockquote>
                <figcaption className="relative mt-4 flex items-center gap-3 border-t border-ink/5 pt-4 sm:mt-6 sm:pt-5">
                  <span className="grid size-10 place-items-center rounded-full bg-blush-100 font-serif text-lg text-berry-600 transition-colors duration-500 group-hover:bg-berry-500 group-hover:text-white">
                    {r.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{r.name}</span>
                    <span className="block text-xs text-ink-muted">{r.place}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
