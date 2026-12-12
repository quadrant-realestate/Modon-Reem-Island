/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    // WebP only: AVIF encoding is slow on the first (uncached) request, which delayed the hero image.
    formats: ["image/webp"],
    // Widths up to 2560 keep photos sharp on retina and large screens; smaller screens still get small files.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [96, 160, 256, 384],
    qualities: [75, 85, 90],
    // Keep optimised images cached for 30 days so repeat views and page changes are instant.
    minimumCacheTTL: 2592000,
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    return [
      { source: "/(.*)", headers: security },
      // Videos: cache for 30 days so repeat visits don't re-download ~6 MB.
      {
        source: "/videos/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      // Static photos: cache for 30 days (rename a file when you replace its content).
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};
export default nextConfig;
