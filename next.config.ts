import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proxy all API calls to the VPS backend
  async rewrites() {
    const VPS_BACKEND = "https://vps.pathologyexp.com";
    return [
      // REST API
      {
        source: "/api/v1/:path*",
        destination: `${VPS_BACKEND}/api/v1/:path*`,
      },
      // WebSocket events
      {
        source: "/ws/:path*",
        destination: `${VPS_BACKEND}/ws/:path*`,
      },
    ];
  },
};

export default nextConfig;
