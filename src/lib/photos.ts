import { cloudinary } from "./site";

/** Most photos a visitor can attach to one order. */
export const MAX_PHOTOS = 3;

/** Longest side after compression — plenty for Vini to see the details of a cake. */
const MAX_SIDE = 2000;
const JPEG_QUALITY = 0.82;
/** Cloudinary's free-plan limit for one image. Only files the browser can't shrink can get near it. */
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const UPLOAD_TIMEOUT_MS = 90_000;

/** Image types browsers often can't open themselves but Cloudinary can (iPhone HEIC, RAW-ish formats…). */
const imageExt = /\.(heic|heif|avif|webp|jpe?g|png|gif|bmp|tiff?|jfif|pjpeg|pjp|svg|ico|dng|raw)$/i;

export function isImageFile(f: File) {
  return f.type.startsWith("image/") || imageExt.test(f.name);
}

export class PhotoError extends Error {}

async function decode(file: Blob): Promise<{ img: CanvasImageSource; w: number; h: number; done: () => void }> {
  if ("createImageBitmap" in window) {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { img: bmp, w: bmp.width, h: bmp.height, done: () => bmp.close() };
    } catch {
      /* fall through to <img>, which handles a few formats createImageBitmap doesn't */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
    await img.decode();
    return { img, w: img.naturalWidth, h: img.naturalHeight, done: () => URL.revokeObjectURL(url) };
  } catch (e) {
    URL.revokeObjectURL(url);
    throw e;
  }
}

/**
 * Shrinks a photo in the browser to a JPEG of at most 2000px on its longest side (usually 200–600 KB),
 * whatever its original size. Returns `null` when the browser can't open the format (e.g. HEIC on
 * Android or Windows) — the original is then uploaded and Cloudinary converts it.
 */
export async function compressPhoto(file: File): Promise<Blob | null> {
  let src;
  try {
    src = await decode(file);
  } catch {
    return null;
  }
  try {
    if (!src.w || !src.h) return null;
    const scale = Math.min(1, MAX_SIDE / Math.max(src.w, src.h));
    const w = Math.max(1, Math.round(src.w * scale));
    const h = Math.max(1, Math.round(src.h * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    // JPEG has no transparency: put PNG / sticker-style images on white instead of black.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(src.img, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", JPEG_QUALITY));
    if (!blob) return null;
    // An already-small JPEG can come out bigger after re-encoding; keep whichever is lighter.
    return file.type === "image/jpeg" && file.size <= blob.size && scale === 1 ? file : blob;
  } finally {
    src.done();
  }
}

function randomId() {
  const a = new Uint8Array(9);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 14);
}

/** Uploads to Cloudinary and resolves with the image's public id. Reports progress 0–1. */
export function uploadPhoto(file: Blob, name: string, onProgress?: (p: number) => void): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) {
    return Promise.reject(new PhotoError("This photo is too large to upload — please send it in the WhatsApp chat."));
  }
  const day = new Date().toISOString().slice(0, 10);
  const form = new FormData();
  form.append("file", file, name);
  form.append("upload_preset", cloudinary.uploadPreset);
  form.append("folder", cloudinary.folder);
  // A random id: unsigned uploads can't overwrite, so two "IMG_1234.jpg" files must never share a name.
  form.append("public_id", `${day}-${randomId()}`);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${cloudinary.cloudName}/image/upload`);
    xhr.timeout = UPLOAD_TIMEOUT_MS;
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
    xhr.onload = () => {
      try {
        const res = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300 && res.public_id) return resolve(res.public_id as string);
        const msg = String(res?.error?.message ?? "");
        reject(
          new PhotoError(
            /invalid image|unsupported|format/i.test(msg)
              ? "We couldn’t read this photo. Try a screenshot of it, or send it in the WhatsApp chat."
              : "Upload didn’t work. Tap retry, or send it in the WhatsApp chat.",
          ),
        );
      } catch {
        reject(new PhotoError("Upload didn’t work. Tap retry, or send it in the WhatsApp chat."));
      }
    };
    xhr.onerror = () => reject(new PhotoError("No connection — tap retry."));
    xhr.ontimeout = () => reject(new PhotoError("Upload is taking too long — tap retry."));
    xhr.send(form);
  });
}

const base = () => `https://res.cloudinary.com/${cloudinary.cloudName}/image/upload`;

/** Full-size JPEG link for the WhatsApp message — opens on any phone, HEIC uploads included. */
export const photoUrl = (id: string) => `${base()}/c_limit,w_1600,q_auto/${id}.jpg`;

/** Small square preview for the form. */
export const photoThumb = (id: string) => `${base()}/c_fill,w_240,h_240,q_auto,f_auto/${id}`;
