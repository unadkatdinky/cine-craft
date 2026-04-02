import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['10.30.2.7'], // ← add this
  // ...your other existing config options
};

export default nextConfig;
