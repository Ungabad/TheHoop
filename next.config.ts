import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
