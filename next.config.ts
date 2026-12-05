import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Hide the floating Next.js dev-tools badge (bottom-left overlay).
  devIndicators: { appIsrStatus: false, buildActivity: false },
};

export default nextConfig;
