import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "navkriti-ai-website.vercel.app",
          },
        ],
        destination: "https://www.navkritiai.com/:path*",
        permanent: true,
      },
      {
        source: "/services/custom-business-solutions",
        destination: "/services/erp-business-management-solutions",
        permanent: true,
      },
      {
        source: "/services/seo-aeo-geo-website-optimisation",
        destination: "/services/seo-aeo-geo-website-development",
        permanent: true,
      },
      {
        source: "/ai-solutions/ai-visualizers-product-discovery",
        destination: "/ai-solutions/ai-visualizers",
        permanent: true,
      },
      {
        source: "/consulting",
        destination: "/ai-consulting",
        permanent: true,
      },
      {
        source: "/products",
        destination: "/products-solutions",
        permanent: true,
      },
      {
        source: "/commerce-enquiry",
        destination: "/commerce360",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
