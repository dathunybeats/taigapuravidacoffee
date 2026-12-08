import type { NextConfig } from "next";

// Security headers. Shipped with the Dec 8 2026 health pass (approved by Sebastian).
// No includeSubDomains or preload on HSTS: links.taigapuravidacoffee.com is a DNS-only CNAME to a third party.
// No Content-Security-Policy: Next's inline scripts and Cloudflare's analytics beacon would need a careful allow list.
// Static files in public/ are served by Workers Assets and get the same headers from public/_headers.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
