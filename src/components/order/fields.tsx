import type { ReactNode, SelectHTMLAttributes } from "react";
import { Check, ChevronDown } from "../icons";

/** Shared input look — matches the rest of the site (cream fill, soft rose focus ring). */
export const fieldClass =
  "w-full rounded-xl border border-ink/10 bg-cream/70 px-3.5 py-3 text-base text-ink placeholder:text-ink-muted/70 outline-none transition duration-300 hover:border-ink/25 focus:border-rose-400 focus:bg-white focus:shadow-soft focus:ring-4 focus:ring-blush-100 sm:rounded-2xl sm:px-4 sm:py-3.5 sm:text-[0.95rem] aria-[invalid=true]:border-berry-500 aria-[invalid=true]:ring-4 aria-[invalid=true]:ring-berry-500/10";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  optional,
  className = "",
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-2 text-[0.8rem] font-medium text-ink-soft sm:text-[0.82rem]">
        {label}
        {optional && <span className="text-[0.7rem] font-normal text-ink-muted">Optional</span>}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1.5 text-[0.76rem] font-medium text-berry-600 motion-safe:animate-[fadeUp_.35s_ease_both]">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1.5 text-[0.74rem] leading-snug text-ink-muted">{hint}</p>
      )}
    </div>
  );
}

/** Group label used above chip / card radio groups. */
export function GroupLabel({ children, optional, error }: { children: ReactNode; optional?: boolean; error?: string }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-2">
      <span className="text-[0.8rem] font-medium text-ink-soft sm:text-[0.82rem]">{children}</span>
      {error ? (
        <span role="alert" className="text-[0.72rem] font-medium text-berry-600">{error}</span>
      ) : (
        optional && <span className="text-[0.7rem] text-ink-muted">Optional</span>
      )}
    </div>
  );
}

/** Styled native select — real <select> so phones get their own picker. */
export function Select({ className = "", children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={`${fieldClass} cursor-pointer appearance-none pr-11 ${className}`}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-[1.1rem] -translate-y-1/2 text-ink-muted" />
    </div>
  );
}

/** Pill radio group — same look as the cake category chips. */
export function Chips({
  name,
  options,
  value,
  onChange,
  label,
  optional,
  error,
}: {
  name: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
  optional?: boolean;
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="contents">
        <GroupLabel optional={optional} error={error}>{label}</GroupLabel>
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o}
            className="cursor-pointer select-none rounded-full border border-ink/10 bg-white px-3.5 py-2 text-[0.82rem] tracking-wide text-ink-soft transition-all duration-300 hover:border-ink/25 hover:text-ink active:scale-95 has-checked:border-ink has-checked:bg-ink has-checked:text-cream has-checked:shadow-[0_10px_24px_-12px_rgb(44_33_36/0.6)] has-focus-visible:ring-4 has-focus-visible:ring-blush-200"
          >
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Larger radio cards with an icon and a hint line (delivery method, time slot). */
export function OptionCards({
  name,
  options,
  value,
  onChange,
  label,
  cols = 2,
  compact,
  error,
}: {
  name: string;
  options: { id: string; title: string; hint?: string; icon?: ReactNode }[];
  value: string;
  onChange: (v: string) => void;
  label: string;
  cols?: 2 | 3;
  compact?: boolean;
  error?: string;
}) {
  return (
    <fieldset>
      <legend className="contents">
        <GroupLabel error={error}>{label}</GroupLabel>
      </legend>
      <div className={`grid gap-2 ${cols === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {options.map((o) => (
          <label
            key={o.id}
            className={`group relative flex cursor-pointer select-none flex-col gap-1 rounded-2xl border border-ink/10 bg-white ${compact ? "items-center px-2 py-2.5 text-center" : "p-3"} transition-all duration-300 hover:border-ink/25 active:scale-[0.98] has-checked:border-ink has-checked:bg-blush-50 has-checked:shadow-soft has-focus-visible:ring-4 has-focus-visible:ring-blush-200`}
          >
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="peer sr-only"
            />
            <span className={`absolute right-2.5 top-2.5 size-[1.15rem] ${compact ? "hidden" : "grid"} place-items-center rounded-full border border-ink/15 bg-white text-transparent transition-colors duration-300 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream`}>
              <Check className="size-3" strokeWidth={2.5} />
            </span>
            {o.icon && <span className="text-berry-500">{o.icon}</span>}
            <span className={`font-serif leading-tight text-ink ${compact ? "text-[0.95rem]" : "pr-5 text-[1rem]"}`}>{o.title}</span>
            {o.hint && <span className={`leading-snug text-ink-muted ${compact ? "text-[0.66rem]" : "text-[0.72rem]"}`}>{o.hint}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Custom checkbox in the site style. */
export function Checkbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer select-none items-start gap-3 rounded-2xl border border-ink/10 bg-white p-3 transition-colors duration-300 hover:border-ink/25 has-checked:border-ink/30 has-checked:bg-blush-50 has-focus-visible:ring-4 has-focus-visible:ring-blush-200">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-ink/20 bg-white text-transparent transition-colors duration-300 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream">
        <Check className="size-3.5" strokeWidth={2.5} />
      </span>
      <span className="text-[0.84rem] leading-snug text-ink-soft">{children}</span>
    </label>
  );
}
