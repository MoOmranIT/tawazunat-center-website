import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/media", destination: "/visuals", permanent: true },
      { source: "/media/:slug", destination: "/visuals/:slug", permanent: true },
      { source: "/initiatives-old", destination: "/initiatives", permanent: true },
      { source: "/index-old", destination: "/tawazunat-index", permanent: true },
    ];
  },
};

export default nextConfig;
