import Link from "next/link";

export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
  const color = tone === "light" ? "text-cream [&>span:first-child]:text-blush-200" : "text-ink";
  const muted = tone === "light" ? "text-blush-200" : "text-ink-soft";
  return (
    <Link
      href="/"
      aria-label="Vini’s Sweet Canvas — home"
      className={`group inline-flex flex-col items-center leading-none ${color}`}
    >
      <span className="font-serif text-[1.6rem] font-bold sm:text-[2.05rem] italic leading-none text-berry-600 transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:-translate-y-0.5 group-hover:-rotate-2">
        Vini’s
      </span>
      <span className={`mt-0.5 font-sans text-[0.5rem] font-semibold uppercase tracking-[0.36em] sm:mt-1 sm:text-[0.6rem] ${muted}`}>
        Sweet Canvas
      </span>
    </Link>
  );
}
