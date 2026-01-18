import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents: true,
  reactCompiler: true,
  devIndicators: {
    // buildActivity: false, // Not available in all versions, commenting out to be safe
    // appIsrStatus: false, // Type error indicates this might not be exposed this way in v15/16 types yet
  },
};

export default nextConfig;