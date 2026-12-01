"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import {
  FLAVOUR_COUNT,
  anyFlavourNote,
  categories,
  flavours,
  occasions,
  products,
  collectionPointsText,
  site,
  sizeOptions,
  tierOptions,
  timeSlots,
  whatsappLink,
} from "@/lib/site";
import { photoUrl } from "@/lib/photos";
import { tints } from "@/lib/tints";
import { Cake, ChevronDown, MapPin, Receipt, Sparkle, Truck, WhatsApp } from "../icons";
import { Chips, Field, OptionCards, Select, fieldClass } from "./fields";
import { PhotoUpload, type PhotoStatus } from "./PhotoUpload";

export type Mode = "order" | "custom";

export type LeadState = {
  mode: Mode;
  productId: string;
  /** Cake weight, e.g. "1 kg" — one of sizeOptions. */
  size: string;
  /** Free text: message on the cake or any custom request. */
  customMessage: string;
  occasion: string;
  tiers: string;
  flavour: string;
  design: string;
  /** Cloudinary public ids of the reference photos the visitor uploaded (max 3). */
  photos: string[];
  date: string;
  slot: string;
  method: "Delivery" | "Collection";
  collectionPoint: string;
  address: string;
  town: string;
  eircode: string;
  name: string;
  phone: string;
  notes: string;
  promo: string;
};

export const emptyLead: LeadState = {
  mode: "order",
  productId: products[0].id,
  size: "1 kg",
  customMessage: "",
  occasion: "Birthday",
  tiers: "1 tier",
  flavour: flavours[0],
  design: "",
  photos: [],
  date: "",
  slot: "Afternoon",
  method: "Delivery",
  collectionPoint: "",
  address: "",
  town: "",
  eircode: "",
  name: "",
  phone: "",
  notes: "",
  promo: "",
};

type Errors = Partial<Record<keyof LeadState, string>>;

