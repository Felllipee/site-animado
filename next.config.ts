import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Observação: com `output: 'export'` (site estático, ex.: GitHub Pages),
  // o Next.js NÃO aplica estes cabeçalhos — eles só valem quando o site roda
  // em servidor (ex.: Vercel/Node). No modo estático, a alternativa aplicada
  // é a meta referrer no layout; os demais cabeçalhos devem ser configurados
  // na hospedagem/CDN se um dia ela permitir.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
