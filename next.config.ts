import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    domains: [
      'pub-4eeb0e5b446647daa5cbf6b797b9d394.r2.dev',
      'i.pinimg.com',
      'static.vecteezy.com',
      'encrypted-tbn0.gstatic.com',
      'media.istockphoto.com',
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pub-4eeb0e5b446647daa5cbf6b797b9d394.r2.dev',
      },
      {
        protocol: 'https',
        hostname: '*.r2.dev',
      },
    ],
  },
};

export default nextConfig;
