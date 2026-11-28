import { Sparkle } from "./icons";

const items = [
  "100% Eggless",
  "Fresh Dairy Cream",
  "HSE Notified Kitchen",
  "Baked to Order",
  "Custom Designs",
  "Dublin & Co. Meath",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="group relative overflow-hidden border-y border-ink/5 bg-porcelain py-3.5 sm:py-5" aria-label="Highlights">
      <div className="flex w-max animate-marquee items-center gap-7 pr-7 sm:gap-10 sm:pr-10 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-7 sm:gap-10 font-serif text-[1.05rem] italic text-ink-soft transition-colors duration-300 hover:text-berry-600 sm:text-2xl"
            aria-hidden={i >= items.length}
          >
            {t}
            <Sparkle className="size-3.5 text-rose-400 transition-transform duration-700 group-hover:rotate-90" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-porcelain to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-porcelain to-transparent" />
    </div>
  );
}
