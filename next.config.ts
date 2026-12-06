import type { NextConfig } from "next";

// cacheComponents fica desligado: ver DECISIONS D-01.
const nextConfig: NextConfig = {
  // Next 16 só aceita qualidade 75 por padrão; a foto da hero pede 90.
  images: { qualities: [75, 90] },
};

export default nextConfig;
