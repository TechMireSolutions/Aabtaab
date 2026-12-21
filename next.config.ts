import type { NextConfig } from "next";
import path from "node:path";

const emptyPolyfillRelative = "./lib/empty-polyfill.js";
const emptyPolyfillAbsolute = path.join(process.cwd(), "lib/empty-polyfill.js");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  productionBrowserSourceMaps: process.env.NEXT_BUILD_LOW_MEM !== "1",

  reactCompiler: process.env.NEXT_BUILD_LOW_MEM !== "1",

  typescript: {
    ignoreBuildErrors: true,
  },


  experimental: {
    agentUpgrade: "security",
    optimizePackageImports: process.env.NEXT_BUILD_LOW_MEM !== "1" ? ["lucide-react"] : [],
    inlineCss: process.env.NEXT_BUILD_LOW_MEM !== "1",
    // TypeScript 7 has no JS Compiler API — run project-local `tsc` instead
    useTypeScriptCli: true,
    // Limit workers on small VPS to prevent OOM kills during static generation
    ...(process.env.NEXT_BUILD_LOW_MEM === "1"
      ? {
          cpus: 1,
          workerThreads: false,
          memoryBasedWorkersCount: false,
        }
      : {}),
  },

  turbopack: {
    root: process.cwd(),
    resolveAlias: {
      "../build/polyfills/polyfill-module": emptyPolyfillRelative,  
    },
  },

  webpack: (config, { isServer, dev }) => {
    // Small VPS deploys: limit webpack parallelism to avoid SIGSEGV under memory pressure.
    if (!dev && process.env.NEXT_BUILD_LOW_MEM === "1") {
      config.parallelism = 1;
    }
    if (!isServer) {
      config.resolve ??= {};
      config.resolve.alias = {
        ...config.resolve.alias,
        "../build/polyfills/polyfill-module": emptyPolyfillAbsolute,
      };
    }
    return config;
  },

  // ── Sanity packages require transpilation in Next.js App Router ─────────
  transpilePackages: ["sanity", "@sanity/ui", "@sanity/icons"],

  // ── Image optimization ───────────────────────────────────────────────────
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
    // Modern formats: AVIF prioritized for supported browsers, WebP fallback
    formats: ["image/avif", "image/webp"],
    // Align breakpoints with Tailwind sm/md/lg/xl/2xl — avoids generating
    // unnecessary intermediate sizes and reduces LCP image payload on mobile.
    deviceSizes: [375, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Cache optimized images on CDN/proxy for 30 days
    minimumCacheTTL: 2592000,
  },

  // ── HTTP Security & Cache Headers ─────────────────────────────────────────
  async redirects() {
    return [
      {
        source: "/articles",
        destination: "/posts",
        permanent: true,
      },
      {
        source: "/articles/:slug",
        destination: "/posts/:slug",
        permanent: true,
      },
    ];
  },

  // ── HTTP Security & Cache Headers ─────────────────────────────────────────
  // Improves Core Web Vitals (LCP via caching), security posture, and
  // signals to Google that the site is well-maintained (indirect E-E-A-T).
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Prevent clickjacking
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Stop MIME-type sniffing
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Force HTTPS for 1 year (includeSubDomains)
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          // Control referrer info for privacy
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Origin isolation for top-level window
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          // Enable DNS prefetching
          { key: "X-DNS-Prefetch-Control", value: "on" },
          // Basic permissions policy
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.sanity.io https://challenges.cloudflare.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://*.sanity.io wss://*.sanity.io https://*.ingest.sentry.io https://challenges.cloudflare.com https://api.alquran.cloud",
              "frame-src 'self' https://challenges.cloudflare.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
