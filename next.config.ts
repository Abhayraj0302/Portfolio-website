import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    optimizePackageImports: ["@hugeicons/core-free-icons", "simple-icons"],
  },
}

export default nextConfig
