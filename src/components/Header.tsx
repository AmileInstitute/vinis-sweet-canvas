"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Close, Menu, WhatsApp } from "./icons";
import { OrderButton } from "./order/OrderButton";

const nav = [
  { href: "/#cakes", label: "Cakes" },
  { href: "/#offers", label: "Offers" },
  { href: "/#story", label: "Our Story" },
  { href: "/#contact", label: "Contact" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 animate-[headerIn_1s_cubic-bezier(.2,.75,.2,1)_both] transition-[background-color,border-color,box-shadow] duration-500 ${
        open
          ? "border-b border-ink/5 bg-porcelain"
          : scrolled
          ? "border-b border-ink/5 bg-porcelain/85 shadow-[0_8px_30px_-20px_rgb(116_26_50/0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between px-4 sm:px-8 md:h-[76px]">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative text-[0.84rem] tracking-[0.02em] text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-berry-500 transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <OrderButton
            className="btn-shine hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.8rem] font-medium tracking-wide text-cream transition duration-300 hover:-translate-y-0.5 hover:bg-berry-600 hover:shadow-[0_12px_24px_-12px_rgb(150_37_65/0.7)] sm:inline-flex"
          >
            <WhatsApp className="size-4" />
            Order now
          </OrderButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 grid size-11 place-items-center rounded-full text-ink transition hover:bg-blush-100 active:scale-90 md:hidden"
          >
            {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-500 md:hidden ${
          open ? "max-h-[100svh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex h-[calc(100svh-60px)] flex-col overflow-y-auto px-5 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/8 py-3.5 font-serif text-[1.75rem] text-ink transition-[padding,color] duration-300 hover:pl-2 hover:text-berry-600 active:text-berry-600"
            >
              {item.label}
            </Link>
          ))}
          <OrderButton
            onOpen={() => setOpen(false)}
            className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-medium text-cream active:scale-[0.98]"
          >
            <WhatsApp className="size-5" />
            Order a cake
          </OrderButton>
        </nav>
      </div>
    </header>
  );
}
