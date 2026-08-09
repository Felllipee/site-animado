import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/SITE-FASTPLAYER',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
