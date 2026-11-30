"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { products } from "@/lib/site";
import { Close } from "../icons";
import { LeadForm, emptyLead, type LeadState, type Mode } from "./LeadForm";

export type OpenOptions = { product?: string; mode?: Mode; promo?: string };

const OrderCtx = createContext<(o?: OpenOptions) => void>(() => {});

/** Opens the order sheet: `useOrder()({ product: "red-velvet" })`. */
export const useOrder = () => useContext(OrderCtx);

type Session = { n: number; initial: LeadState };

export function OrderProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [closing, setClosing] = useState(false);
  // Whatever the visitor typed survives closing and reopening the sheet.
  const draft = useRef<LeadState>(emptyLead);
  const lastFocus = useRef<HTMLElement | null>(null);
  const count = useRef(0);

  const open = useCallback((o: OpenOptions = {}) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    const d = draft.current;
    // Opening from a cake card pre-selects that design in the flavour it's shown in.
    const picked = o.product ? products.find((x) => x.id === o.product) : undefined;
    const initial: LeadState = {
      ...d,
      mode: o.mode ?? (o.product ? "order" : d.mode),
      productId: o.product ?? d.productId,
      flavour: picked ? picked.flavour : d.flavour,
      promo: o.promo ?? d.promo,
    };
    draft.current = initial;
    count.current += 1;
    setClosing(false);
    setSession({ n: count.current, initial });
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setSession(null);
      setClosing(false);
      lastFocus.current?.focus({ preventScroll: true });
    }, 280);
  }, []);

  // Lock page scroll + Esc to close while open
  useEffect(() => {
    if (!session) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev === "hidden" ? "" : prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [session, close]);

  return (
    <OrderCtx.Provider value={open}>
      {children}
      {session && (
        <OrderSheet
          key={session.n}
          initial={session.initial}
          closing={closing}
          onClose={close}
          onDraft={(s) => {
            draft.current = s;
          }}
        />
      )}
    </OrderCtx.Provider>
  );
}

function OrderSheet({
  initial,
  closing,
  onClose,
  onDraft,
}: {
  initial: LeadState;
  closing: boolean;
  onClose: () => void;
  onDraft: (s: LeadState) => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6">
      <div
        aria-hidden
        onClick={onClose}
        className={`absolute inset-0 bg-ink/45 backdrop-blur-[3px] ${closing ? "animate-[fadeOut_.28s_ease_both]" : "animate-[fadeIn_.3s_ease_both]"}`}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
        tabIndex={-1}
        style={drag ? { transform: `translateY(${drag}px)`, transition: "none" } : undefined}
        className={`relative flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[1.75rem] bg-porcelain shadow-[0_-20px_60px_-20px_rgb(44_33_36/0.45)] outline-none transition-transform duration-300 md:max-h-[88vh] md:max-w-[580px] md:rounded-[2rem] ${
          closing ? "sheet-out" : "sheet-in"
        }`}
      >
        {/* Header — drag down to dismiss on phones */}
        <div
          className="shrink-0 touch-none md:touch-auto"
          onTouchStart={(e) => (dragStart.current = e.touches[0].clientY)}
          onTouchMove={(e) => {
            if (dragStart.current === null) return;
            setDrag(Math.max(0, e.touches[0].clientY - dragStart.current));
          }}
          onTouchEnd={() => {
            dragStart.current = null;
            if (drag > 90) onClose();
            setDrag(0);
          }}
        >
          <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-ink/15 md:hidden" />
          <div className="flex items-start justify-between gap-4 px-5 pb-3.5 pt-3 sm:px-7 md:pt-6">
            <div>
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-berry-600">
                Vini’s Sweet Canvas
              </p>
              <h2 id="order-title" className="mt-1 font-serif text-[1.55rem] leading-tight text-ink sm:text-[1.85rem]">
                Let’s plan your cake
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-blush-50 text-ink transition hover:bg-blush-100 active:scale-90"
            >
              <Close className="size-5" />
            </button>
          </div>
        </div>

        <LeadForm variant="sheet" initial={initial} onDraft={onDraft} />
      </div>
    </div>
  );
}
