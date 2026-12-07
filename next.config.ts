import type { NextConfig } from "next";

const redirectsList = [
  { source: "/why-battenkill", destination: "/about-us", permanent: true },
  { source: "/about", destination: "/about-us", permanent: true },
  { source: "/why-orra", destination: "/about-us", permanent: true },
  // Retired pages: send old links and ads somewhere useful.
  { source: "/plan-your-season", destination: "/how-h2a-works", permanent: false },
  { source: "/h-2a-audit-checklist", destination: "/resources/h-2a-audit-prep", permanent: false },
];
const nextConfig: NextConfig = {
  // Public domain USDA photos are served through Vercel's image optimizer.
  images: { remotePatterns: [{ protocol: "https", hostname: "live.staticflickr.com" }] },
  poweredByHeader: false,
  async redirects() {
    return redirectsList;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
