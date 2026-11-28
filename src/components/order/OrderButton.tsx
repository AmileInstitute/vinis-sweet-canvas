"use client";

import type { ReactNode } from "react";
import { products, whatsappLink } from "@/lib/site";
import type { Mode } from "./LeadForm";
import { useOrder } from "./OrderContext";

/**
 * Opens the order sheet. Renders a real WhatsApp link so it still works
 * without JavaScript or when opened in a new tab.
 */
export function OrderButton({
  product,
  mode,
  promo,
  className,
  label,
  onOpen,
  children,
}: {
  product?: string;
  mode?: Mode;
  promo?: string;
  className?: string;
  label?: string;
  onOpen?: () => void;
  children: ReactNode;
}) {
  const open = useOrder();
  const p = product ? products.find((x) => x.id === product) : undefined;
  const fallback =
    mode === "custom"
      ? "Hi Vini! I'd like to discuss a custom cake design ✨"
      : p
      ? `Hi Vini! I'd love to order the ${p.name} 🎂`
      : "Hi Vini! I'd like to order a cake 🎂";

  return (
    <a
      href={whatsappLink(fallback)}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      aria-label={label}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        onOpen?.();
        open({ product, mode, promo });
      }}
    >
      {children}
    </a>
  );
}
