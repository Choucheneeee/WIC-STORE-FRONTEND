import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://node_app:9876/api/:path*', // use your backend service name & port
      },
    ];
  },
};

export default nextConfig;
