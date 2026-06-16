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
      // Add other external hosts here if needed
    ],
  },
  reactStrictMode: false,
  // NOTE: The global /api/:path* rewrite was removed.
  // All API routes are handled by local Next.js proxy files under app/api/.
  // Each proxy file forwards requests to the Express backend at BACKEND_URL.
  // For local development set BACKEND_URL=http://localhost:9876 in .env.local
};

export default nextConfig;
