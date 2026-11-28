"use client";

import { useEffect, useState } from "react";

type Left = { d: number; h: number; m: number; s: number };

function diff(target: number): Left | null {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  return {
    d: Math.floor(ms / 86_400_000),
    h: Math.floor((ms / 3_600_000) % 24),
    m: Math.floor((ms / 60_000) % 60),
    s: Math.floor((ms / 1000) % 60),
  };
}

export function Countdown({ until }: { until: string }) {
  // Starts empty so server and first client render match; filled in after mount.
  const [left, setLeft] = useState<Left | null | undefined>(undefined);

  useEffect(() => {
    const target = new Date(until).getTime();
    const tick = () => setLeft(diff(target));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [until]);

  if (left === null) {
    return <p className="text-sm text-white/80">This offer has ended — ask us about our latest deals!</p>;
  }

  const cells: [string, number | undefined][] = [
    ["Days", left?.d],
    ["Hours", left?.h],
    ["Mins", left?.m],
    ["Secs", left?.s],
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:flex sm:gap-2.5" aria-label="Time left on this offer">
      {cells.map(([label, v]) => (
        <div
          key={label}
          className="flex flex-col items-center rounded-2xl border border-white/15 bg-white/10 py-2 sm:w-[64px] sm:py-2.5 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/20"
        >
          <span className="h-[1.7rem] overflow-hidden">
            <span
              key={v}
              className="block font-serif text-[1.6rem] leading-none tabular-nums text-white motion-safe:animate-[tick_.45s_cubic-bezier(.2,.75,.2,1)]"
            >
              {v === undefined ? "--" : String(v).padStart(2, "0")}
            </span>
          </span>
          <span className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-white/65">{label}</span>
        </div>
      ))}
    </div>
  );
}
