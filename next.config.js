/** @type {import('next').NextConfig} */

// The deploy environment still provides VITE_-prefixed variables (carried over
// from the Vite setup). Inline them into the client bundle so no CI changes
// are required.
const viteEnv = Object.fromEntries(
  Object.entries(process.env).filter(([key]) => key.startsWith("VITE_"))
);

// `next dev` compiles modules with eval(), so without this no JavaScript runs on the local
// server. Development only: production builds never get 'unsafe-eval'.
const DEV_SCRIPT_SRC = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https:${DEV_SCRIPT_SRC}`,
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "connect-src 'self' https: wss:",
  "media-src 'self' blob: https:",
  "worker-src 'self' blob:",
  "frame-src https:",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), payment=(), usb=(), display-capture=()" },
  { key: "X-XSS-Protection", value: "0" },
];

const nextConfig = {
  env: viteEnv,
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Imported images resolve to plain URL strings via the webpack rule below
    // (the legacy code uses <img>, background-image etc., not next/image).
    disableStaticImages: true,
  },
  async headers() {
    return [
      {
        // Security headers on every response (securityheaders.com grading set).
        // The CSP is a baseline: 'unsafe-inline' is needed by the consent and
        // JSON-LD inline scripts in app/layout.jsx and by tags that Google Tag
        // Manager injects; third-party hosts are allowed by scheme so new
        // marketing tags do not silently break. frame-ancestors / object-src /
        // base-uri are the strict parts.
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/:path*.(png|jpg|jpeg|webp|svg|woff2)",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    // Legacy SPA funnel URLs contained spaces; they now live at hyphenated slugs.
    const base = "/StandBy/Nigeria/Event/Schedule";
    // When the separate Ambulance Standby app is configured, its entry points take
    // over the legacy in-site funnel entry URLs (bookmarks, old links, search results).
    // Deeper funnel pages stay in place for the order-history re-order flow.
    const standbyApp = (process.env.VITE_STANDBY_APP_URL || "").trim().replace(/\/+$/, "");
    const standbyRedirects = standbyApp
      ? [
          { source: "/StandBy", destination: `${standbyApp}/book/location`, permanent: false },
          { source: "/Standby", destination: `${standbyApp}/book/location`, permanent: false },
          { source: "/StandBy/Nigeria", destination: `${standbyApp}/book/location`, permanent: false },
          { source: "/StandBy/Others", destination: `${standbyApp}/book/outside-nigeria`, permanent: false },
        ]
      : [];
    return [
      ...standbyRedirects,
      {
        source: `${base}/Ambulance%20Size`,
        destination: `${base}/ambulance-size`,
        permanent: true,
      },
      {
        source: `${base}/Ambulance%20Size/Confirm%20order`,
        destination: `${base}/ambulance-size/confirm-order`,
        permanent: true,
      },
      {
        source: `${base}/Ambulance%20Size/Confirm%20order/Booking%20successful`,
        destination: `${base}/ambulance-size/confirm-order/booking-successful`,
        permanent: true,
      },
    ];
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(png|jpe?g|gif|svg|webp|avif|webm)$/i,
      type: "asset/resource",
      generator: { filename: "static/media/[name].[hash:8][ext]" },
    });
    return config;
  },
};

module.exports = nextConfig;