/** yyyy-mm-dd for today + offset days, in the visitor's local time. */
function isoDay(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

const noSubscribe = () => () => {};

/** today + offset as yyyy-mm-dd on the client; "" on the server / prerender. */
function useClientDay(offset: number) {
  return useSyncExternalStore(noSubscribe, () => isoDay(offset), () => "");
}

function prettyDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-IE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Irish Eircode: routing key (A65, D6W…) + 4-character unique identifier. */
const eircodeRe = /^[A-Z]\d[\dW]\s?[0-9A-Z]{4}$/;

function validate(s: LeadState): Errors {
  const e: Errors = {};
  if (s.mode === "custom" && s.design.trim().length < 5) e.design = "Describe your idea in a few words";
  if (!s.date) e.date = "Choose the date you need it";
  if (s.method === "Delivery" && !s.address.trim()) e.address = "Where should we deliver?";
  if (s.method === "Delivery" && !s.town.trim()) e.town = "Add your town or area";
  if (s.method === "Delivery" && !eircodeRe.test(s.eircode.trim().toUpperCase()))
    e.eircode = s.eircode.trim() ? "Please check your Eircode, e.g. D15 X2Y3" : "Eircode is needed for delivery";
  if (s.method === "Collection" && !s.collectionPoint) e.collectionPoint = "Choose a collection point";
  if (!s.name.trim()) e.name = "Please tell us your name";
  if (s.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number";
  return e;
}

/** The WhatsApp message Vini receives. */
export function buildMessage(s: LeadState, morePhotos = false) {
  const L: string[] = [];
  const add = (t: string | false | undefined) => t && L.push(t);
  const gap = () => L.push("");
  const slot = timeSlots.find((t) => t.id === s.slot);
  const size = sizeOptions.find((o) => o.id === s.size);
  const sizeLine = `${s.size}${size ? ` (serves ${size.hint})` : ""}`;
  // Keep the customer's own line breaks, but drop empty lines so the chat stays tidy.
  const custom = s.customMessage
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .join("\n");

  if (s.mode === "order") {
    const p = products.find((x) => x.id === s.productId) ?? products[0];
    add("🎂 *New cake order* — Vini’s Sweet Canvas");
    gap();
    add(`*Cake design:* ${p.name}`);
    add(`*Flavour:* ${s.flavour}`);
    add(`*Size:* ${sizeLine}`);
  } else {
    add("✨ *Custom cake request* — Vini’s Sweet Canvas");
    gap();
    add(`*Occasion:* ${s.occasion}`);
    add(`*Design idea:* ${s.design.trim()}`);
    add(`*Flavour:* ${s.flavour}`);
    add(`*Size:* ${sizeLine} · ${s.tiers}`);
  }
  if (s.photos.length) {
    add(`📸 *Reference photo${s.photos.length > 1 ? "s" : ""}:*`);
    s.photos.forEach((id) => add(photoUrl(id)));
  }
  // A photo that failed to upload: the customer sends it by hand, and Vini knows to expect it.
  add(morePhotos && `📸 I have ${s.photos.length ? "more " : ""}reference photos — sending them in this chat.`);
  add(custom && (custom.includes("\n") ? `*Custom message:*\n${custom}` : `*Custom message:* ${custom}`));

  gap();
  add(`📅 *Date needed:* ${prettyDate(s.date)} · ${s.slot}${slot ? ` (${slot.hint})` : ""}`);
  if (s.method === "Delivery") {
    const where = [s.address.trim(), s.town.trim(), s.eircode.trim().toUpperCase()].filter(Boolean).join(", ");
    add(`🚚 *Delivery to:* ${where}`);
  } else {
    add(`🏠 *Collection* from ${s.collectionPoint}`);
  }

  gap();
  add(`👤 *Name:* ${s.name.trim()}`);
  add(`📞 *Phone:* ${s.phone.trim()}`);
  add(s.notes.trim() && `📝 *Notes / allergies:* ${s.notes.trim()}`);
  add(s.promo.trim() && `🏷️ *Promo code:* ${s.promo.trim().toUpperCase()}`);
  gap();
  add("💳 *Payment:* 100% pre-payment to confirm the order");
  return L.join("\n");
}

export function LeadForm({
  initial = emptyLead,
  variant,
  onDraft,
}: {
  initial?: LeadState;
  variant: "sheet" | "inline";
  onDraft?: (s: LeadState) => void;
}) {
  const sheet = variant === "sheet";
  const uid = useId();
  const [s, setS] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [photoStatus, setPhotoStatus] = useState<PhotoStatus>("idle");
  // Latest state, for updates that land after an await (photo uploads finish in the background).
  const latest = useRef(initial);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Read "today" only in the browser — never during the static prerender.
  const minDate = useClientDay(1);
  const soonDate = useClientDay(3);

  const update = useCallback(
    (fn: (cur: LeadState) => Partial<LeadState>) => {
      const next = { ...latest.current, ...fn(latest.current) };
      latest.current = next;
      setS(next);
      onDraft?.(next);
    },
    [onDraft],
  );

  function set<K extends keyof LeadState>(k: K, v: LeadState[K]) {
    update(() => ({ [k]: v }));
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  }

  /** Choosing another design switches the flavour to the one it's shown in; the visitor can still change it. */
  function pickDesign(id: string) {
    const p = products.find((x) => x.id === id);
    update((cur) => ({ productId: id, flavour: p ? p.flavour : cur.flavour }));
  }

  const addPhoto = useCallback((id: string) => update((cur) => ({ photos: [...cur.photos, id] })), [update]);
  const removePhoto = useCallback(
    (id: string) => update((cur) => ({ photos: cur.photos.filter((x) => x !== id) })),
    [update],
  );
  const uploading = photoStatus === "busy";

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (uploading) return; // the button says "Uploading photos…" until the links are ready
    const errs = validate(s);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.querySelector<HTMLElement>("input, textarea, select")?.focus({ preventScroll: true });
      return;
    }
    const url = whatsappLink(buildMessage(s, photoStatus === "failed"));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  }

  const product = products.find((p) => p.id === s.productId) ?? products[0];
  const isOrder = s.mode === "order";

  const sizeField = (
    <OptionCards
      name="size"
      label="Cake size"
      cols={3}
      compact
      value={s.size}
      onChange={(v) => set("size", v)}
      options={sizeOptions.map((o) => ({ id: o.id, title: o.id, hint: o.hint }))}
    />
  );

  if (sentUrl) {
    return (
      <div className={`flex flex-col items-center text-center motion-safe:animate-[fadeUp_.5s_ease_both] ${sheet ? "px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-6" : "py-8"}`}>
        <span className="grid size-16 place-items-center rounded-full bg-[#25D366]/12 text-[#1da851] ring-8 ring-[#25D366]/5">
          <WhatsApp className="size-8" />
        </span>
        <h3 className="mt-5 font-serif text-[1.7rem] leading-tight text-ink">Almost there!</h3>
        <p className="mt-2 max-w-xs text-[0.92rem] leading-relaxed text-ink-soft">
          WhatsApp has opened with your {isOrder ? "order" : "request"} filled in. Just tap{" "}
          <span className="font-semibold text-ink">Send</span> and Vini will reply shortly.
        </p>
        <a
          href={sentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shine mt-6 inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-[#1da851] px-6 py-3.5 text-[0.88rem] font-medium text-white shadow-[0_14px_30px_-14px_rgb(29_168_81/0.8)] transition active:scale-[0.98]"
        >
          <WhatsApp className="size-5" />
          Open WhatsApp again
        </a>
        <button
          type="button"
          onClick={() => setSentUrl(null)}
          className="mt-3 rounded-full px-4 py-2 text-[0.84rem] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
        >
          Edit my details
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className={sheet ? "flex min-h-0 flex-1 flex-col" : ""}>
      {/* Order / Custom tabs */}
      <div className={sheet ? "px-5 pb-3 sm:px-7" : "mb-6"}>
        <div role="tablist" aria-label="Type of order" className="relative grid grid-cols-2 rounded-full bg-blush-50 p-1 ring-1 ring-ink/[0.05]">
          <span
            aria-hidden
            className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink shadow-[0_8px_20px_-10px_rgb(44_33_36/0.7)] transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] ${
              isOrder ? "" : "translate-x-full"
            }`}
          />
          {(
            [
              ["order", "Order a cake", <Cake key="i" className="size-[1.05rem]" />],
              ["custom", "Custom design", <Sparkle key="i" className="size-[1.05rem]" />],
            ] as const
          ).map(([id, text, icon]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={s.mode === id}
              onClick={() => {
                set("mode", id);
                scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full py-2.5 text-[0.84rem] font-medium tracking-wide transition-colors duration-300 active:scale-[0.97] ${
                s.mode === id ? "text-cream" : "text-ink-soft hover:text-ink"
              }`}
            >
              {icon}
              {text}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scrollRef}
        className={sheet ? "min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7" : ""}
      >
        {/* 1 — the cake */}
        <Section n={1} title={isOrder ? "Your cake" : "Your dream cake"}>
          {isOrder ? (
            <>
              <div
                data-field="productId"
                className={`relative flex items-center gap-3 rounded-2xl ${tints[product.tint]} p-2.5 pr-3 ring-1 ring-ink/[0.05] transition has-focus-visible:ring-4 has-focus-visible:ring-blush-200`}
              >
                <div className="relative size-[68px] shrink-0">
                  <Image src={product.image} alt="" fill sizes="68px" className="product-shadow object-contain object-bottom" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-[1.08rem] leading-tight text-ink">{product.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-[0.74rem] text-ink-muted">{product.description}</p>
                  <p className="mt-1 text-[0.72rem] text-ink-muted">Available in all {FLAVOUR_COUNT} flavours</p>
                </div>
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-white/85 px-2.5 py-1.5 text-[0.72rem] font-medium text-ink shadow-soft">
                  Change
                  <ChevronDown className="size-3.5" />
                </span>
                {/* Real select stretched over the card: native picker on phones */}
                <select
                  aria-label="Choose your cake design"
                  value={s.productId}
                  onChange={(e) => pickDesign(e.target.value)}
                  className="absolute inset-0 cursor-pointer appearance-none opacity-0"
                >
                  {categories.map((c) => (
                    <optgroup key={c.id} label={c.label}>
                      {products
                        .filter((p) => p.category === c.id)
                        .map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <Field label="Flavour" htmlFor={`${uid}orderFlavour`} hint={anyFlavourNote}>
                <Select id={`${uid}orderFlavour`} value={s.flavour} onChange={(e) => set("flavour", e.target.value)}>
                  {flavours.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </Select>
              </Field>
              {sizeField}
            </>
          ) : (
            <>
              <Chips name="occasion" label="What’s the occasion?" options={occasions} value={s.occasion} onChange={(v) => set("occasion", v)} />
              <div data-field="design">
                <Field label="Describe your design" htmlFor={`${uid}design`} error={errors.design} hint="Theme, colours, decorations, toppers — the more detail, the better.">
                  <textarea
                    id={`${uid}design`}
                    rows={3}
                    value={s.design}
                    onChange={(e) => set("design", e.target.value)}
                    aria-invalid={!!errors.design}
                    placeholder="e.g. Pastel unicorn theme, pink & gold, name on top"
                    className={`${fieldClass} resize-none`}
                  />
                </Field>
              </div>
              <Field label="Flavour" htmlFor={`${uid}flavour`}>
                <Select id={`${uid}flavour`} value={s.flavour} onChange={(e) => set("flavour", e.target.value)}>
                  {flavours.map((f) => (
                    <option key={f}>{f}</option>
                  ))}
                </Select>
              </Field>
              {sizeField}
              <Chips name="tiers" label="Tiers" options={tierOptions} value={s.tiers} onChange={(v) => set("tiers", v)} />
            </>
          )}
          <PhotoUpload initial={s.photos} onAdd={addPhoto} onRemove={removePhoto} onStatus={setPhotoStatus} />
          <Field
            label="Custom message"
            htmlFor={`${uid}customMessage`}
            optional
            hint="The message on your cake, or anything you’d like changed — colours, a topper, a theme."
          >
            <textarea
              id={`${uid}customMessage`}
              rows={3}
              maxLength={300}
              value={s.customMessage}
              onChange={(e) => set("customMessage", e.target.value)}
              placeholder={"“Happy Birthday Aoife” on the cake\nPink & gold colours, a number 5 topper"}
              className={`${fieldClass} resize-none`}
            />
          </Field>
        </Section>

        {/* 2 — when & where */}
        <Section n={2} title="When & where">
          <div data-field="date">
            <Field
              label="Date needed"
              htmlFor={`${uid}date`}
              error={errors.date}
              hint={
                s.date && soonDate && s.date < soonDate
                  ? "Short notice — we’ll confirm availability on WhatsApp."
                  : "We recommend ordering 3–5 days ahead (2 weeks for tiered cakes)."
              }
            >
              <input
                id={`${uid}date`}
                type="date"
                min={minDate || undefined}
                value={s.date}
                onChange={(e) => set("date", e.target.value)}
                aria-invalid={!!errors.date}
                className={`${fieldClass} min-h-[3.1rem] [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-50 [&::-webkit-date-and-time-value]:text-left`}
              />
            </Field>
          </div>
          <OptionCards
            name="slot"
            label="Preferred time"
            cols={3}
            compact
            value={s.slot}
            onChange={(v) => set("slot", v)}
            options={timeSlots.map((t) => ({ id: t.id, title: t.id, hint: t.hint }))}
          />
          <OptionCards
            name="method"
            label="Delivery or collection?"
            value={s.method}
            onChange={(v) => set("method", v as LeadState["method"])}
            options={[
              { id: "Delivery", title: "Delivery", hint: "Free to selected areas in Dublin & Meath", icon: <Truck className="size-5" /> },
              { id: "Collection", title: "Collection", hint: collectionPointsText, icon: <MapPin className="size-5" /> },
            ]}
          />
          {s.method === "Collection" && (
            <div data-field="collectionPoint" className="motion-safe:animate-[fadeUp_.4s_ease_both]">
              <OptionCards
                name="collectionPoint"
                label="Collection point"
                cols={3}
                compact
                value={s.collectionPoint}
                onChange={(v) => set("collectionPoint", v)}
                error={errors.collectionPoint}
                options={site.collectionPoints.map((p) => ({ id: p, title: p }))}
              />
            </div>
          )}
          {s.method === "Delivery" && (
            <div className="grid grid-cols-2 gap-3 motion-safe:animate-[fadeUp_.4s_ease_both]">
              <div data-field="address" className="col-span-2">
                <Field label="Delivery address" htmlFor={`${uid}address`} error={errors.address}>
                  <input
                    id={`${uid}address`}
                    autoComplete="street-address"
                    value={s.address}
                    onChange={(e) => set("address", e.target.value)}
                    aria-invalid={!!errors.address}
                    placeholder="House no., street"
                    className={fieldClass}
                  />
                </Field>
              </div>
              <div data-field="town">
                <Field label="Town / area" htmlFor={`${uid}town`} error={errors.town}>
                  <input
                    id={`${uid}town`}
                    autoComplete="address-level2"
                    value={s.town}
                    onChange={(e) => set("town", e.target.value)}
                    aria-invalid={!!errors.town}
                    placeholder="Navan"
                    className={fieldClass}
                  />
                </Field>
              </div>
              <div data-field="eircode">
                <Field label="Eircode" htmlFor={`${uid}eircode`} error={errors.eircode}>
                  <input
                    id={`${uid}eircode`}
                    autoComplete="postal-code"
                    value={s.eircode}
                    onChange={(e) => set("eircode", e.target.value.toUpperCase())}
                    aria-invalid={!!errors.eircode}
                    placeholder="C15 X2Y3"
                    maxLength={8}
                    className={`${fieldClass} uppercase placeholder:normal-case`}
                  />
                </Field>
              </div>
            </div>
          )}
        </Section>

        {/* 3 — contact */}
        <Section n={3} title="Your details">
          <div className="grid gap-3 sm:grid-cols-2">
            <div data-field="name">
              <Field label="Your name" htmlFor={`${uid}lead-name`} error={errors.name}>
                <input
                  id={`${uid}lead-name`}
                  autoComplete="name"
                  value={s.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  placeholder="Jane Murphy"
                  className={fieldClass}
                />
              </Field>
            </div>
            <div data-field="phone">
              <Field label="Phone" htmlFor={`${uid}lead-phone`} error={errors.phone}>
                <input
                  id={`${uid}lead-phone`}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={s.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  aria-invalid={!!errors.phone}
                  placeholder="+353 ..."
                  className={fieldClass}
                />
              </Field>
            </div>
          </div>
          <Field label="Allergies or anything else?" htmlFor={`${uid}notes`} optional>
            <textarea
              id={`${uid}notes`}
              rows={2}
              value={s.notes}
              onChange={(e) => set("notes", e.target.value)}
              placeholder="Nut allergy, candles, delivery instructions…"
              className={`${fieldClass} resize-none`}
            />
          </Field>
          <Field label="Promo code" htmlFor={`${uid}promo`} optional>
            <input
              id={`${uid}promo`}
              value={s.promo}
              onChange={(e) => set("promo", e.target.value.toUpperCase())}
              placeholder="MERRY15 or HELLO10"
              className={`${fieldClass} font-mono tracking-[0.12em] placeholder:font-sans placeholder:tracking-normal`}
            />
          </Field>
        </Section>
      </div>

      {/* Submit */}
      <div
        className={
          sheet
            ? "border-t border-ink/[0.06] bg-porcelain px-5 pb-[calc(0.85rem+env(safe-area-inset-bottom))] pt-3 sm:px-7 sm:pb-5"
            : "mt-7"
        }
      >
        <p className="mb-2.5 flex items-start gap-2 rounded-xl bg-blush-50 px-3 py-2 text-[0.76rem] leading-snug text-ink-soft ring-1 ring-blush-200/60">
          <Receipt className="mt-px size-4 shrink-0 text-berry-600" />
          <span>
            <strong className="font-semibold text-ink">100% pre-payment.</strong> Your order is confirmed once full
            payment is received.
          </span>
        </p>
        <button
          type="submit"
          disabled={uploading}
          aria-busy={uploading}
          className="btn-shine flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-4 text-[0.9rem] font-medium tracking-wide text-cream shadow-[0_14px_30px_-14px_rgb(44_33_36/0.6)] transition duration-300 hover:bg-berry-600 active:scale-[0.98] disabled:cursor-wait disabled:bg-ink/70 disabled:hover:bg-ink/70 disabled:active:scale-100"
        >
          {uploading ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-cream/30 border-t-cream" aria-hidden />
              Uploading photos…
            </>
          ) : (
            <>
              <WhatsApp className="size-5 text-[#25D366]" />
              Send {isOrder ? "order" : "request"} on WhatsApp
            </>
          )}
        </button>
        <p className="mt-2 text-center text-[0.72rem] leading-relaxed text-ink-muted">
          Opens WhatsApp with everything filled in — just tap Send. By ordering, you agree to our{" "}
          <PolicyLink href="/terms-and-conditions">Terms</PolicyLink>,{" "}
          <PolicyLink href="/refund-policy">Refund Policy</PolicyLink> and{" "}
          <PolicyLink href="/privacy-policy">Privacy Policy</PolicyLink>.
        </p>
      </div>
    </form>
  );
}

/** Opens in a new tab so the half-filled form isn't lost. */
function PolicyLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      className="underline decoration-ink/25 underline-offset-2 transition-colors hover:text-ink hover:decoration-ink"
    >
      {children}
    </Link>
  );
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-7 first:mt-1">
      <h3 className="mb-3.5 flex items-center gap-2.5 font-serif text-[1.18rem] text-ink">
        <span className="grid size-6 place-items-center rounded-full bg-blush-100 font-sans text-[0.72rem] font-semibold text-berry-700">
          {n}
        </span>
        {title}
      </h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
