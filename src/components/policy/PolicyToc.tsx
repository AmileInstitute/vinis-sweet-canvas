"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "../icons";

type Item = { id: string; title: string };

const pad = (n: number) => String(n).padStart(2, "0");

/** "On this page" navigation: a collapsible list on phones, a sticky rail with scroll-spy on desktop. */
export function PolicyToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // A section becomes "current" once its top passes the upper third of the screen.
      const line = Math.max(160, window.innerHeight * 0.33);
      let current = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  return (
    <>
      {/* Phones & tablets */}
      <details
        ref={details}
        className="group rounded-2xl bg-porcelain shadow-soft ring-1 ring-ink/[0.05] lg:hidden"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-[0.9rem] font-medium text-ink">
          <span>
            On this page <span className="font-normal text-ink-muted">· {items.length} sections</span>
          </span>
          <ChevronDown className="size-4 text-ink-soft transition-transform duration-300 group-open:rotate-180" />
        </summary>
        <ol className="border-t border-ink/[0.06] p-2">
          {items.map((it, i) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                onClick={() => {
                  if (details.current) details.current.open = false;
                }}
                className="flex gap-3 rounded-xl px-2.5 py-2.5 text-[0.88rem] leading-snug text-ink-soft transition-colors active:bg-blush-50"
              >
                <span className="w-5 shrink-0 pt-px text-[0.74rem] font-semibold tabular-nums text-berry-600">
                  {pad(i + 1)}
                </span>
                {it.title}
              </a>
            </li>
          ))}
        </ol>
      </details>

      {/* Desktop */}
      <nav aria-label="On this page" className="hidden lg:block">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">On this page</p>
        <ol className="mt-4 border-l border-ink/10">
          {items.map((it) => {
            const on = it.id === active;
            return (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  aria-current={on ? "location" : undefined}
                  className={`-ml-px block border-l-2 py-1.5 pl-4 text-[0.84rem] leading-snug transition-colors duration-300 ${
                    on ? "border-berry-600 font-medium text-ink" : "border-transparent text-ink-muted hover:text-ink"
                  }`}
                >
                  {it.title}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
