import type { NextConfig } from "next";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import os from "os";

// O deploy roda `next build` direto (nao `npm run build`), entao o APK e
// montado aqui, no carregamento da config, para o export estatico copiar
// public/FastPlayer_15.apk para out/ e o /baixar-apk/ baixar direto, sem Drive.
// Inline (sem require de script externo) para nao falhar na transpilacao da config.
if (process.argv.includes("build")) {
  try {
    const destino = path.join(process.cwd(), "public", "FastPlayer_15.apk");
    if (!(fs.existsSync(destino) && fs.statSync(destino).size === 48849665)) {
      let dir = path.join(process.cwd(), "apk-parts");
      const fora = path.join(os.tmpdir(), "apk-parts-fastplayer");
      try { fs.rmSync(fora, { recursive: true, force: true }); fs.renameSync(dir, fora); dir = fora; } catch {}
      const partes = fs.readdirSync(dir).filter((f) => f.endsWith(".b64")).sort();
      const apk = Buffer.from(partes.map((f) => fs.readFileSync(path.join(dir, f), "utf8").trim()).join(""), "base64");
      const sha = crypto.createHash("sha256").update(apk).digest("hex");
      if (sha !== "a0b664e50ea0f7213047e097097cd99268736c344a0722e2a3d36bff4ec297da") throw new Error("hash " + sha);
      fs.writeFileSync(destino, apk);
      console.log("FastPlayer_15.apk montado em public/", apk.length, "bytes");
    }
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
