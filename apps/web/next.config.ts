import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@landos/config', '@landos/ui'],
};

export default nextConfig;
