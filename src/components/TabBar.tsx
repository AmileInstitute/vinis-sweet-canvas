"use client";

import Link from "next/link";
import { useEffect, useState, type ComponentType, type SVGProps } from "react";
import { Cake, Chat, Home, Tag, WhatsApp } from "./icons";
import { OrderButton } from "./order/OrderButton";

type Tab = { id: string; href: string; label: string; icon: ComponentType<SVGProps<SVGSVGElement>> };

const left: Tab[] = [
  { id: "top", href: "/#top", label: "Home", icon: Home },
  { id: "cakes", href: "/#cakes", label: "Cakes", icon: Cake },
];
const right: Tab[] = [
  { id: "offers", href: "/#offers", label: "Offers", icon: Tag },
  { id: "contact", href: "/#contact", label: "Enquire", icon: Chat },
];
const watched = ["top", "offers", "cakes", "story", "contact", "faq"];

/**
 * App-style bottom navigation, phones only.
 * `initial` is the highlighted tab before any home-page section is in view ("" for none).
 */
export function TabBar({ initial = "top" }: { initial?: string }) {
  const [active, setActive] = useState(initial);
  const [typing, setTyping] = useState(false);

  // Highlight the section in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of watched) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  // Get out of the way while the on-screen keyboard is up
  useEffect(() => {
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && t.matches("input, textarea, select");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const item = (t: Tab) => {
    const on = active === t.id;
    const Icon = t.icon;
    return (
      <Link
        key={t.id}
        href={t.href}
        aria-current={on ? "page" : undefined}
        className={`flex flex-1 flex-col items-center justify-center gap-1 py-1.5 text-[0.66rem] font-medium tracking-wide transition-colors duration-300 active:scale-90 ${
          on ? "text-berry-600" : "text-ink-muted"
        }`}
      >
        <span
          className={`grid h-7 w-12 place-items-center rounded-full transition-colors duration-300 ${
            on ? "bg-blush-100" : ""
          }`}
        >
          <Icon className="size-[1.35rem]" strokeWidth={on ? 1.9 : 1.5} />
        </span>
        {t.label}
      </Link>
    );
  };

  return (
    <nav
      aria-label="Quick navigation"
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-ink/[0.06] bg-porcelain/92 pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-18px_rgb(116_26_50/0.3)] backdrop-blur-xl transition-transform duration-300 md:hidden ${
        typing ? "translate-y-full" : ""
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-md items-stretch px-2">
        {left.map(item)}
        <div className="flex flex-1 justify-center">
          <OrderButton
            className="-mt-5 flex flex-col items-center gap-1 text-[0.66rem] font-semibold tracking-wide text-berry-700 active:scale-95"
          >
            <span className="grid size-[3.4rem] place-items-center rounded-full bg-[linear-gradient(145deg,#c8285a,#86143a)] text-white shadow-[0_10px_22px_-8px_rgb(134_20_58/0.75)] ring-4 ring-porcelain">
              <WhatsApp className="size-6" />
            </span>
            Order
          </OrderButton>
        </div>
        {right.map(item)}
      </div>
    </nav>
  );
}
