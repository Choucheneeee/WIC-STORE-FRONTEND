import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/uploads/**',
      },
    ],
  },
  reactStrictMode: false,

  // ✅ Add rewrites for subdomains
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/:path*',
          has: [
            {
              type: 'host',
              value: 'barista.wic-mobile.com',
            },
          ],
          destination: '/barista/:path*',
        },
        // Add more subdomains here as needed (or later use a function)
      ],
    };
  },
};

export default nextConfig;
