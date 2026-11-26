import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow sticker images to render at full quality — they are small PNGs
    // so this doesn't impact perf meaningfully.
    unoptimized: true,
    // Ensure sizes cover the sticker dimensions (max ~700px wide from extraction)
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [64, 96, 128, 192, 256, 384, 512, 700],
  },
};

export default nextConfig;
