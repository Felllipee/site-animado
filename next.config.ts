import type { NextConfig } from "next";

// O deploy roda `next build` direto (nao `npm run build`), entao o APK e
// montado aqui, no carregamento da config, para o export estatico copiar
// public/FastPlayer_15.apk para out/ e o /baixar-apk/ baixar direto, sem Drive.
// So no build: dev/start nao montam nada. Se as partes nao existirem, nao quebra.
if (process.argv.includes("build")) {
  try {
    require("./scripts/montar-apk.js").montarApk();
  } catch (e) {
    console.warn("APK nao montado:", e instanceof Error ? e.message : e);
  }
}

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
