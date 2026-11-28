import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  title,
  intro,
  align = "center",
}: {
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
}) {
  const a = align === "center" ? "mx-auto text-center items-center" : "items-start text-left";
  return (
    <div className={`flex max-w-2xl flex-col ${a}`}>
      <Reveal variant="mask">
        <h2 className="font-serif text-[2.05rem] leading-[1.04] text-ink sm:text-[3.1rem]">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={150}>
          <p className="mt-3 max-w-lg text-[0.93rem] leading-relaxed sm:mt-5 sm:text-[0.98rem] text-ink-soft">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
