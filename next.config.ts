import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co",
      },
      {
        protocol: "https",
        hostname: "pim-cdn0.ofm.co.th",
      },
    ],
  },
  // Disable Turbopack due to Thai characters in path causing panic
  turbopack: undefined,
};

export default nextConfig;
