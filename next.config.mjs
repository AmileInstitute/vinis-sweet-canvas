// Plain JS config: Hostinger's build server has an old glibc, so Next falls back to the
// WebAssembly compiler there, which can't load a TypeScript config or run Turbopack.

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Images are pre-sized WebP files, so skip runtime resizing (and its native `sharp` dependency).
  images: { unoptimized: true },

  // One canonical host: www.viniscakestudio.ie → viniscakestudio.ie
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.viniscakestudio.ie" }],
        destination: "https://viniscakestudio.ie/:path*",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
