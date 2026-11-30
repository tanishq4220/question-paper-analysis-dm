import type { NextConfig } from "next";

const API_BACKEND = process.env.API_BACKEND_URL || "https://golden-nice-larger-visitors.trycloudflare.com";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_BACKEND}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
