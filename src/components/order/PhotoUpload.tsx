"use client";

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { MAX_PHOTOS, PhotoError, compressPhoto, isImageFile, photoThumb, uploadPhoto } from "@/lib/photos";
import { Close, ImagePlus, Refresh } from "../icons";

export type PhotoStatus = "idle" | "busy" | "failed";

type Item = {
  key: string;
  status: "working" | "done" | "error";
  /** 0–1 while uploading. */
  progress: number;
  /** Local object URL of the compressed photo, shown straight away. */
  preview?: string;
  /** Cloudinary public id once uploaded. */
  id?: string;
  error?: string;
  /** Kept so a failed upload can be retried without picking the file again. */
  blob?: Blob;
  name: string;
};

const fail = "Upload didn’t work. Tap retry, or send it in the WhatsApp chat.";

/**
 * Up to three reference photos. Each one is shrunk in the browser and uploaded to Cloudinary as soon
 * as it's picked, so by the time the visitor presses Send the links are ready for the WhatsApp message.
 */
export function PhotoUpload({
  initial,
  onAdd,
  onRemove,
  onStatus,
}: {
  /** Already-uploaded photos (public ids), e.g. after the sheet was closed and reopened. */
  initial: string[];
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onStatus: (s: PhotoStatus) => void;
}) {
  const [items, setItems] = useState<Item[]>(() =>
    initial.map((id) => ({ key: id, status: "done", progress: 1, id, name: "" })),
  );
  const [note, setNote] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const removed = useRef(new Set<string>());
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  const status: PhotoStatus = items.some((i) => i.status === "working")
    ? "busy"
    : items.some((i) => i.status === "error")
      ? "failed"
      : "idle";
  useEffect(() => onStatus(status), [status, onStatus]);

  // Free the local previews when the form goes away.
  useEffect(
    () => () => itemsRef.current.forEach((i) => i.preview && URL.revokeObjectURL(i.preview)),
    [],
  );

  const patch = (key: string, p: Partial<Item>) =>
    setItems((list) => list.map((i) => (i.key === key ? { ...i, ...p } : i)));

  async function send(key: string, blob: Blob, name: string) {
    patch(key, { status: "working", progress: 0, error: undefined });
    try {
      const id = await uploadPhoto(blob, name, (progress) => patch(key, { progress }));
      if (removed.current.has(key)) return;
      patch(key, { status: "done", progress: 1, id });
      onAdd(id);
    } catch (e) {
      patch(key, { status: "error", error: e instanceof PhotoError ? e.message : fail });
    }
  }

  async function start(key: string, file: File) {
    const small = await compressPhoto(file);
    if (removed.current.has(key)) return;
    const blob = small ?? file;
    const name = small ? `${file.name.replace(/\.[^.]+$/, "") || "photo"}.jpg` : file.name || "photo";
    patch(key, { blob, name, preview: small ? URL.createObjectURL(small) : undefined });
    await send(key, blob, name);
  }

  function addFiles(list: FileList | File[]) {
    const files = Array.from(list);
    const photos = files.filter(isImageFile);
    const room = MAX_PHOTOS - items.length;
    const taken = photos.slice(0, Math.max(0, room));
    const notes: string[] = [];
    if (photos.length < files.length) notes.push("Only photos can be added.");
    if (photos.length > taken.length)
      notes.push(`Up to ${MAX_PHOTOS} photos — ${taken.length ? `we added the first ${taken.length}` : "remove one to add another"}.`);
    setNote(notes.join(" "));
    if (!taken.length) return;

    const fresh: Item[] = taken.map((f) => ({
      key: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      status: "working",
      progress: 0,
      name: f.name,
    }));
    setItems((cur) => [...cur, ...fresh]);
    fresh.forEach((item, n) => void start(item.key, taken[n]));
  }

  function onPick(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files?.length) addFiles(e.target.files);
    e.target.value = ""; // allow picking the same photo again after removing it
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  }

  function remove(item: Item) {
    removed.current.add(item.key);
    if (item.preview) URL.revokeObjectURL(item.preview);
    if (item.id) onRemove(item.id);
    setItems((list) => list.filter((i) => i.key !== item.key));
    setNote("");
  }

  const full = items.length >= MAX_PHOTOS;
  const dropProps = {
    onDragOver: (e: DragEvent) => {
      e.preventDefault();
      setDragging(true);
    },
    onDragLeave: () => setDragging(false),
    onDrop,
  };

  return (
    <div data-field="photos">
      <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[0.8rem] font-medium text-ink-soft sm:text-[0.82rem]">
        <span id="photos-label">Reference photos</span>
        <span className="text-[0.7rem] font-normal text-ink-muted">
          {items.length ? `${items.length} of ${MAX_PHOTOS}` : "Optional"}
        </span>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*,.heic,.heif"
        multiple
        onChange={onPick}
        className="sr-only"
        tabIndex={-1}
        aria-hidden
      />

      {items.length === 0 ? (
        <button
          type="button"
          aria-labelledby="photos-label"
          onClick={() => inputRef.current?.click()}
          {...dropProps}
          className={`flex w-full items-center gap-3.5 rounded-2xl border-[1.5px] border-dashed px-4 py-4 text-left transition duration-300 hover:border-rose-400 hover:bg-blush-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blush-200 active:scale-[0.99] ${
            dragging ? "border-rose-400 bg-blush-50" : "border-ink/15 bg-cream/70"
          }`}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-berry-600 shadow-soft">
            <ImagePlus className="size-[1.3rem]" />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.88rem] font-medium text-ink">Add up to {MAX_PHOTOS} photos</span>
            <span className="mt-0.5 block text-[0.72rem] leading-snug text-ink-muted">
              A cake you love, a theme or colours — any photo works
            </span>
          </span>
        </button>
      ) : (
        <div className="grid grid-cols-3 gap-2.5" {...dropProps}>
          {items.map((item) => (
            <Tile key={item.key} item={item} onRemove={() => remove(item)} onRetry={() => item.blob && void send(item.key, item.blob, item.name)} />
          ))}
          {!full && (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl border-[1.5px] border-dashed text-ink-soft transition duration-300 hover:border-rose-400 hover:bg-blush-50 hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blush-200 active:scale-[0.97] ${
                dragging ? "border-rose-400 bg-blush-50" : "border-ink/15 bg-cream/70"
              }`}
            >
              <ImagePlus className="size-5 text-berry-600" />
              <span className="text-[0.74rem] font-medium">Add photo</span>
            </button>
          )}
        </div>
      )}

      {note ? (
        <p role="status" className="mt-1.5 text-[0.74rem] font-medium text-berry-600">{note}</p>
      ) : (
        <p className="mt-1.5 text-[0.74rem] leading-snug text-ink-muted">
          Big files are fine — we shrink them automatically and add the links to your WhatsApp message.
        </p>
      )}
    </div>
  );
}

function Tile({ item, onRemove, onRetry }: { item: Item; onRemove: () => void; onRetry: () => void }) {
  const src = item.preview ?? (item.id ? photoThumb(item.id) : undefined);
  const pct = Math.round(item.progress * 100);
  return (
    <div className="relative aspect-square overflow-hidden rounded-2xl bg-blush-50 ring-1 ring-ink/[0.06] motion-safe:animate-[fadeUp_.35s_ease_both]">
      {src ? (
        // Local blob / Cloudinary thumbnail — next/image can't optimise either, so a plain img is right here.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="Reference photo" className="size-full object-cover" />
      ) : (
        <span className="grid size-full place-items-center text-berry-400">
          <ImagePlus className="size-6" />
        </span>
      )}

      {item.status === "working" && (
        <div className="absolute inset-0 flex flex-col items-center justify-end bg-ink/35 p-2">
          <span className="mb-1.5 text-[0.7rem] font-medium text-white drop-shadow">
            {item.blob ? (pct >= 100 ? "Saving…" : `Uploading ${pct}%`) : "Preparing…"}
          </span>
          <span className="h-1 w-full overflow-hidden rounded-full bg-white/35">
            <span className="block h-full rounded-full bg-white transition-[width] duration-200" style={{ width: `${Math.max(6, pct)}%` }} />
          </span>
        </div>
      )}

      {item.status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-ink/65 p-2 text-center">
          <span className="line-clamp-3 text-[0.64rem] leading-tight text-white">{item.error}</span>
          {item.blob && (
            <button
              type="button"
              onClick={onRetry}
              className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.7rem] font-medium text-ink active:scale-95"
            >
              <Refresh className="size-3.5" />
              Retry
            </button>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={onRemove}
        aria-label="Remove photo"
        className="absolute right-1.5 top-1.5 grid size-7 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-white active:scale-90"
      >
        <Close className="size-3.5" strokeWidth={2} />
      </button>
    </div>
  );
}
