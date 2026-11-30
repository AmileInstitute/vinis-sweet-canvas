// Plain JS config: Hostinger's build server has an old glibc, so Next falls back to the
// WebAssembly compiler there, which can't load a TypeScript config or run Turbopack.

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Images are pre-sized WebP files, so skip runtime resizing (and its native `sharp` dependency).
  images: { unoptimized: true },
};

export default nextConfig;
