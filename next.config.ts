import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/site-animado',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
