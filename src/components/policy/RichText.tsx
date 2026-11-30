import Link from "next/link";
import { Fragment } from "react";

const token = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
const linkRe = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

export const richLinkClass =
  "font-medium text-berry-700 underline decoration-berry-500/35 decoration-1 underline-offset-[3px] transition-colors hover:text-berry-600 hover:decoration-berry-600";

/** Renders text with **bold** and [label](href) markup. Internal links use next/link. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(token).map((part, i) => {
        if (!part) return null;
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const m = linkRe.exec(part);
        if (m) {
          const [, label, href] = m;
          return href.startsWith("/") ? (
            <Link key={i} href={href} className={richLinkClass}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={richLinkClass}>
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
