import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Runtime-recognized (confirmed by the "✓ nodeMiddleware" experiments log line) but
    // missing from this Next.js version's shipped .d.ts, hence the cast.
    nodeMiddleware: true,
  } as NextConfig["experimental"],
};

export default nextConfig;
